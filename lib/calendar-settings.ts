import { db, type CalendarSettingsRow } from "@/lib/db"

export type CalendarSettings = {
  startDate: string
  endDate: string
  updatedAt: string
}

const getCalendarSettingsStatement = db.prepare(`
  SELECT id, start_date, end_date, updated_at
  FROM calendar_settings
  WHERE id = 1
`)

const updateCalendarSettingsStatement = db.prepare(`
  UPDATE calendar_settings
  SET start_date = @startDate,
      end_date = @endDate,
      updated_at = @updatedAt
  WHERE id = 1
`)

function toCalendarSettings(row: CalendarSettingsRow): CalendarSettings {
  return {
    startDate: row.start_date,
    endDate: row.end_date,
    updatedAt: row.updated_at,
  }
}

export function getCalendarSettings() {
  const row = getCalendarSettingsStatement.get() as
    | CalendarSettingsRow
    | undefined

  if (!row) {
    throw new Error("Calendar settings are missing.")
  }

  return toCalendarSettings(row)
}

export function updateCalendarSettings(input: {
  startDate: string
  endDate: string
}) {
  updateCalendarSettingsStatement.run({
    ...input,
    updatedAt: new Date().toISOString(),
  })

  return getCalendarSettings()
}
