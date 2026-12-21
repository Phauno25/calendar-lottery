export type ActionState = {
  status: "idle" | "error" | "success"
  message?: string
  fieldErrors?: Record<string, string[] | undefined>
}

export const initialActionState: ActionState = {
  status: "idle",
}

/** Errores de un campo con el formato que espera `<FieldError>`. */
export function getFieldErrors(state: ActionState, fieldName: string) {
  return state.fieldErrors?.[fieldName]?.map((message) => ({ message }))
}
