import type { ComponentProps } from "react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

type PersonAvatarProps = Omit<ComponentProps<typeof Avatar>, "children"> & {
  name: string
  src: string | null
}

function getInitial(name: string) {
  return name.trim().charAt(0).toUpperCase() || "?"
}

/** Foto de perfil de una persona, con su inicial si no tiene foto. */
export function PersonAvatar({
  name,
  src,
  title = name,
  ...props
}: PersonAvatarProps) {
  return (
    <Avatar title={title} {...props}>
      {src ? <AvatarImage src={src} alt={name} /> : null}
      <AvatarFallback>{getInitial(name)}</AvatarFallback>
    </Avatar>
  )
}
