import { messages } from "@/i18n/es"
import type { CalendarSettings } from "@/lib/calendar-settings"

export const APP_TIME_ZONE = "America/Argentina/Buenos_Aires"
export const MAX_CALENDAR_DAYS = 366
export const WEEKDAY_LABELS = messages.calendar.weekdays

export type CalendarDay = {
  day: number
  iso: string
  label: string
}

export type CalendarMonth = {
  key: string
  label: string
  monthIndex: number
  year: number
  days: CalendarDay[]
}

const monthFormatter = new Intl.DateTimeFormat("es-AR", {
  month: "long",
  timeZone: "UTC",
  year: "numeric",
})

const dateFormatter = new Intl.DateTimeFormat("es-AR", {
  day: "numeric",
  month: "long",
  timeZone: "UTC",
  year: "numeric",
})

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1)
}

function isoToUtcDate(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)

  if (!match) {
    return null
  }

  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const date = new Date(Date.UTC(year, month - 1, day, 12))

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null
  }

  return date
}

function utcDateToIso(date: Date) {
  const year = date.getUTCFullYear()
  const month = String(date.getUTCMonth() + 1).padStart(2, "0")
  const day = String(date.getUTCDate()).padStart(2, "0")

  return `${year}-${month}-${day}`
}

export function isValidIsoDate(value: string) {
  return isoToUtcDate(value) !== null
}

export function addDaysToIsoDate(value: string, amount: number) {
  const date = isoToUtcDate(value)

  if (!date) {
    throw new Error("Invalid ISO date.")
  }

  date.setUTCDate(date.getUTCDate() + amount)
  return utcDateToIso(date)
}

export function getCalendarDayCount(startDate: string, endDate: string) {
  const start = isoToUtcDate(startDate)
  const end = isoToUtcDate(endDate)

  if (!start || !end || startDate > endDate) {
    return 0
  }

  return Math.floor((end.getTime() - start.getTime()) / 86_400_000) + 1
}

export function buildCalendarMonths(
  startDate: string,
  endDate: string
): CalendarMonth[] {
  if (!isValidIsoDate(startDate) || !isValidIsoDate(endDate) || startDate > endDate) {
    return []
  }

  const months = new Map<string, CalendarMonth>()

  for (let iso = startDate; iso <= endDate; iso = addDaysToIsoDate(iso, 1)) {
    const date = isoToUtcDate(iso)

    if (!date) {
      break
    }

    const year = date.getUTCFullYear()
    const monthIndex = date.getUTCMonth()
    const key = `${year}-${String(monthIndex + 1).padStart(2, "0")}`
    const month = months.get(key) ?? {
      key,
      label: capitalize(monthFormatter.format(date)),
      monthIndex,
      year,
      days: [],
    }

    month.days.push({
      day: date.getUTCDate(),
      iso,
      label: formatPredictionDate(iso),
    })
    months.set(key, month)
  }

  return [...months.values()]
}

function formatDateInTimeZone(date: Date) {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: APP_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
  const parts = formatter.formatToParts(date)
  const year = parts.find((part) => part.type === "year")?.value
  const month = parts.find((part) => part.type === "month")?.value
  const day = parts.find((part) => part.type === "day")?.value

  if (!year || !month || !day) {
    throw new Error("Could not format date in app timezone.")
  }

  return `${year}-${month}-${day}`
}

export function getTodayInAppTimeZone() {
  return formatDateInTimeZone(new Date())
}

export function getPredictionDateConstraints(
  settings: CalendarSettings,
  todayIso = getTodayInAppTimeZone()
) {
  const nextDay = addDaysToIsoDate(todayIso, 1)
  const min = nextDay > settings.startDate ? nextDay : settings.startDate
  const max = settings.endDate

  return {
    todayIso,
    min,
    max,
    hasOpenDates: min <= max,
  }
}

export function isSupportedPredictionDate(
  value: string,
  settings: CalendarSettings
) {
  return (
    isValidIsoDate(value) &&
    value >= settings.startDate &&
    value <= settings.endDate
  )
}

export function formatPredictionDate(value: string) {
  const date = isoToUtcDate(value)
  return date ? dateFormatter.format(date) : value
}

export function formatCalendarRangeLabel(settings: CalendarSettings) {
  return `${formatPredictionDate(settings.startDate)} al ${formatPredictionDate(settings.endDate)}`
}

export function getDayFirstWeekdayOffset(value: string) {
  const date = isoToUtcDate(value)
  return date ? (date.getUTCDay() + 6) % 7 : 0
}
