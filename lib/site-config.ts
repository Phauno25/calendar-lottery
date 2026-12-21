import "server-only"

function readOptionalEnv(name: string) {
  const value = process.env[name]?.trim()
  return value ? value : null
}

/**
 * Datos del autor que se muestran en el pie de página.
 * Si `SITE_AUTHOR_NAME` no está definido, el pie de página no se renderiza.
 */
export function getSiteAuthor() {
  const name = readOptionalEnv("SITE_AUTHOR_NAME")

  if (!name) {
    return null
  }

  return {
    name,
    url: readOptionalEnv("SITE_AUTHOR_URL"),
  }
}
