import Image from "next/image";
import {
  CalendarDaysIcon,
  GemIcon,
  HeartPulseIcon,
  PartyPopperIcon,
} from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { GoogleSignInButton } from "@/components/google-sign-in-button";
import { FinalBirthScreen } from "@/components/final-birth-screen";
import { SiteFooter } from "@/components/site-footer";
import { messages } from "@/i18n/es";
import { getBirthSettings } from "@/lib/birth-settings";
import { getCalendarSettings } from "@/lib/calendar-settings";
import {
  buildCalendarMonths,
  type CalendarMonth,
  WEEKDAY_LABELS,
  formatPredictionDate,
  getDayFirstWeekdayOffset,
  getTodayInAppTimeZone,
} from "@/lib/constants";
import { listPredictions, type Prediction } from "@/lib/predictions";
import {
  FINAL_ILLUSTRATION_SLOT,
  isConfiguredSiteImage,
  type SiteImageSlot,
} from "@/lib/site-image-config";
import { getSiteImage, getSiteImages } from "@/lib/site-images";
import { cn } from "@/lib/utils";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type HomePageProps = {
  searchParams: Promise<{
    apuesta?: string;
  }>;
};

const RULE_ICONS = [HeartPulseIcon, PartyPopperIcon, GemIcon] as const;
type HeroBubble = {
  slot: SiteImageSlot;
  className: string;
  sizes: string;
  preload?: boolean;
};

const HERO_BUBBLES: HeroBubble[] = [
  {
    slot: 1,
    className:
      "hero-bubble-main top-1/2 left-1/2 size-[68%] -translate-x-1/2 -translate-y-1/2 shadow-md",
    sizes: "(min-width: 1024px) 38vw, 68vw",
    preload: true,
  },
  {
    slot: 2,
    className: "hero-bubble-left top-[8%] left-[2%] size-[31%] shadow-sm",
    sizes: "(min-width: 1024px) 18vw, 31vw",
  },
  {
    slot: 3,
    className: "hero-bubble-right right-[2%] bottom-[6%] size-[34%] shadow-sm",
    sizes: "(min-width: 1024px) 19vw, 34vw",
  },
];

const POLAROIDS: { slot: SiteImageSlot; className: string }[] = [
  { slot: 4, className: "-rotate-2" },
  { slot: 5, className: "-translate-y-2 rotate-1" },
  { slot: 6, className: "rotate-2" },
];
const MAX_VISIBLE_DAY_AVATARS = 4;

function groupPredictionsByDay(predictions: Prediction[]) {
  const grouped = new Map<string, Prediction[]>();

  for (const prediction of predictions) {
    const current = grouped.get(prediction.predictionDate) ?? [];
    current.push(prediction);
    grouped.set(prediction.predictionDate, current);
  }

  return grouped;
}

type PredictionDayState = "past" | "today" | "future";

function getPredictionDayState(
  dayIso: string,
  todayIso: string,
): PredictionDayState {
  if (dayIso < todayIso) return "past";
  if (dayIso > todayIso) return "future";
  return "today";
}

function getPredictionStatusBadge(predictionDate: string, todayIso: string) {
  const state = getPredictionDayState(predictionDate, todayIso);

  switch (state) {
    case "past":
      return {
        className: "bg-muted text-muted-foreground",
        label: messages.calendar.statuses.past,
        variant: "secondary" as const,
      };
    case "today":
      return {
        className: "bg-accent text-accent-foreground",
        label: messages.calendar.statuses.today,
        variant: "secondary" as const,
      };
    case "future":
      return {
        className: "border-primary bg-card text-foreground",
        label: messages.calendar.statuses.future,
        variant: "outline" as const,
      };
  }
}

