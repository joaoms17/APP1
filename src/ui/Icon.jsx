import { useRef } from 'react'
import { ICONS } from './icons.js'

// Ícone SVG (24×24, traço 1,8, currentColor). Sempre decorativo: o nome acessível
// vem do botão/ligação que o contém.
// Quando o mesmo ícone passa a outro (olho → olho riscado, ✓ → …), o novo entra com um crossfade
// desfocado curto em vez de trocar de repente; no primeiro desenho não anima.
export default function Icon({ name, size = 'md', className = '' }) {
  if (import.meta.env?.DEV && !ICONS[name]) console.warn(`Icon: ícone desconhecido "${name}"`)
  const first = useRef(name)
  const swapped = name !== first.current
  const cls = ['i', size !== 'md' && size, swapped && 'i-swap', className].filter(Boolean).join(' ')
  return (
    <svg key={name} className={cls} viewBox="0 0 24 24" aria-hidden="true" focusable="false"
      dangerouslySetInnerHTML={{ __html: ICONS[name] || '' }} />
  )
}
