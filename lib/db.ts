import Database from "better-sqlite3"
import { mkdirSync } from "node:fs"
import { join } from "node:path"

export type PredictionRow = {
  id: number
  name: string
  email: string
  prediction_date: string
  avatar_src: string | null
  created_at: string
  updated_at: string
}

export type CalendarSettingsRow = {
  id: number
  start_date: string
  end_date: string
  updated_at: string
}

export type BirthSettingsRow = {
  id: number
  birth_date: string | null
  winner_screen_active: number
  updated_at: string
}

export type SiteImageRow = {
  slot: number
  source_url: string | null
  image_data: Buffer | null
  mime_type: string | null
  file_name: string | null
  updated_at: string
}

const dataDirectory = join(process.cwd(), "data")
const databasePath = join(dataDirectory, process.env.DB_NAME ?? "calendar.sqlite")

const MAX_SITE_IMAGE_SLOT = 7

function siteImagesTableSql(tableName: string) {
  return `
    CREATE TABLE IF NOT EXISTS ${tableName} (
      slot INTEGER PRIMARY KEY CHECK (slot BETWEEN 1 AND ${MAX_SITE_IMAGE_SLOT}),
      source_url TEXT,
      image_data BLOB,
      mime_type TEXT,
      file_name TEXT,
      updated_at TEXT NOT NULL,
      CHECK (
        (source_url IS NOT NULL AND image_data IS NULL AND mime_type IS NULL) OR
        (source_url IS NULL AND image_data IS NOT NULL AND mime_type IS NOT NULL)
      )
    );
  `
}

/**
 * Las bases creadas antes de existir la ilustración final limitaban las
 * posiciones de imagen a 1-6. SQLite no permite cambiar un CHECK, así que se
 * recrea la tabla conservando los datos.
 */
function migrateSiteImagesSlotLimit(database: Database.Database) {
  const table = database
    .prepare(
      "SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'site_images'"
    )
    .get() as { sql: string } | undefined

  if (!table || table.sql.includes(`BETWEEN 1 AND ${MAX_SITE_IMAGE_SLOT}`)) {
    return
  }

  database.transaction(() => {
    database.exec(siteImagesTableSql("site_images_migration"))
    database.exec(`
      INSERT INTO site_images_migration
        (slot, source_url, image_data, mime_type, file_name, updated_at)
      SELECT slot, source_url, image_data, mime_type, file_name, updated_at
      FROM site_images;

      DROP TABLE site_images;
      ALTER TABLE site_images_migration RENAME TO site_images;
    `)
  })()
}

declare global {
  var __calendarDatabase: Database.Database | undefined
}

function createDatabase() {
  mkdirSync(dataDirectory, { recursive: true })

  const db = new Database(databasePath)

  db.pragma("journal_mode = WAL")
  migrateSiteImagesSlotLimit(db)
  db.exec(`
    CREATE TABLE IF NOT EXISTS predictions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE COLLATE NOCASE,
      prediction_date TEXT NOT NULL,
      avatar_src TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS calendar_settings (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      start_date TEXT NOT NULL,
      end_date TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS birth_settings (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      birth_date TEXT,
      winner_screen_active INTEGER NOT NULL DEFAULT 0 CHECK (winner_screen_active IN (0, 1)),
      updated_at TEXT NOT NULL
    );

    ${siteImagesTableSql("site_images")}

    INSERT OR IGNORE INTO calendar_settings (id, start_date, end_date, updated_at)
    VALUES (1, '2026-09-01', '2026-10-31', CURRENT_TIMESTAMP);

    INSERT OR IGNORE INTO birth_settings (id, birth_date, winner_screen_active, updated_at)
    VALUES (1, NULL, 0, CURRENT_TIMESTAMP);
  `)

  return db
}

export const db = globalThis.__calendarDatabase ?? createDatabase()

if (process.env.NODE_ENV !== "production") {
  globalThis.__calendarDatabase = db
}