function MonthCalendar({
  month,
  predictionsByDay,
  todayIso,
}: {
  month: CalendarMonth;
  predictionsByDay: Map<string, Prediction[]>;
  todayIso: string;
}) {
  const visibleDays = month.days;
  const leadingSlots = getDayFirstWeekdayOffset(visibleDays[0]?.iso ?? "");
  const trailingSlots = (7 - ((leadingSlots + visibleDays.length) % 7)) % 7;
  const voteCount = visibleDays.reduce(
    (total, day) => total + (predictionsByDay.get(day.iso)?.length ?? 0),
    0,
  );

  return (
    <section
      aria-labelledby={`month-${month.key}`}
      className="flex min-w-0 flex-col gap-4"
    >
      <div className="flex items-baseline justify-between gap-3">
        <h3
          id={`month-${month.key}`}
          className="font-serif text-3xl font-semibold capitalize tracking-[-0.02em]"
        >
          {month.label}
        </h3>
        <Badge variant="outline">
          {messages.calendar.voteCount(voteCount)}
        </Badge>
      </div>

      <div className="overflow-hidden rounded-sm bg-border/60 ring-1 ring-border/60">
        <div className="grid grid-cols-7 gap-px">
          {WEEKDAY_LABELS.map((day) => (
            <div
              key={`${month.key}-${day}`}
              className="bg-primary px-0.5 py-2.5 text-center text-[0.625rem] font-semibold uppercase tracking-[0.08em] text-white sm:py-3 sm:text-xs sm:tracking-[0.16em]"
            >
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-px bg-border">
          {Array.from({ length: leadingSlots }).map((_, index) => (
            <div
              key={`${month.key}-blank-${index}`}
              aria-hidden
              className="min-h-20 bg-muted sm:min-h-28"
            />
          ))}

          {visibleDays.map((day) => {
            const entries = predictionsByDay.get(day.iso) ?? [];
            const dayState = getPredictionDayState(day.iso, todayIso);
            const visibleEntries = entries.slice(0, MAX_VISIBLE_DAY_AVATARS);
            const hiddenEntries = entries.length - visibleEntries.length;

            return (
              <article
                key={day.iso}
                aria-label={`${day.label}${dayState === "today" ? `, ${messages.calendar.today}` : ""}. ${messages.calendar.voteCount(entries.length)}`}
                className={cn(
                  "flex min-h-20 min-w-0 flex-col gap-2 bg-background p-2 text-foreground sm:min-h-28 sm:p-3",
                  dayState === "past" && "bg-muted text-muted-foreground",
                  dayState === "today" && "bg-white/30 text-accent-foreground",
                )}
              >
                <div className="flex items-start justify-between gap-0.5">
                  <time
                    dateTime={day.iso}
                    className="text-sm font-semibold leading-none tabular-nums sm:text-base"
                  >
                    {day.day}
                  </time>
                  {dayState === "today" ? (
                    <span className="text-[0.45rem] font-bold uppercase leading-none tracking-[0.06em] sm:text-[0.5rem]">
                      {messages.calendar.today}
                    </span>
                  ) : null}
                </div>

                {entries.length ? (
                  <div className="mt-auto flex min-w-0 flex-row items-center gap-2">
                    <AvatarGroup
                      aria-label={entries.map((entry) => entry.name).join(", ")}
                    >
                      {visibleEntries.map((prediction) => (
                        <Avatar
                          key={prediction.id}
                          size="sm"
                          title={`${prediction.name} - ${formatPredictionDate(prediction.predictionDate)}`}
                          className="ring-2 ring-card"
                        >
                          {prediction.avatarSrc ? (
                            <AvatarImage
                              src={prediction.avatarSrc}
                              alt={prediction.name}
                            />
                          ) : null}
                          <AvatarFallback>{prediction.initial}</AvatarFallback>
                        </Avatar>
                      ))}
                      {hiddenEntries > 0 ? (
                        <AvatarGroupCount className="text-[0.625rem]">
                          +{hiddenEntries}
                        </AvatarGroupCount>
                      ) : null}
                    </AvatarGroup>
                    <p className="hidden truncate text-xs text-current/75 md:block lg:text-sm">
                      {entries.map((entry) => entry.name).join(", ")}
                    </p>
                  </div>
                ) : null}
              </article>
            );
          })}

          {Array.from({ length: trailingSlots }).map((_, index) => (
            <div
              key={`${month.key}-trailing-blank-${index}`}
              aria-hidden
              className="min-h-20 bg-muted sm:min-h-28"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default async function Home({ searchParams }: HomePageProps) {
  const settings = getCalendarSettings();
  const birthSettings = getBirthSettings();
  const predictions = listPredictions();

  if (birthSettings.winnerScreenActive && birthSettings.birthDate) {
    return (
      <FinalBirthScreen
        birthDate={birthSettings.birthDate}
        illustrationSrc={getSiteImage(FINAL_ILLUSTRATION_SLOT).src}
        predictions={predictions}
      />
    );
  }

  const imagesBySlot = new Map(
    getSiteImages().map((image) => [image.slot, image]),
  );
  // Las posiciones sin imagen configurada no se muestran.
  const heroBubbles = HERO_BUBBLES.flatMap((bubble) => {
    const image = imagesBySlot.get(bubble.slot);
    return isConfiguredSiteImage(image) ? [{ ...bubble, src: image.src }] : [];
  });
  const polaroids = POLAROIDS.flatMap((polaroid) => {
    const image = imagesBySlot.get(polaroid.slot);
    return isConfiguredSiteImage(image)
      ? [{ ...polaroid, src: image.src }]
      : [];
  });
  const query = await searchParams;
  const todayIso = getTodayInAppTimeZone();
  const predictionsByDay = groupPredictionsByDay(predictions);
  const calendarMonths = buildCalendarMonths(
    settings.startDate,
    settings.endDate,
  );
  const titleParts = messages.home.hero.title.split(" ");
  const titleName = titleParts.pop();
  const titleLead = titleParts.join(" ");

  return (
    <div className="app-shell">
      <main className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-8 sm:px-6 sm:py-12 lg:gap-14 lg:px-8 lg:py-16">
        <section
          className={cn(
            "grid items-center gap-8 lg:gap-12",
            heroBubbles.length > 0 && "lg:grid-cols-[0.82fr_1.18fr]",
          )}
        >
          <div className="flex flex-col items-start gap-5 lg:pl-6">
            <h1 className="max-w-xl text-balance font-serif text-5xl font-semibold sm:text-6xl lg:text-7xl">
              {titleLead}
              <br />
              <em className="font-bold text-primary">{titleName}</em>
            </h1>
            <p className="max-w-[54ch] text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              {messages.home.hero.description}
            </p>
            <div className="w-full max-w-xs">
              <GoogleSignInButton />
            </div>
            <div className="flex max-w-[48ch] items-start gap-2 text-xs leading-relaxed">
              <p className="text-muted-foreground">
                {messages.home.calendar.authHint}
              </p>
            </div>
          </div>

          {heroBubbles.length ? (
            <div
              aria-hidden
              className="hero-image relative mx-auto aspect-[4/3] w-full max-w-2xl lg:aspect-square"
            >
              {heroBubbles.map((bubble) => (
                <div
                  key={bubble.slot}
                  className={cn(
                    "hero-bubble absolute overflow-hidden rounded-full border-4 border-card",
                    bubble.className,
                  )}
                >
                  <Image
                    src={bubble.src}
                    alt=""
                    fill
                    preload={bubble.preload}
                    unoptimized
                    sizes={bubble.sizes}
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          ) : null}
        </section>

        {query.apuesta === "ok" ? (
          <Alert className="border-primary/15 bg-accent/35 text-foreground">
            <PartyPopperIcon />
            <AlertTitle>{messages.home.success.title}</AlertTitle>
            <AlertDescription>
              {messages.home.success.description}
            </AlertDescription>
          </Alert>
        ) : null}

        <section
          id="calendario"
          className="scroll-mt-6 rounded border-2 border-[#dcc594] bg-card p-4 shadow-sm sm:p-6 lg:p-8"
        >
          <header className="flex flex-col items-start justify-between gap-4 pb-7 sm:flex-row sm:items-end">
            <div className="flex max-w-3xl flex-col gap-2">
              <h2 className="flex items-center gap-2 font-serif text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
                <CalendarDaysIcon aria-hidden />
                {messages.home.calendar.title}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {messages.home.calendar.description}
              </p>
            </div>
          </header>

          <div className="flex flex-col gap-10">
            <div className="flex min-w-0 flex-col gap-12">
              {calendarMonths.map((month) => (
                <MonthCalendar
                  key={month.key}
                  month={month}
                  predictionsByDay={predictionsByDay}
                  todayIso={todayIso}
                />
              ))}
            </div>
          </div>
        </section>

        <Card
          aria-labelledby="predictions-title"
          className="rounded border-2 border-border shadow-sm"
        >
          <CardHeader className="flex flex-col items-baseline justify-start gap-x-4 gap-y-1">
            <CardTitle className="font-serif text-2xl font-semibold">
              <h2 id="predictions-title">{messages.home.predictions.title}</h2>
            </CardTitle>
            <CardDescription className="text-xs">
              {messages.home.predictions.description}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {predictions.length ? (
              <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 pt-4">
                {predictions.map((prediction) => {
                  const statusBadge = getPredictionStatusBadge(
                    prediction.predictionDate,
                    todayIso,
                  );

                  return (
                    <article
                      key={prediction.id}
                      className="flex items-center gap-3 border-t border-border py-3 first:border-t-0 first:pt-0 sm:nth-[2]:border-t-0 sm:nth-[2]:pt-0"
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
                        variant={statusBadge.variant}
                        className={cn(
                          "max-w-24 text-wrap text-center text-[0.625rem]",
                          statusBadge.className,
                        )}
                      >
                        {statusBadge.label}
                      </Badge>
                    </article>
                  );
                })}
              </div>
            ) : (
              <Empty className="py-6">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <GemIcon />
                  </EmptyMedia>
                  <EmptyTitle>
                    {messages.home.predictions.emptyTitle}
                  </EmptyTitle>
                  <EmptyDescription>
                    {messages.home.predictions.emptyDescription}
                  </EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                  <GoogleSignInButton
                    label={messages.home.predictions.emptyAction}
                    variant="outline"
                  />
                </EmptyContent>
              </Empty>
            )}
          </CardContent>
        </Card>

        {polaroids.length ? (
          <section
            aria-hidden
            className="flex w-full items-center justify-center lg:gap-16 py-2 sm:gap-6 sm:py-4"
          >
            {polaroids.map((polaroid) => (
              <figure
                key={polaroid.slot}
                className={cn(
                  "w-[29%] hover:rotate-1 even:hover:-rotate-1 transition-transform ease-in max-w-60 bg-card p-2 pb-6 shadow-md ring-1 ring-border/50 sm:p-3 sm:pb-9",
                  polaroid.className,
                )}
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                  <Image
                    src={polaroid.src}
                    alt=""
                    fill
                    unoptimized
                    sizes="(min-width: 640px) 15rem, 29vw"
                    className="object-cover"
                  />
                </div>
              </figure>
            ))}
          </section>
        ) : null}

        <section className="grid gap-7 border-t border-border pt-8 lg:grid-cols-[0.75fr_2.25fr] lg:gap-12">
          <div>
            <h2 className="font-serif text-3xl font-semibold tracking-[-0.02em]">
              {messages.home.rules.title}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {messages.home.rules.description}
            </p>
          </div>
          <ol className="grid gap-5 sm:grid-cols-3">
            {messages.home.rules.items.map((rule, index) => {
              const Icon = RULE_ICONS[index];

              return (
                <li
                  key={rule}
                  className="border-b border-border pt-24 pb-4 flex flex-col gap-4 justify-end items-center"
                >
                  <Icon
                    width={32}
                    height={32}
                    strokeWidth={1}
                    aria-hidden
                    className="mb-3 text-primary"
                  />
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {rule}
                  </p>
                </li>
              );
            })}
          </ol>
        </section>
      </main>
      <SiteFooter className="pl-2" />
    </div>
  );
}
