import { useEffect, useRef, useState } from 'react'
import { fmtMoneyParts } from '../format.js'
import { useReducedMotion } from './hooks.js'

// Número de capa (um por ecrã): Outfit 700, cêntimos a 60 %, sinal "−" em sans.
// negative: despesas (o valor chega positivo e mostra-se com "−").
// Quando o valor muda (outro mês, outro ano, um pagamento), conta até ao novo valor (~450 ms,
// algarismos tabulares para não dançarem); com "menos movimento" troca logo.
export default function HeroNumber({ value, cents = 'auto', negative = false, tone = 'default', className = '' }) {
  const shown = useCountUp(Number(value) || 0)
  const { sign, int, dec } = fmtMoneyParts(shown, { cents })
  const neg = sign || (negative && Math.abs(Number(value) || 0) >= (cents === 'never' ? 0.5 : 0.005))
  return (
    <span className={['hero-num', tone === 'overdue' && 'overdue-t', className].filter(Boolean).join(' ')}>
      {neg && <span className="sg">−</span>}{int}{dec && <span className="c">{dec}</span>}
    </span>
  )
}

function useCountUp(target, ms = 450) {
  const reduce = useReducedMotion()
  const [shown, setShown] = useState(target)
  const from = useRef(target)
  useEffect(() => {
    const start = from.current
    if (reduce || start === target) { from.current = target; setShown(target); return }
    let raf = 0
    const t0 = performance.now()
    const tick = (now) => {
      const k = Math.min(1, (now - t0) / ms)
      const v = start + (target - start) * (1 - (1 - k) ** 3) // ease-out: abranda no fim
      from.current = v // interrompível: um valor novo parte de onde está
      setShown(k < 1 ? v : target)
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, reduce, ms])
  return shown
}
