"use server"

import { refresh, revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { z } from "zod"

import { auth, signOut } from "@/auth"
import { requireAdminSession } from "@/lib/admin-auth"
import { type ActionState } from "@/lib/action-state"
import { getBirthSettings, updateBirthSettings } from "@/lib/birth-settings"
import {
  getCalendarSettings,
  updateCalendarSettings,
} from "@/lib/calendar-settings"
import {
  formatPredictionDate,
  getCalendarDayCount,
  getPredictionDateConstraints,
  MAX_CALENDAR_DAYS,
  isSupportedPredictionDate,
} from "@/lib/constants"
import {
  countPredictionsOutsideRange,
  deletePrediction,
  getPredictionByEmail,
  savePrediction,
  updatePrediction,
} from "@/lib/predictions"
import {
  MAX_SITE_IMAGE_BYTES,
  SITE_IMAGE_ACCEPTED_TYPES,
  SITE_IMAGE_SLOTS,
} from "@/lib/site-image-config"
import {
  getSiteImages,
  type SiteImageUpdate,
  updateSiteImages,
} from "@/lib/site-images"
import { messages } from "@/i18n/es"

const nameSchema = z
  .string()
  .trim()
  .min(2, messages.actions.validation.nameTooShort)
  .max(40, messages.actions.validation.nameTooLong)

const predictionDateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, {
  message: messages.actions.validation.invalidDate,
})

const avatarSourceSchema = z
  .string()
  .trim()
  .max(500, messages.actions.validation.avatarUrlTooLong)
  .refine(
    (value) => value === "" || /^https?:\/\/\S+$/i.test(value),
    messages.actions.validation.invalidAvatarUrl
  )

const googleIdentitySchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z
    .string()
    .trim()
    .email(messages.actions.validation.invalidEmail)
    .max(120, messages.actions.validation.emailTooLong)
    .transform((value) => value.toLowerCase()),
  image: avatarSourceSchema.nullish(),
})

const betSchema = z.object({
  predictionDate: predictionDateSchema,
})

const adminPredictionSchema = z.object({
  betId: z.coerce.number().int().positive(),
  name: nameSchema,
  predictionDate: predictionDateSchema,
  src: avatarSourceSchema,
})

const predictionDeleteSchema = z.object({
  betId: z.coerce.number().int().positive(),
})

const calendarSettingsSchema = z.object({
  startDate: predictionDateSchema,
  endDate: predictionDateSchema,
})

const birthSettingsSchema = z.object({
  birthDate: z.union([predictionDateSchema, z.literal("")]),
  winnerScreenActive: z.boolean(),
})

function isValidSiteImageUrl(value: string) {
  if (value.length > 2000) return false

  try {
    const url = new URL(value)
    return (
      (url.protocol === "http:" || url.protocol === "https:") &&
      !url.username &&
      !url.password
    )
  } catch {
    return false
  }
}

function startsWithBytes(buffer: Buffer, signature: number[]) {
  return signature.every((byte, index) => buffer[index] === byte)
}

function hasValidImageSignature(buffer: Buffer, mimeType: string) {
  if (mimeType === "image/jpeg") {
    return startsWithBytes(buffer, [0xff, 0xd8, 0xff])
  }

  if (mimeType === "image/png") {
    return startsWithBytes(buffer, [
      0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
    ])
  }

  if (mimeType === "image/webp") {
    return (
      buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
      buffer.subarray(8, 12).toString("ascii") === "WEBP"
    )
  }

  return false
}

