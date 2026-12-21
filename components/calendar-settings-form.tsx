"use client"

import { useActionState } from "react"
import { LoaderCircleIcon } from "lucide-react"

import { updateCalendarSettingsAction } from "@/app/actions"
import { FormStatusAlert } from "@/components/form-status-alert"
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
import { getFieldErrors, initialActionState } from "@/lib/action-state"

type CalendarSettingsFormProps = {
  endDate: string
  startDate: string
}

export function CalendarSettingsForm({
  endDate,
  startDate,
}: CalendarSettingsFormProps) {
  const [state, formAction, pending] = useActionState(
    updateCalendarSettingsAction,
    initialActionState
  )

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <FieldGroup>
        <Field data-invalid={!!state.fieldErrors?.startDate || undefined}>
          <FieldLabel htmlFor="calendar-start-date">
            {messages.admin.settingsForm.startDateLabel}
          </FieldLabel>
          <Input
            id="calendar-start-date"
            name="startDate"
            type="date"
            defaultValue={startDate}
            aria-invalid={!!state.fieldErrors?.startDate || undefined}
            disabled={pending}
            required
          />
          <FieldDescription>
            {messages.admin.settingsForm.startDateDescription}
          </FieldDescription>
          <FieldError errors={getFieldErrors(state, "startDate")} />
        </Field>

        <Field data-invalid={!!state.fieldErrors?.endDate || undefined}>
          <FieldLabel htmlFor="calendar-end-date">
            {messages.admin.settingsForm.endDateLabel}
          </FieldLabel>
          <Input
            id="calendar-end-date"
            name="endDate"
            type="date"
            defaultValue={endDate}
            aria-invalid={!!state.fieldErrors?.endDate || undefined}
            disabled={pending}
            required
          />
          <FieldDescription>
            {messages.admin.settingsForm.endDateDescription}
          </FieldDescription>
          <FieldError errors={getFieldErrors(state, "endDate")} />
        </Field>
      </FieldGroup>

      <FormStatusAlert
        state={state}
        errorTitle={messages.admin.settingsForm.errorTitle}
        successTitle={messages.admin.settingsForm.successTitle}
      />

      <Button type="submit" size="lg" disabled={pending} className="w-full">
        {pending ? (
          <LoaderCircleIcon data-icon="inline-start" className="animate-spin" />
        ) : null}
        {pending
          ? messages.admin.settingsForm.savingAction
          : messages.admin.settingsForm.saveAction}
      </Button>
    </form>
  )
}
