import { LogInIcon } from "lucide-react"

import { signIn } from "@/auth"
import { Button } from "@/components/ui/button"
import { messages } from "@/i18n/es"

export function AdminLoginForm() {
  return (
    <form
      action={async () => {
        "use server"
        await signIn("google", { redirectTo: "/admin" })
      }}
    >
      <Button type="submit" size="lg" className="w-full">
        <LogInIcon data-icon="inline-start" />
        {messages.admin.loginForm.submit}
      </Button>
    </form>
  )
}
