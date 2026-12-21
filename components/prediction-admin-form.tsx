"use client"

import { type FormEvent, useActionState } from "react"
import {
  CircleCheckBigIcon,
  LoaderCircleIcon,
  Trash2Icon,
  TriangleAlertIcon,
} from "lucide-react"

import {
  deletePredictionAction,
  updatePredictionAction,
} from "@/app/actions"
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
import { initialActionState, type ActionState } from "@/lib/action-state"
import { formatPredictionDate } from "@/lib/constants"
import { messages } from "@/i18n/es"

function getFieldErrors(state: ActionState, fieldName: string) {
  return state.fieldErrors?.[fieldName]?.map((message) => ({ message }))
}

type PredictionAdminFormProps = {
  betId: number
  currentName: string
  currentEmail: string
  currentPredictionDate: string
  currentSrc: string | null
  maxDate: string
  minDate: string
}

export function PredictionAdminForm({
  betId,
  currentName,
  currentEmail,
  currentPredictionDate,
  currentSrc,
  maxDate,
  minDate,
}: PredictionAdminFormProps) {
  const [updateState, updateFormAction, updatePending] = useActionState(
    updatePredictionAction,
    initialActionState
  )
  const [deleteState, deleteFormAction, deletePending] = useActionState(
    deletePredictionAction,
    initialActionState
  )

  function handleDeleteSubmit(event: FormEvent<HTMLFormElement>) {
    if (
      !window.confirm(
        messages.admin.predictionForm.deleteConfirmation(currentName)
      )
    ) {
      event.preventDefault()
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-xl bg-muted/45 px-3 py-3 text-sm">
        <p className="font-medium text-foreground">
          {messages.admin.predictionForm.registeredEmail}
        </p>
        <p className="break-all text-muted-foreground">{currentEmail}</p>
      </div>

      <form action={updateFormAction} className="flex flex-col gap-4">
        <input type="hidden" name="betId" value={betId} />

        <FieldGroup>
          <Field data-invalid={!!updateState.fieldErrors?.name || undefined}>
            <FieldLabel htmlFor={`name-${betId}`}>
              {messages.admin.predictionForm.nameLabel}
            </FieldLabel>
            <Input
              id={`name-${betId}`}
              name="name"
              defaultValue={currentName}
              aria-invalid={!!updateState.fieldErrors?.name || undefined}
              disabled={deletePending}
              required
            />
            <FieldDescription>
              {messages.admin.predictionForm.nameDescription}
            </FieldDescription>
            <FieldError errors={getFieldErrors(updateState, "name")} />
          </Field>

          <Field
            data-invalid={!!updateState.fieldErrors?.predictionDate || undefined}
          >
            <FieldLabel htmlFor={`predictionDate-${betId}`}>
              {messages.admin.predictionForm.dateLabel}
            </FieldLabel>
            <Input
              id={`predictionDate-${betId}`}
              name="predictionDate"
              type="date"
              min={minDate}
              max={maxDate}
              defaultValue={currentPredictionDate}
              aria-invalid={
                !!updateState.fieldErrors?.predictionDate || undefined
              }
              disabled={deletePending}
              required
            />
            <FieldDescription>
              {messages.admin.predictionForm.dateDescription(
                formatPredictionDate(minDate),
                formatPredictionDate(maxDate)
              )}
            </FieldDescription>
            <FieldError errors={getFieldErrors(updateState, "predictionDate")} />
          </Field>

          <Field data-invalid={!!updateState.fieldErrors?.src || undefined}>
            <FieldLabel htmlFor={`src-${betId}`}>
              {messages.admin.predictionForm.avatarLabel}
            </FieldLabel>
            <Input
              id={`src-${betId}`}
              name="src"
              type="url"
              defaultValue={currentSrc ?? ""}
              aria-invalid={!!updateState.fieldErrors?.src || undefined}
              disabled={deletePending}
              placeholder={messages.admin.predictionForm.avatarPlaceholder}
            />
            <FieldDescription>
              {messages.admin.predictionForm.avatarDescription}
            </FieldDescription>
            <FieldError errors={getFieldErrors(updateState, "src")} />
          </Field>
        </FieldGroup>

        {updateState.message ? (
          <Alert
            variant={updateState.status === "error" ? "destructive" : "default"}
          >
            {updateState.status === "error" ? (
              <TriangleAlertIcon />
            ) : (
              <CircleCheckBigIcon />
            )}
            <AlertTitle>
              {updateState.status === "error"
                ? messages.admin.predictionForm.updateErrorTitle
                : messages.admin.predictionForm.updateSuccessTitle}
            </AlertTitle>
            <AlertDescription>{updateState.message}</AlertDescription>
          </Alert>
        ) : null}

        <Button
          type="submit"
          variant="outline"
          disabled={updatePending || deletePending}
          className="w-full sm:w-fit"
        >
          {updatePending ? (
            <LoaderCircleIcon data-icon="inline-start" className="animate-spin" />
          ) : null}
          {updatePending
            ? messages.admin.predictionForm.savingAction
            : messages.admin.predictionForm.saveAction}
        </Button>
      </form>

      <form
        action={deleteFormAction}
        onSubmit={handleDeleteSubmit}
        className="flex flex-col gap-3"
      >
        <input type="hidden" name="betId" value={betId} />

        {deleteState.status === "error" && deleteState.message ? (
          <Alert variant="destructive">
            <TriangleAlertIcon />
            <AlertTitle>
              {messages.admin.predictionForm.deleteErrorTitle}
            </AlertTitle>
            <AlertDescription>{deleteState.message}</AlertDescription>
          </Alert>
        ) : null}

        <Button
          type="submit"
          variant="destructive"
          disabled={updatePending || deletePending}
          className="w-full sm:w-fit"
        >
          {deletePending ? (
            <LoaderCircleIcon data-icon="inline-start" className="animate-spin" />
          ) : (
            <Trash2Icon data-icon="inline-start" />
          )}
          {deletePending
            ? messages.admin.predictionForm.deletingAction
            : messages.admin.predictionForm.deleteAction}
        </Button>
      </form>
    </div>
  )
}
