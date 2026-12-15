import { Children, isValidElement, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { MOBILE_MEDIA_QUERY, REDUCED_MOTION_QUERY } from '../../constants/breakpoints'
import { useCart } from '../../hooks/useCart'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import ChevronIcon from '../icons/ChevronIcon'
import './HomeCarousel.css'

interface HomeCarouselProps {
  label: string
  trackClassName?: string
  autoPlayMs?: number
  children: ReactNode
}

export default function HomeCarousel({
  label, trackClassName, autoPlayMs = 3000, children,
}: HomeCarouselProps) {
  const slides = Children.toArray(children).filter(isValidElement)
  const count = slides.length
  const mobile = useMediaQuery(MOBILE_MEDIA_QUERY)
  const reducedMotion = useMediaQuery(REDUCED_MOTION_QUERY)
  const active = mobile && count > 1
  const { open: cartOpen } = useCart()
  const root = useRef<HTMLDivElement>(null)
  const start = useRef<{ x: number; y: number } | null>(null)
  const moved = useRef(false)
  const [{ index, previous, backwards }, setPosition] = useState({ index: 0, previous: -1, backwards: false })
  const [inView, setInView] = useState(false)
  const [touching, setTouching] = useState(false)
  const [paused, setPaused] = useState(false)
  const [keyboardFocus, setKeyboardFocus] = useState(false)

  useEffect(() => {
    if (!active || !root.current) return
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.intersectionRatio >= 0.35)
    }, { threshold: 0.35 })
    observer.observe(root.current)
    return () => observer.disconnect()
  }, [active])

  const step = useCallback((delta: number) => {
    if (!delta) return
    setPosition(({ index }) => ({
      index: (index + delta + count) % count, previous: index, backwards: delta < 0,
    }))
  }, [count])

  const playing = active && inView && !paused && !reducedMotion && !keyboardFocus &&
    !touching && !cartOpen

  useEffect(() => {
    if (!playing) return
    const timer = window.setTimeout(() => step(1), autoPlayMs)
    return () => window.clearTimeout(timer)
  }, [playing, index, step, autoPlayMs])

  if (!active) return <div className={trackClassName} role="region" aria-label={label}>{children}</div>

  return (
    <div ref={root} className="home-carousel" role="region" aria-label={label} aria-roledescription="carrusel"
      onKeyDown={event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          step(event.key === 'ArrowLeft' ? -1 : 1)
        }
      }}>
      <div className="home-carousel__stage"
        onFocusCapture={event => setKeyboardFocus(event.target.matches(':focus-visible'))}
        onBlurCapture={() => setKeyboardFocus(false)}
        onDragStart={event => event.preventDefault()}
        onPointerDown={event => {
          if (!event.isPrimary || event.button !== 0) return
          moved.current = false
          start.current = { x: event.clientX, y: event.clientY }
          if (event.target instanceof Element) event.target.setPointerCapture(event.pointerId)
          setTouching(true)
        }}
        onPointerCancel={() => { start.current = null; setTouching(false) }}
        onPointerUp={event => {
          if (!start.current || !event.isPrimary) return
          const dx = event.clientX - start.current.x
          const dy = event.clientY - start.current.y
          start.current = null
          setTouching(false)
          if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
            moved.current = true
            step(dx < 0 ? 1 : -1)
          }
        }}
        onClickCapture={event => {
          if (moved.current && event.detail > 0) {
            event.preventDefault()
            event.stopPropagation()
          }
        }}>
        <div className={trackClassName} data-backwards={backwards}>
          {slides.map((slide, i) => (
            <div key={slide.key ?? i} className="home-carousel__slide" inert={i !== index}
              role="group" aria-label={`${i + 1} de ${count}`}
              data-motion={previous < 0 ? undefined : i === index ? 'enter' : i === previous ? 'exit' : undefined}>
              {slide}
            </div>
          ))}
        </div>
      </div>
      <button type="button" className="home-carousel__nav glass-chip" aria-label={`Anterior en ${label}`}
        onClick={() => step(-1)}><ChevronIcon direction="left" /></button>
      <button type="button" className="home-carousel__nav home-carousel__next glass-chip"
        aria-label={`Siguiente en ${label}`} onClick={() => step(1)}><ChevronIcon direction="right" /></button>
      <div className="home-carousel__controls">
        {slides.map((slide, i) => (
          <button key={slide.key ?? i} type="button" className="home-carousel__dot"
            aria-label={`Ver elemento ${i + 1} de ${count}`} aria-current={i === index}
            onClick={() => step(i - index)} />
        ))}
        {!reducedMotion && (
          <button type="button" className="home-carousel__play"
            aria-label={paused ? 'Reanudar carrusel' : 'Pausar carrusel'} onClick={() => setPaused(!paused)}>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d={paused ? 'M4 2 14 8 4 14Z' : 'M4 2h3v12H4zM9 2h3v12H9z'} />
            </svg>
          </button>
        )}
      </div>
    </div>
  )
}
