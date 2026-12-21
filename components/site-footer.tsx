import { messages } from "@/i18n/es"
import { getSiteAuthor } from "@/lib/site-config"
import { cn } from "@/lib/utils"

type SiteFooterProps = {
  className?: string
}

export function SiteFooter({ className }: SiteFooterProps) {
  const author = getSiteAuthor()

  if (!author) {
    return null
  }

  return (
    <footer className={cn("w-full", className)}>
      <p className="text-start text-xs text-muted-foreground/75">
        {messages.home.footer.createdBy}{" "}
        {author.url ? (
          <a
            className="underline decoration-primary/30 hover:decoration-primary"
            href={author.url}
            rel="noopener noreferrer"
          >
            {author.name}
          </a>
        ) : (
          author.name
        )}
      </p>
    </footer>
  )
}
