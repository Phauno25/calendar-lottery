"use client"

import { useActionState } from "react"
import { LoaderCircleIcon } from "lucide-react"

import { submitBetAction } from "@/app/actions"
import { FormStatusAlert } from "@/components/form-status-alert"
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
import { getFieldErrors, initialActionState } from "@/lib/action-state"
import { formatPredictionDate } from "@/lib/constants"
import { messages } from "@/i18n/es"

type BetFormProps = {
  hasOpenDates: boolean
  maxDate: string
  minDate: string
}

export function BetForm({ hasOpenDates, maxDate, minDate }: BetFormProps) {
  const [state, formAction, pending] = useActionState(
    submitBetAction,
    initialActionState
  )

  return (
    <form action={formAction} className="flex flex-col gap-6">
      <FormStatusAlert state={state} errorTitle={messages.betForm.errorTitle} />

      <FieldSet>
        <FieldLegend>{messages.betForm.legend}</FieldLegend>
        <FieldGroup>
          <Field data-invalid={!!state.fieldErrors?.predictionDate || undefined}>
            <FieldLabel htmlFor="predictionDate">
              {messages.betForm.predictionDate.label}
            </FieldLabel>
            <Input
              id="predictionDate"
              name="predictionDate"
              type="date"
              min={minDate}
              max={maxDate}
              disabled={!hasOpenDates}
              aria-invalid={!!state.fieldErrors?.predictionDate || undefined}
              required
            />
            <FieldDescription>
              {hasOpenDates
                ? messages.betForm.predictionDate.availableDescription(
                    formatPredictionDate(minDate),
                    formatPredictionDate(maxDate)
                  )
                : messages.betForm.predictionDate.unavailableDescription}
            </FieldDescription>
            <FieldError errors={getFieldErrors(state, "predictionDate")} />
          </Field>
        </FieldGroup>
      </FieldSet>

      <Button
        type="submit"
        size="lg"
        disabled={pending || !hasOpenDates}
        className="w-full sm:w-fit"
      >
        {pending ? (
          <LoaderCircleIcon data-icon="inline-start" className="animate-spin" />
        ) : null}
        {pending
          ? messages.betForm.submitting
          : hasOpenDates
            ? messages.betForm.submit
            : messages.betForm.unavailable}
      </Button>
    </form>
  )
}
