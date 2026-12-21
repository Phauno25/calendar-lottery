import { redirect } from "next/navigation"

import { auth } from "@/auth"
import { BetForm } from "@/components/bet-form"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  formatCalendarRangeLabel,
  formatPredictionDate,
  getPredictionDateConstraints,
} from "@/lib/constants"
import { getCalendarSettings } from "@/lib/calendar-settings"
import { getBirthSettings } from "@/lib/birth-settings"
import { getPredictionByEmail } from "@/lib/predictions"
import { messages } from "@/i18n/es"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export default async function ApuestaPage() {
  const birthSettings = getBirthSettings()

  if (birthSettings.winnerScreenActive && birthSettings.birthDate) {
    redirect("/")
  }

  const session = await auth()
  const email = session?.user?.email

  if (!email) {
    redirect("/")
  }

  if (getPredictionByEmail(email)) {
    redirect("/apostar/registrado")
  }

  if (!session.user?.name) {
    redirect("/")
  }

  const settings = getCalendarSettings()
  const { hasOpenDates, max, min } = getPredictionDateConstraints(settings)
  const calendarRangeLabel = formatCalendarRangeLabel(settings)
  const userImage = session.user.image ?? null
  const userName = session.user.name

  return (
    <div className="app-shell">
      <main className="mx-auto flex w-full max-w-5xl px-3 py-8 sm:px-6 sm:py-12 lg:py-16">
        <Card className="w-full shadow-md lg:grid lg:grid-cols-[0.8fr_1.2fr]">
          <CardHeader className="content-start gap-4 border-b border-border/55 p-6 sm:p-8 lg:border-r lg:border-b-0 lg:p-10">
            <CardAction>
              <Badge variant="outline">
                {messages.betPage.badge}
              </Badge>
            </CardAction>
            <CardTitle className="max-w-sm font-serif text-4xl font-semibold tracking-[-0.025em] sm:text-5xl">
              {messages.betPage.title}
            </CardTitle>
            <CardDescription className="max-w-[65ch] text-base leading-relaxed">
              {hasOpenDates
                ? messages.betPage.availableDates(
                    calendarRangeLabel,
                    formatPredictionDate(min),
                    formatPredictionDate(max)
                  )
                : messages.betPage.noAvailableDates(calendarRangeLabel)}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-8 p-6 sm:p-8 lg:p-10">
            <div className="flex items-center gap-3 rounded-xl bg-muted/45 p-4">
              <Avatar size="lg">
                {userImage ? (
                  <AvatarImage src={userImage} alt={userName} />
                ) : null}
                <AvatarFallback>
                  {userName.trim().charAt(0).toUpperCase() || "?"}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="truncate font-medium">{userName}</p>
                <p className="text-sm text-muted-foreground">
                  {messages.betPage.googleIdentity}
                </p>
              </div>
            </div>
            <BetForm hasOpenDates={hasOpenDates} minDate={min} maxDate={max} />
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
