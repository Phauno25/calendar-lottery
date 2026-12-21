import { db, type BirthSettingsRow } from "@/lib/db"

export type BirthSettings = {
  birthDate: string | null
  winnerScreenActive: boolean
  updatedAt: string
}

const getBirthSettingsStatement = db.prepare(`
  SELECT id, birth_date, winner_screen_active, updated_at
  FROM birth_settings
  WHERE id = 1
`)

const updateBirthSettingsStatement = db.prepare(`
  UPDATE birth_settings
  SET birth_date = @birthDate,
      winner_screen_active = @winnerScreenActive,
      updated_at = @updatedAt
  WHERE id = 1
`)

function toBirthSettings(row: BirthSettingsRow): BirthSettings {
  return {
    birthDate: row.birth_date,
    winnerScreenActive: row.winner_screen_active === 1,
    updatedAt: row.updated_at,
  }
}

/**
 * El nacimiento está anunciado cuando la pantalla final está activa y hay
 * fecha cargada: la portada muestra a los ganadores y se cierran las apuestas.
 */
export function isBirthAnnounced(
  settings: BirthSettings
): settings is BirthSettings & { birthDate: string } {
  return settings.winnerScreenActive && settings.birthDate !== null
}

export function getBirthSettings() {
  const row = getBirthSettingsStatement.get() as BirthSettingsRow | undefined

  if (!row) {
    throw new Error("Birth settings are missing.")
  }

  return toBirthSettings(row)
}

export function updateBirthSettings(input: {
  birthDate: string | null
  winnerScreenActive: boolean
}) {
  updateBirthSettingsStatement.run({
    birthDate: input.birthDate,
    winnerScreenActive: input.winnerScreenActive ? 1 : 0,
    updatedAt: new Date().toISOString(),
  })

  return getBirthSettings()
}
