import { CalendarCheckIcon } from "lucide-react"

import { signIn } from "@/auth"
import { Button } from "@/components/ui/button"
import { messages } from "@/i18n/es"

type GoogleSignInButtonProps = {
  label?: string
  variant?: "default" | "outline"
}

export function GoogleSignInButton({
  label = messages.home.calendar.predictAction,
  variant = "default",
}: GoogleSignInButtonProps) {
  return (
    <form
      className="w-full sm:w-auto lg:w-full"
      action={async () => {
        "use server"
        await signIn("google", { redirectTo: "/apostar" })
      }}
    >
      <Button type="submit" size="lg" variant={variant} className="w-full animate-pulse">
        <CalendarCheckIcon data-icon="inline-start" />
        {label}
      </Button>
    </form>
  )
}