export async function submitBetAction(
  _previousState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const birthSettings = getBirthSettings()

  if (birthSettings.winnerScreenActive && birthSettings.birthDate) {
    redirect("/")
  }

  const session = await auth()
  const email = session?.user?.email?.trim().toLowerCase()

  if (email && getPredictionByEmail(email)) {
    redirect("/apostar/registrado")
  }

  const identity = googleIdentitySchema.safeParse({
    name: session?.user?.name,
    email,
    image: session?.user?.image,
  })

  if (!identity.success) {
    return {
      status: "error",
      message: messages.actions.submitBet.authenticationRequired,
    }
  }

  const settings = getCalendarSettings()
  const constraints = getPredictionDateConstraints(settings)
  const parsed = betSchema.safeParse({
    predictionDate: formData.get("predictionDate"),
  })

  if (!parsed.success) {
    return {
      status: "error",
      message: messages.actions.submitBet.invalidForm,
      fieldErrors: parsed.error.flatten().fieldErrors,
    }
  }

  if (!constraints.hasOpenDates) {
    return {
      status: "error",
      message: messages.actions.submitBet.noOpenDates,
      fieldErrors: {
        predictionDate: [
          messages.actions.submitBet.noOpenDatesField,
        ],
      },
    }
  }

  if (
    !isSupportedPredictionDate(parsed.data.predictionDate, settings) ||
    parsed.data.predictionDate < constraints.min ||
    parsed.data.predictionDate > constraints.max
  ) {
    return {
      status: "error",
      message: messages.actions.submitBet.dateUnavailable,
      fieldErrors: {
        predictionDate: [
          messages.actions.submitBet.dateOutOfRange(
            formatPredictionDate(constraints.min),
            formatPredictionDate(constraints.max)
          ),
        ],
      },
    }
  }

  savePrediction({
    name: identity.data.name,
    email: identity.data.email,
    avatarSrc: identity.data.image ?? null,
    predictionDate: parsed.data.predictionDate,
  })
  revalidatePath("/")
  redirect("/?apuesta=ok")
}

export async function clearAdminSessionAction() {
  await signOut({ redirectTo: "/" })
}

export async function updatePredictionAction(
  _previousState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdminSession()
  const settings = getCalendarSettings()

  const parsed = adminPredictionSchema.safeParse({
    betId: formData.get("betId"),
    name: formData.get("name"),
    predictionDate: formData.get("predictionDate"),
    src: formData.get("src"),
  })

  if (!parsed.success) {
    return {
      status: "error",
      message: messages.actions.updatePrediction.saveFailed,
      fieldErrors: parsed.error.flatten().fieldErrors,
    }
  }

  if (!isSupportedPredictionDate(parsed.data.predictionDate, settings)) {
    return {
      status: "error",
      message: messages.actions.updatePrediction.dateOutsideCalendar,
      fieldErrors: {
        predictionDate: [
          messages.actions.updatePrediction.dateOutsideCalendarField(
            formatPredictionDate(settings.startDate),
            formatPredictionDate(settings.endDate)
          ),
        ],
      },
    }
  }

  const updated = updatePrediction({
    id: parsed.data.betId,
    name: parsed.data.name,
    predictionDate: parsed.data.predictionDate,
    avatarSrc: parsed.data.src || null,
  })

  if (!updated) {
    return {
      status: "error",
      message: messages.actions.updatePrediction.notFound,
    }
  }

  revalidatePath("/")
  revalidatePath("/admin")
  refresh()

  return {
    status: "success",
    message: messages.actions.updatePrediction.success,
  }
}

export async function deletePredictionAction(
  _previousState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdminSession()

  const parsed = predictionDeleteSchema.safeParse({
    betId: formData.get("betId"),
  })

  if (!parsed.success) {
    return {
      status: "error",
      message: messages.actions.deletePrediction.deleteFailed,
      fieldErrors: parsed.error.flatten().fieldErrors,
    }
  }

  const deleted = deletePrediction(parsed.data.betId)

  if (!deleted) {
    return {
      status: "error",
      message: messages.actions.deletePrediction.notFound,
    }
  }

  revalidatePath("/")
  revalidatePath("/admin")
  refresh()

  return {
    status: "success",
    message: messages.actions.deletePrediction.success(deleted.name),
  }
}

