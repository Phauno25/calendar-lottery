"use client"

import Image from "next/image"
import { useActionState } from "react"
import {
  CircleCheckBigIcon,
  ImageOffIcon,
  ImageUpIcon,
  LoaderCircleIcon,
  TriangleAlertIcon,
} from "lucide-react"

import { updateSiteImagesAction } from "@/app/actions"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { messages } from "@/i18n/es"
import { initialActionState, type ActionState } from "@/lib/action-state"
import {
  FINAL_ILLUSTRATION_SLOT,
  SITE_IMAGE_ACCEPTED_TYPES,
  type SiteImageSetting,
} from "@/lib/site-image-config"
import { cn } from "@/lib/utils"

type SiteImagesFormGroup = {
  legend: string
  images: SiteImageSetting[]
}

type SiteImagesFormLabels = {
  errorTitle: string
  successTitle: string
  saveAction: string
  savingAction: string
}

type SiteImagesFormProps = {
  groups: SiteImagesFormGroup[]
  labels: SiteImagesFormLabels
}

function getFieldErrors(state: ActionState, fieldName: string) {
  return state.fieldErrors?.[fieldName]?.map((message) => ({ message }))
}

function getStatus(image: SiteImageSetting) {
  if (image.kind === "url") return messages.admin.imageForm.urlStatus
  if (image.kind === "upload") {
    return messages.admin.imageForm.uploadStatus(
      image.fileName ?? `imagen-${image.slot}`
    )
  }
  return messages.admin.imageForm.emptyStatus
}

function ImagePreview({ image }: { image: SiteImageSetting }) {
  if (!image.src) {
    return (
      <div className="flex aspect-[16/10] flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-muted/40 text-muted-foreground">
        <ImageOffIcon aria-hidden className="size-6" strokeWidth={1.5} />
        <span className="text-sm">{messages.admin.imageForm.emptyPreview}</span>
      </div>
    )
  }

  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-muted shadow-sm">
      <Image
        src={image.src}
        alt=""
        fill
        unoptimized
        sizes="(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 90vw"
        className={cn(
          image.slot === FINAL_ILLUSTRATION_SLOT
            ? "object-contain"
            : "object-cover"
        )}
      />
    </div>
  )
}

function ImageField({
  image,
  pending,
  state,
}: {
  image: SiteImageSetting
  pending: boolean
  state: ActionState
}) {
  const copy = messages.admin.imageForm.slots[image.slot]
  const urlField = `imageUrl${image.slot}`
  const fileField = `imageFile${image.slot}`
  const clearField = `imageReset${image.slot}`
  const urlInvalid = !!state.fieldErrors?.[urlField]
  const fileInvalid = !!state.fieldErrors?.[fileField]

  return (
    <Field className="rounded-xl bg-muted/30 p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-1">
          <h3 className="font-medium text-foreground">{copy.label}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {copy.description}
          </p>
        </div>
        <Badge variant="outline">{image.slot}</Badge>
      </div>

      <ImagePreview image={image} />

      <FieldDescription>{getStatus(image)}</FieldDescription>

      <FieldGroup className="gap-4">
        <Field data-invalid={urlInvalid || undefined}>
          <FieldLabel htmlFor={urlField}>
            {messages.admin.imageForm.urlLabel}
          </FieldLabel>
          <Input
            id={urlField}
            name={urlField}
            type="url"
            inputMode="url"
            defaultValue={image.sourceUrl}
            placeholder={messages.admin.imageForm.urlPlaceholder}
            aria-invalid={urlInvalid || undefined}
            disabled={pending}
          />
          <FieldDescription>
            {messages.admin.imageForm.urlDescription}
          </FieldDescription>
          <FieldError errors={getFieldErrors(state, urlField)} />
        </Field>

        <Field data-invalid={fileInvalid || undefined}>
          <FieldLabel htmlFor={fileField}>
            {messages.admin.imageForm.fileLabel}
          </FieldLabel>
          <Input
            id={fileField}
            name={fileField}
            type="file"
            accept={SITE_IMAGE_ACCEPTED_TYPES.join(",")}
            aria-invalid={fileInvalid || undefined}
            disabled={pending}
          />
          <FieldDescription>
            {messages.admin.imageForm.fileDescription}
          </FieldDescription>
          <FieldError errors={getFieldErrors(state, fileField)} />
        </Field>

        {image.kind !== "empty" ? (
          <Field orientation="horizontal">
            <Input
              id={clearField}
              name={clearField}
              type="checkbox"
              disabled={pending}
              className="size-4 shrink-0 rounded accent-primary shadow-none"
            />
            <FieldLabel htmlFor={clearField}>
              {messages.admin.imageForm.clearLabel}
            </FieldLabel>
          </Field>
        ) : null}
      </FieldGroup>
    </Field>
  )
}

export function SiteImagesForm({ groups, labels }: SiteImagesFormProps) {
  const [state, formAction, pending] = useActionState(
    updateSiteImagesAction,
    initialActionState
  )

  return (
    <form action={formAction} className="flex flex-col gap-6">
      {groups.map((group) => (
        <FieldSet key={group.legend}>
          <FieldLegend>{group.legend}</FieldLegend>
          <FieldGroup className="grid gap-4 lg:grid-cols-3">
            {group.images.map((image) => (
              <ImageField
                key={image.slot}
                image={image}
                pending={pending}
                state={state}
              />
            ))}
          </FieldGroup>
        </FieldSet>
      ))}

      {state.message ? (
        <Alert variant={state.status === "error" ? "destructive" : "default"}>
          {state.status === "error" ? (
            <TriangleAlertIcon />
          ) : (
            <CircleCheckBigIcon />
          )}
          <AlertTitle>
            {state.status === "error" ? labels.errorTitle : labels.successTitle}
          </AlertTitle>
          <AlertDescription>{state.message}</AlertDescription>
        </Alert>
      ) : null}

      <Button type="submit" size="lg" disabled={pending} className="w-full">
        {pending ? (
          <LoaderCircleIcon data-icon="inline-start" className="animate-spin" />
        ) : (
          <ImageUpIcon data-icon="inline-start" />
        )}
        {pending ? labels.savingAction : labels.saveAction}
      </Button>
    </form>
  )
}
