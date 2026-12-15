import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { months, year } from '../data/calendar'
import ChevronIcon from './icons/ChevronIcon'
import './MonthPicker.css'

interface MonthPickerProps {
  value: number
  onChange: (month: number) => void
  field?: boolean
}

const names = months.map(name => name[0].toUpperCase() + name.slice(1))

export default function MonthPicker({ value, onChange, field = false }: MonthPickerProps) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  function dismiss() {
    setOpen(false)
    trigger.current?.focus({ preventScroll: true })
  }

  useEffect(() => {
    if (!open) return
    const menu = panel.current!
    menu.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus({ preventScroll: true })
    menu.scrollIntoView({ block: 'nearest', inline: 'nearest' })

    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [open])

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = names.length - 1
    const moves: Record<string, number> = {
      ArrowRight: index + 1, ArrowLeft: index - 1,
      ArrowDown: index + 3, ArrowUp: index - 3,
      Home: 0, End: last,
    }
    const next = moves[event.key]
    if (next === undefined) return
    event.preventDefault()
    if (next >= 0 && next <= last) panel.current?.querySelectorAll('button')[next].focus()
  }

  return (
    <div className="month-picker" ref={root}
      onBlur={event => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={event => {
        if (open && event.key === 'Escape') {
          event.preventDefault()
          dismiss()
        }
      }}>
      {field && <span className="month-field-label">Mes</span>}
      <button ref={trigger} type="button" className="month-trigger"
        aria-label={(field ? 'Mes de la fecha personal, ' : 'Cambiar mes, ') + names[value]}
        aria-expanded={open} aria-controls={id}
        onClick={() => setOpen(!open)}
        onKeyDown={event => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault()
            setOpen(true)
          }
        }}>
        {names[value]}
        <ChevronIcon direction="down" size={field ? 20 : 24} />
      </button>
      <div hidden={!open} id={id} ref={panel} className="month-options" role="group" aria-label={'Meses de ' + year}>
        <div className="month-caption">Elegí un mes <span>{year}</span></div>
        <div className="month-cells">
          {names.map((name, i) => (
            <button key={name} type="button" aria-pressed={i === value}
              onKeyDown={event => navigate(event, i)}
              onClick={() => {
                if (i !== value) onChange(i)
                dismiss()
              }}>
              {name}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
