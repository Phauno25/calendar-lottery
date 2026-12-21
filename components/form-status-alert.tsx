import { CircleCheckBigIcon, TriangleAlertIcon } from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import type { ActionState } from "@/lib/action-state"

type FormStatusAlertProps = {
  state: ActionState
  errorTitle: string
  /** Sin título de éxito, la alerta solo aparece cuando hay un error. */
  successTitle?: string
}

/** Muestra el mensaje de error o de éxito que devolvió una Server Action. */
export function FormStatusAlert({
  state,
  errorTitle,
  successTitle,
}: FormStatusAlertProps) {
  if (!state.message) return null

  const isError = state.status === "error"

  if (!isError && !successTitle) return null

  return (
    <Alert variant={isError ? "destructive" : "default"}>
      {isError ? <TriangleAlertIcon /> : <CircleCheckBigIcon />}
      <AlertTitle>{isError ? errorTitle : successTitle}</AlertTitle>
      <AlertDescription>{state.message}</AlertDescription>
    </Alert>
  )
}
