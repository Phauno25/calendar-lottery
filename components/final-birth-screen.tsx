import Image from "next/image"
import { HeartIcon, TrophyIcon, UsersIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { SiteFooter } from "@/components/site-footer"
import { messages } from "@/i18n/es"
import { formatPredictionDate } from "@/lib/constants"
import type { Prediction } from "@/lib/predictions"
import { cn } from "@/lib/utils"

type FinalBirthScreenProps = {
  birthDate: string
  /** Ilustración cargada desde el admin. Si es null, no se muestra. */
  illustrationSrc: string | null
  predictions: Prediction[]
}

export function FinalBirthScreen({
  birthDate,
  illustrationSrc,
  predictions,
}: FinalBirthScreenProps) {
  const winners = predictions.filter(
    (prediction) => prediction.predictionDate === birthDate
  )
  const formattedBirthDate = formatPredictionDate(birthDate)
  const titleParts = messages.home.final.title.split(" ")
  const titleAccent = titleParts.pop()
  const titleLead = titleParts.join(" ")

  return (
    <div className="app-shell overflow-hidden">
      <main className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-8 sm:px-6 sm:py-12 lg:gap-14 lg:px-8 lg:py-16">
        <section
          className={cn(
            "grid items-center gap-8 lg:gap-14",
            illustrationSrc && "lg:grid-cols-[0.92fr_1.08fr]"
          )}
        >
          <div className="flex flex-col items-start gap-5 lg:pl-6">
            <h1 className="max-w-2xl text-balance font-serif text-5xl font-semibold tracking-[-0.035em] sm:text-6xl lg:text-7xl">
              {titleLead}
              <br />
              <em className="font-bold text-primary">{titleAccent}</em>
            </h1>
            <p className="max-w-[60ch] text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              {messages.home.final.description(formattedBirthDate)}
            </p>
            <div className="flex items-center gap-3 rounded-full bg-card px-4 py-2.5 shadow-sm">
              <HeartIcon aria-hidden className="size-4 fill-primary/15 text-primary" />
              <time
                dateTime={birthDate}
                className="text-sm font-semibold tabular-nums text-foreground"
              >
                {formattedBirthDate}
              </time>
            </div>
          </div>

          {illustrationSrc ? (
            <div className="final-illustration relative mx-auto flex aspect-[5/4] w-full max-w-xl items-center justify-center lg:aspect-square">
              <div aria-hidden className="absolute inset-[12%] rounded-full bg-accent/45" />
              <div className="relative z-10 size-full">
                <Image
                  src={illustrationSrc}
                  alt={messages.home.final.imageAlt}
                  fill
                  preload
                  unoptimized
                  sizes="(min-width: 1024px) 34rem, 84vw"
                  className="object-contain drop-shadow-[0_24px_30px_oklch(0.35_0.025_80_/_0.14)]"
                />
              </div>
            </div>
          ) : null}
        </section>

        <section
          aria-labelledby="winners-title"
          className="rounded-3xl bg-accent/55 px-5 py-8 shadow-sm sm:px-8 sm:py-10 lg:px-12"
        >
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <TrophyIcon
              aria-hidden
              className="mb-4 size-8 text-primary"
              strokeWidth={1.5}
            />
            <h2
              id="winners-title"
              className="text-balance font-serif text-3xl font-semibold tracking-[-0.025em] sm:text-4xl"
            >
              {winners.length
                ? messages.home.final.winnersTitle(winners.length)
                : messages.home.final.noWinnersTitle}
            </h2>
            <p className="mt-2 max-w-[60ch] text-pretty text-sm leading-relaxed text-accent-foreground/75 sm:text-base">
              {winners.length
                ? messages.home.final.winnersDescription(winners.length)
                : messages.home.final.noWinnersDescription}
            </p>

            {winners.length ? (
              <div
                className={`mt-7 grid w-full gap-3 ${
                  winners.length === 1 ? "max-w-2xl" : "sm:grid-cols-2"
                }`}
              >
                {winners.map((winner) => (
                  <article
                    key={winner.id}
                    className="flex items-center gap-4 rounded-2xl bg-card p-4 text-left shadow-sm sm:p-5"
                  >
                    <Avatar size="lg" title={winner.name}>
                      {winner.avatarSrc ? (
                        <AvatarImage src={winner.avatarSrc} alt={winner.name} />
                      ) : null}
                      <AvatarFallback>{winner.initial}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-serif text-2xl font-semibold">
                        {winner.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {formattedBirthDate}
                      </p>
                    </div>
                    <Badge className="shrink-0">
                      {messages.home.final.winnerBadge}
                    </Badge>
                  </article>
                ))}
              </div>
            ) : null}
          </div>
        </section>

        <Card aria-labelledby="final-participants-title" className="rounded-2xl">
          <CardHeader>
            <CardTitle className="font-serif text-3xl font-semibold tracking-[-0.02em]">
              <h2 id="final-participants-title">
                {messages.home.final.participantsTitle}
              </h2>
            </CardTitle>
            <CardDescription>
              {messages.home.final.participantsDescription}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {predictions.length ? (
              <div className="grid grid-cols-1 gap-x-8 pt-2 sm:grid-cols-2 lg:grid-cols-3">
                {predictions.map((prediction) => {
                  const isWinner = prediction.predictionDate === birthDate

                  return (
                    <article
                      key={prediction.id}
                      className="flex min-w-0 items-center gap-3 border-t border-border py-3 first:border-t-0 first:pt-0 sm:nth-[2]:border-t-0 sm:nth-[2]:pt-0 lg:nth-[3]:border-t-0 lg:nth-[3]:pt-0"
                    >
                      <Avatar title={prediction.name}>
                        {prediction.avatarSrc ? (
                          <AvatarImage
                            src={prediction.avatarSrc}
                            alt={prediction.name}
                          />
                        ) : null}
                        <AvatarFallback>{prediction.initial}</AvatarFallback>
                      </Avatar>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">
                          {prediction.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatPredictionDate(prediction.predictionDate)}
                        </p>
                      </div>
                      <Badge
                        variant={isWinner ? "default" : "secondary"}
                        className="shrink-0 text-xs"
                      >
                        {isWinner
                          ? messages.home.final.winnerBadge
                          : messages.home.final.participantBadge}
                      </Badge>
                    </article>
                  )
                })}
              </div>
            ) : (
              <Empty className="py-8">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <UsersIcon />
                  </EmptyMedia>
                  <EmptyTitle>
                    {messages.home.final.emptyParticipantsTitle}
                  </EmptyTitle>
                  <EmptyDescription>
                    {messages.home.final.emptyParticipantsDescription}
                  </EmptyDescription>
                </EmptyHeader>
              </Empty>
            )}
          </CardContent>
        </Card>
      </main>

      <SiteFooter className="mx-auto max-w-7xl px-4 pb-3 sm:px-6 lg:px-8" />
    </div>
  )
}
