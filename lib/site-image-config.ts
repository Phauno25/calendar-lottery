export const HERO_IMAGE_SLOTS = [1, 2, 3] as const
export const POLAROID_IMAGE_SLOTS = [4, 5, 6] as const
export const FINAL_ILLUSTRATION_SLOT = 7 as const

export const SITE_IMAGE_SLOTS = [
  ...HERO_IMAGE_SLOTS,
  ...POLAROID_IMAGE_SLOTS,
  FINAL_ILLUSTRATION_SLOT,
] as const
export type SiteImageSlot = (typeof SITE_IMAGE_SLOTS)[number]

export const MAX_SITE_IMAGE_BYTES = 2 * 1024 * 1024
export const SITE_IMAGE_ACCEPTED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const

/**
 * Estado de una posición de imagen. Las posiciones `empty` no tienen imagen
 * configurada y no se muestran en el sitio.
 */
export type SiteImageSetting =
  | {
      slot: SiteImageSlot
      kind: "empty"
      src: null
      sourceUrl: ""
      fileName: null
      updatedAt: null
    }
  | {
      slot: SiteImageSlot
      kind: "url" | "upload"
      src: string
      sourceUrl: string
      fileName: string | null
      updatedAt: string
    }

export type ConfiguredSiteImage = Extract<SiteImageSetting, { src: string }>

export function isConfiguredSiteImage(
  image: SiteImageSetting | undefined
): image is ConfiguredSiteImage {
  return image !== undefined && image.kind !== "empty"
}
