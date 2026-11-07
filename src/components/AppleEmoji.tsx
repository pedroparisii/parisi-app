import { Emoji } from 'react-apple-emojis'
import type { EmojiName } from '../emojis'

type Props = { name: EmojiName; size?: number; className?: string }

// Decorativo: o texto ao lado já nomeia o item, então escondemos do leitor de tela.
export default function AppleEmoji({ name, size = 24, className = '' }: Props) {
  return (
    <Emoji
      name={name}
      width={size}
      height={size}
      alt=""
      aria-label={undefined}
      aria-hidden
      draggable={false}
      className={`shrink-0 select-none ${className}`}
    />
  )
}
