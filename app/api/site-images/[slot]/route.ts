import { getStoredSiteImage } from "@/lib/site-images"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slot: string }> }
) {
  const { slot } = await params
  const image = getStoredSiteImage(Number(slot))

  if (!image) {
    return new Response("Imagen no encontrada", { status: 404 })
  }

  return new Response(new Uint8Array(image.data), {
    headers: {
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      "Content-Type": image.mimeType,
      "Last-Modified": new Date(image.updatedAt).toUTCString(),
      "X-Content-Type-Options": "nosniff",
    },
  })
}
