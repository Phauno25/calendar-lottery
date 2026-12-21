import Link from "next/link"
import { CalendarDaysIcon, CircleCheckBigIcon, ShieldCheckIcon } from "lucide-react"
import { redirect } from "next/navigation"

import { auth } from "@/auth"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { messages } from "@/i18n/es"
import { isAdminEmail } from "@/lib/admin-auth"
import { getBirthSettings } from "@/lib/birth-settings"
import { formatPredictionDate } from "@/lib/constants"
import { getPredictionByEmail } from "@/lib/predictions"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export default async function ExistingPredictionPage() {
  const birthSettings = getBirthSettings()

  if (birthSettings.winnerScreenActive && birthSettings.birthDate) {
    redirect("/")
  }

  const session = await auth()
  const email = session?.user?.email

  if (!email) {
    redirect("/")
  }

  const prediction = getPredictionByEmail(email)

  if (!prediction) {
    redirect("/apostar")
  }

  const administrator = isAdminEmail(email)

  return (
    <div className="app-shell">
      <main className="mx-auto flex w-full max-w-3xl px-3 py-8 sm:px-6 sm:py-12 lg:py-16">
        <Card className="w-full shadow-md">
          <CardHeader className="gap-3 border-b border-border/55 p-6 sm:p-8">
            <CardAction>
              <Badge variant="outline">
                {messages.existingPredictionPage.badge}
              </Badge>
            </CardAction>
            <CardTitle className="max-w-xl font-serif text-4xl font-semibold tracking-[-0.025em] sm:text-5xl">
              {messages.existingPredictionPage.title}
            </CardTitle>
            <CardDescription className="text-base">{prediction.name}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-6 p-6 sm:p-8">
            <Alert className="border-primary/25 bg-primary/8 text-foreground">
              <CircleCheckBigIcon />
              <AlertTitle>
                {messages.existingPredictionPage.alertTitle}
              </AlertTitle>
              <AlertDescription>
                {messages.existingPredictionPage.alertDescription(
                  formatPredictionDate(prediction.predictionDate)
                )}
              </AlertDescription>
            </Alert>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/#calendario"
                className={buttonVariants({ size: "lg" })}
              >
                <CalendarDaysIcon data-icon="inline-start" />
                {messages.existingPredictionPage.calendarAction}
              </Link>
              {administrator ? (
                <Link
                  href="/admin"
                  className={buttonVariants({ variant: "outline", size: "lg" })}
                >
                  <ShieldCheckIcon data-icon="inline-start" />
                  {messages.existingPredictionPage.adminAction}
                </Link>
              ) : null}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
