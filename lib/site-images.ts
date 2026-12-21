import { db, type SiteImageRow } from "@/lib/db"
import {
  SITE_IMAGE_SLOTS,
  type SiteImageSetting,
  type SiteImageSlot,
} from "@/lib/site-image-config"

export type StoredSiteImage = {
  data: Buffer
  fileName: string | null
  mimeType: string
  updatedAt: string
}

export type SiteImageUpdate =
  | { slot: SiteImageSlot; kind: "clear" }
  | { slot: SiteImageSlot; kind: "url"; sourceUrl: string }
  | {
      slot: SiteImageSlot
      kind: "upload"
      data: Buffer
      fileName: string
      mimeType: string
    }

const listSiteImagesStatement = db.prepare(`
  SELECT slot, source_url, NULL AS image_data, mime_type, file_name, updated_at
  FROM site_images
  ORDER BY slot ASC
`)

const getStoredSiteImageStatement = db.prepare(`
  SELECT slot, source_url, image_data, mime_type, file_name, updated_at
  FROM site_images
  WHERE slot = ? AND image_data IS NOT NULL
`)

const deleteSiteImageStatement = db.prepare(`
  DELETE FROM site_images
  WHERE slot = ?
`)

const upsertSiteImageUrlStatement = db.prepare(`
  INSERT INTO site_images (
    slot, source_url, image_data, mime_type, file_name, updated_at
  ) VALUES (
    @slot, @sourceUrl, NULL, NULL, NULL, @updatedAt
  )
  ON CONFLICT(slot) DO UPDATE SET
    source_url = excluded.source_url,
    image_data = NULL,
    mime_type = NULL,
    file_name = NULL,
    updated_at = excluded.updated_at
`)

const upsertSiteImageUploadStatement = db.prepare(`
  INSERT INTO site_images (
    slot, source_url, image_data, mime_type, file_name, updated_at
  ) VALUES (
    @slot, NULL, @data, @mimeType, @fileName, @updatedAt
  )
  ON CONFLICT(slot) DO UPDATE SET
    source_url = NULL,
    image_data = excluded.image_data,
    mime_type = excluded.mime_type,
    file_name = excluded.file_name,
    updated_at = excluded.updated_at
`)

function isSiteImageSlot(value: number): value is SiteImageSlot {
  return SITE_IMAGE_SLOTS.includes(value as SiteImageSlot)
}

function emptySiteImage(slot: SiteImageSlot): SiteImageSetting {
  return {
    slot,
    kind: "empty",
    src: null,
    sourceUrl: "",
    fileName: null,
    updatedAt: null,
  }
}

function toSiteImageSetting(row: SiteImageRow): SiteImageSetting | null {
  if (!isSiteImageSlot(row.slot)) return null

  if (row.source_url) {
    return {
      slot: row.slot,
      kind: "url",
      src: row.source_url,
      sourceUrl: row.source_url,
      fileName: null,
      updatedAt: row.updated_at,
    }
  }

  if (row.mime_type) {
    return {
      slot: row.slot,
      kind: "upload",
      src: `/api/site-images/${row.slot}?v=${encodeURIComponent(row.updated_at)}`,
      sourceUrl: "",
      fileName: row.file_name,
      updatedAt: row.updated_at,
    }
  }

  return null
}

export function getSiteImages(): SiteImageSetting[] {
  const rows = listSiteImagesStatement.all() as SiteImageRow[]
  const configuredImages = new Map<SiteImageSlot, SiteImageSetting>()

  for (const row of rows) {
    const image = toSiteImageSetting(row)
    if (image) configuredImages.set(image.slot, image)
  }

  return SITE_IMAGE_SLOTS.map(
    (slot) => configuredImages.get(slot) ?? emptySiteImage(slot)
  )
}

export function getSiteImage(slot: SiteImageSlot): SiteImageSetting {
  return (
    getSiteImages().find((image) => image.slot === slot) ?? emptySiteImage(slot)
  )
}

export function getStoredSiteImage(slot: number): StoredSiteImage | null {
  if (!isSiteImageSlot(slot)) return null

  const row = getStoredSiteImageStatement.get(slot) as
    | SiteImageRow
    | undefined

  if (!row?.image_data || !row.mime_type) return null

  return {
    data: row.image_data,
    fileName: row.file_name,
    mimeType: row.mime_type,
    updatedAt: row.updated_at,
  }
}

export const updateSiteImages = db.transaction(
  (updates: SiteImageUpdate[]) => {
    const updatedAt = new Date().toISOString()

    for (const update of updates) {
      if (update.kind === "clear") {
        deleteSiteImageStatement.run(update.slot)
        continue
      }

      if (update.kind === "url") {
        upsertSiteImageUrlStatement.run({
          slot: update.slot,
          sourceUrl: update.sourceUrl,
          updatedAt,
        })
        continue
      }

      upsertSiteImageUploadStatement.run({
        slot: update.slot,
        data: update.data,
        mimeType: update.mimeType,
        fileName: update.fileName,
        updatedAt,
      })
    }

    return getSiteImages()
  }
)