export async function updateSiteImagesAction(
  _previousState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdminSession()

  const currentImages = new Map(
    getSiteImages().map((image) => [image.slot, image])
  )
  const updates: SiteImageUpdate[] = []
  const fieldErrors: Record<string, string[]> = {}

  for (const slot of SITE_IMAGE_SLOTS) {
    const urlField = `imageUrl${slot}`
    const fileField = `imageFile${slot}`
    const resetField = `imageReset${slot}`
    const urlValue = String(formData.get(urlField) ?? "").trim()
    const fileValue = formData.get(fileField)
    const shouldClear = formData.get(resetField) === "on"

    // Cada formulario del admin envía solo sus propias posiciones.
    if (!formData.has(urlField)) {
      continue
    }

    if (shouldClear) {
      updates.push({ slot, kind: "clear" })
      continue
    }

    if (fileValue instanceof File && fileValue.size > 0) {
      if (fileValue.size > MAX_SITE_IMAGE_BYTES) {
        fieldErrors[fileField] = [
          messages.actions.updateSiteImages.fileTooLarge,
        ]
        continue
      }

      if (
        !SITE_IMAGE_ACCEPTED_TYPES.includes(
          fileValue.type as (typeof SITE_IMAGE_ACCEPTED_TYPES)[number]
        )
      ) {
        fieldErrors[fileField] = [
          messages.actions.updateSiteImages.unsupportedFile,
        ]
        continue
      }

      const data = Buffer.from(await fileValue.arrayBuffer())

      if (!hasValidImageSignature(data, fileValue.type)) {
        fieldErrors[fileField] = [
          messages.actions.updateSiteImages.invalidFile,
        ]
        continue
      }

      updates.push({
        slot,
        kind: "upload",
        data,
        fileName: fileValue.name.slice(0, 255),
        mimeType: fileValue.type,
      })
      continue
    }

    if (urlValue) {
      if (!isValidSiteImageUrl(urlValue)) {
        fieldErrors[urlField] = [
          messages.actions.updateSiteImages.invalidUrl,
        ]
        continue
      }

      updates.push({ slot, kind: "url", sourceUrl: urlValue })
      continue
    }

    if (currentImages.get(slot)?.kind === "url") {
      updates.push({ slot, kind: "clear" })
    }
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: messages.actions.updateSiteImages.invalidForm,
      fieldErrors,
    }
  }

  updateSiteImages(updates)
  revalidatePath("/")
  revalidatePath("/admin")
  refresh()

  return {
    status: "success",
    message: messages.actions.updateSiteImages.success,
  }
}

export async function updateCalendarSettingsAction(
  _previousState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdminSession()

  const parsed = calendarSettingsSchema.safeParse({
    startDate: formData.get("startDate"),
    endDate: formData.get("endDate"),
  })

  if (!parsed.success) {
    return {
      status: "error",
      message: messages.actions.updateCalendar.invalidForm,
      fieldErrors: parsed.error.flatten().fieldErrors,
    }
  }

  if (parsed.data.startDate > parsed.data.endDate) {
    return {
      status: "error",
      message: messages.actions.updateCalendar.invalidRange,
      fieldErrors: {
        endDate: [messages.actions.updateCalendar.endBeforeStart],
      },
    }
  }

  if (
    getCalendarDayCount(parsed.data.startDate, parsed.data.endDate) >
    MAX_CALENDAR_DAYS
  ) {
    return {
      status: "error",
      message: messages.actions.updateCalendar.rangeTooLong(MAX_CALENDAR_DAYS),
    }
  }

  const excludedPredictions = countPredictionsOutsideRange(
    parsed.data.startDate,
    parsed.data.endDate
  )

  if (excludedPredictions > 0) {
    return {
      status: "error",
      message:
        messages.actions.updateCalendar.excludesPredictions(excludedPredictions),
    }
  }

  updateCalendarSettings(parsed.data)
  revalidatePath("/")
  revalidatePath("/apostar")
  revalidatePath("/admin")
  refresh()

  return {
    status: "success",
    message: messages.actions.updateCalendar.success,
  }
}

export async function updateBirthSettingsAction(
  _previousState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdminSession()

  const parsed = birthSettingsSchema.safeParse({
    birthDate: formData.get("birthDate"),
    winnerScreenActive: formData.get("winnerScreenActive") === "on",
  })

  if (!parsed.success) {
    return {
      status: "error",
      message: messages.actions.updateBirthSettings.invalidForm,
      fieldErrors: parsed.error.flatten().fieldErrors,
    }
  }

  if (parsed.data.winnerScreenActive && !parsed.data.birthDate) {
    return {
      status: "error",
      message: messages.actions.updateBirthSettings.missingDate,
      fieldErrors: {
        birthDate: [messages.actions.updateBirthSettings.missingDateField],
      },
    }
  }

  updateBirthSettings({
    birthDate: parsed.data.birthDate || null,
    winnerScreenActive: parsed.data.winnerScreenActive,
  })
  revalidatePath("/")
  revalidatePath("/admin")
  refresh()

  return {
    status: "success",
    message: messages.actions.updateBirthSettings.success,
  }
}
