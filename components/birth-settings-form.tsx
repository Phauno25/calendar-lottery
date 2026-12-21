"use client"

import { useActionState } from "react"
import {
  BabyIcon,
  CircleCheckBigIcon,
  LoaderCircleIcon,
  TriangleAlertIcon,
} from "lucide-react"

import { updateBirthSettingsAction } from "@/app/actions"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { messages } from "@/i18n/es"
import { initialActionState, type ActionState } from "@/lib/action-state"

type BirthSettingsFormProps = {
  birthDate: string | null
  winnerScreenActive: boolean
}

function getFieldErrors(state: ActionState, fieldName: string) {
  return state.fieldErrors?.[fieldName]?.map((message) => ({ message }))
}

export function BirthSettingsForm({
  birthDate,
  winnerScreenActive,
}: BirthSettingsFormProps) {
  const [state, formAction, pending] = useActionState(
    updateBirthSettingsAction,
    initialActionState
  )

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <FieldGroup>
        <Field data-invalid={!!state.fieldErrors?.birthDate || undefined}>
          <FieldLabel htmlFor="birth-date">
            {messages.admin.birthSettingsForm.birthDateLabel}
          </FieldLabel>
          <Input
            id="birth-date"
            name="birthDate"
            type="date"
            defaultValue={birthDate ?? ""}
            aria-invalid={!!state.fieldErrors?.birthDate || undefined}
            disabled={pending}
          />
          <FieldDescription>
            {messages.admin.birthSettingsForm.birthDateDescription}
          </FieldDescription>
          <FieldError errors={getFieldErrors(state, "birthDate")} />
        </Field>

        <Field>
          <label
            htmlFor="winner-screen-active"
            className="flex cursor-pointer items-start gap-3 rounded-xl bg-muted/55 p-4 transition-colors hover:bg-accent/45 has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/25 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-60"
          >
            <input
              id="winner-screen-active"
              name="winnerScreenActive"
              type="checkbox"
              defaultChecked={winnerScreenActive}
              disabled={pending}
              className="peer sr-only"
            />
            <span
              aria-hidden
              className="mt-0.5 flex h-6 w-11 shrink-0 items-center rounded-full bg-input p-0.5 transition-colors peer-checked:bg-primary peer-checked:[&>span]:translate-x-5 peer-focus-visible:ring-3 peer-focus-visible:ring-ring/30"
            >
              <span className="size-5 rounded-full bg-card shadow-2xs transition-transform" />
            </span>
            <span className="flex min-w-0 flex-col gap-1">
              <span className="flex items-center gap-2 text-sm font-medium">
                <BabyIcon aria-hidden className="size-4 text-primary" />
                {messages.admin.birthSettingsForm.activeLabel}
              </span>
              <span className="text-sm leading-normal text-muted-foreground">
                {messages.admin.birthSettingsForm.activeDescription}
              </span>
            </span>
          </label>
        </Field>
      </FieldGroup>

      {state.message ? (
        <Alert variant={state.status === "error" ? "destructive" : "default"}>
          {state.status === "error" ? (
            <TriangleAlertIcon />
          ) : (
            <CircleCheckBigIcon />
          )}
          <AlertTitle>
            {state.status === "error"
              ? messages.admin.birthSettingsForm.errorTitle
              : messages.admin.birthSettingsForm.successTitle}
          </AlertTitle>
          <AlertDescription>{state.message}</AlertDescription>
        </Alert>
      ) : null}

      <Button type="submit" size="lg" disabled={pending} className="w-full">
        {pending ? (
          <LoaderCircleIcon data-icon="inline-start" className="animate-spin" />
        ) : null}
        {pending
          ? messages.admin.birthSettingsForm.savingAction
          : messages.admin.birthSettingsForm.saveAction}
      </Button>
    </form>
  )
}
