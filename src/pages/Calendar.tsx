import { useEffect, useState, type FormEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import MonthPicker from '../components/MonthPicker'
import ChevronIcon from '../components/icons/ChevronIcon'
import Seo from '../components/Seo'
import ExternalLink from '../components/ExternalLink'
import WhatsAppIcon from '../components/icons/WhatsAppIcon'
import { costaRicaDate, dateKey, dateLabel, daysInMonth, googleCalendarUrl, monthOf, occasions, personalIdeas, year, type Occasion } from '../data/calendar'
import { galleryAlt, galleryItems } from '../data/gallery'
import { WHATSAPP_URL } from '../data/contact'
import './Calendar.css'

const storageKey = 'helvella:calendario:' + year
const weekdays = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']
const keyOf = (item: Occasion) => item.date + item.title

// Only restore known occasions and valid dates. Never store a person's name.
function restoreDates(): Occasion[] {
  const rows: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
  if (!Array.isArray(rows)) return []
  return rows.flatMap(row => {
    const idea = personalIdeas.find(item => item.title === row?.title)
    const date = row?.date
    if (!idea || typeof date !== 'string' || !/^2027-\d{2}-\d{2}$/.test(date)) return []
    if (dateKey(monthOf(date), Number(date.slice(-2))) !== date) return []
    return [{ ...idea, date, personal: true }]
  })
}

function MonthView({ items, active, choose }: {
  items: Occasion[]
  active: Occasion
  choose: (item: Occasion) => void
}) {
  const month = monthOf(active.date)
  const offset = (new Date(Date.UTC(year, month, 1)).getUTCDay() + 6) % 7
  const inMonth = items.filter(item => monthOf(item.date) === month)
  function changeMonth(value: number) {
    choose(items.find(item => monthOf(item.date) === value)!)
  }
  return (
    <section className="dates-month" aria-label="Calendario mensual">
      <div className="dates-controls">
        <button className="dates-step" aria-label="Mes anterior" disabled={month === 0} onClick={() => changeMonth(month - 1)}>
          <ChevronIcon direction="left" size={24} />
        </button>
        <MonthPicker value={month} onChange={changeMonth} />
        <button className="dates-step" aria-label="Mes siguiente" disabled={month === 11} onClick={() => changeMonth(month + 1)}>
          <ChevronIcon direction="right" size={24} />
        </button>
      </div>
      <div className="dates-grid">
        {weekdays.map(name => <span key={name} className="dates-weekday">{name}</span>)}
        {Array.from({ length: daysInMonth(month) }, (_, index) => {
          const day = index + 1
          const date = dateKey(month, day)
          const matches = inMonth.filter(item => item.date === date)
          const style = day === 1 ? { gridColumnStart: offset + 1 } : undefined
          return matches.length ? (
            <button key={date} style={style} onClick={() => choose(matches[0])}
              aria-pressed={date === active.date}
              aria-label={dateLabel(date) + ', ' + matches.map(item => item.title).join(', ')}>
              {day}
            </button>
          ) : <span key={date} style={style}>{day}</span>
        })}
      </div>
      <div className="dates-choices">
        {inMonth.map(item => (
          <button key={keyOf(item)} aria-pressed={keyOf(item) === keyOf(active)} onClick={() => choose(item)}>
            <span>{Number(item.date.slice(-2))}</span>{item.title}
          </button>
        ))}
      </div>
    </section>
  )
}

function GiftIdea({ item }: { item: Occasion }) {
  const work = galleryItems.find(entry => entry.id === item.post)!
  const message = '¡Hola! Me gustaría cotizar flores eternas para el ' + dateLabel(item.date) + ' de ' + year +
    '. Me gustó la idea de ' + work.title + '. ¿Qué opciones tienen?'
  return (
    <article id="idea" tabIndex={-1} className="dates-idea" aria-live="polite" aria-atomic="true">
      <Link to={'/galeria#' + work.id} className="dates-photo" aria-label={'Ver en la galería, ' + work.title}>
        <img src={work.images[0].replace('/gallery/', '/gallery-thumbs/')} alt={galleryAlt(work, 0)} width="540" height="675" />
      </Link>
      <div>
        <time dateTime={item.date}>{dateLabel(item.date)}</time>
        {item.popular && <span className="dates-popular">Celebración popular</span>}
        <h2>{item.title}</h2>
        <p>{item.idea}</p>
        <ExternalLink href={WHATSAPP_URL + '?text=' + encodeURIComponent(message)} className="dates-order">
          <WhatsAppIcon size={18} /> Consultar por WhatsApp
        </ExternalLink>
        <Link className="studio-link" to={'/galeria#' + work.id}>Ver el detalle en la galería →</Link>
        <div className="dates-google">
          <ExternalLink className="dates-export" href={googleCalendarUrl(item)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M7 3v4m10-4v4M3 10h18m-9 3v5m-2.5-2.5h5" />
            </svg>
            Agregar a Google Calendar
          </ExternalLink>
          <ExternalLink className="dates-plan" href={googleCalendarUrl(item, true)}>
            Agendar el pedido 7 días antes ↗
          </ExternalLink>
          <small>En Google Calendar confirmá la fecha y elegí cuándo recibir el aviso.</small>
        </div>
      </div>
    </article>
  )
}

export default function Calendar() {
  const [saved, setSaved] = useState<Occasion[]>([])
  const [active, setActive] = useState(occasions[1])
  const [month, setMonth] = useState(0)
  const [day, setDay] = useState(1)
  const [notice, setNotice] = useState('')
  const [temporary, setTemporary] = useState(false)
  const items = [...occasions, ...saved].sort((a, b) => a.date.localeCompare(b.date))

  const { hash } = useLocation()

  useEffect(() => {
    try { setSaved(restoreDates()) } catch { setTemporary(true) }
  }, [])

  useEffect(() => {
    if (hash === '#mis-fechas') {
      const section = document.getElementById('mis-fechas')
      section?.focus({ preventScroll: true })
      section?.scrollIntoView({ block: 'start' })
      return
    }
    const linked = occasions.find(item => hash === '#fecha-' + item.date)
    if (linked) {
      show(linked)
      return
    }
    const today = costaRicaDate()
    if (today.startsWith(String(year))) {
      setActive(occasions.find(item => item.date >= today) ?? occasions[occasions.length - 1])
    }
  }, [hash])

  function update(next: Occasion[]) {
    setSaved(next)
    try {
      localStorage.setItem(storageKey, JSON.stringify(next.map(({ date, title }) => ({ date, title }))))
      setTemporary(false)
    } catch { setTemporary(true) }
  }

  function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const title = new FormData(event.currentTarget).get('occasion')
    const idea = personalIdeas.find(entry => entry.title === title)
    if (!idea) return
    const item = { ...idea, date: dateKey(month, day), personal: true }
    if (saved.some(entry => keyOf(entry) === keyOf(item))) {
      setNotice('Ya tenés esta ocasión anotada para ese día.')
      return
    }
    update([...saved, item].sort((a, b) => a.date.localeCompare(b.date)))
    setActive(item)
    setNotice('Agregaste ' + item.title.toLowerCase() + ' para el ' + dateLabel(item.date) + '.')
  }

  function remove(item: Occasion) {
    update(saved.filter(entry => keyOf(entry) !== keyOf(item)))
    if (keyOf(active) === keyOf(item)) setActive(occasions.find(entry => monthOf(entry.date) === monthOf(item.date))!)
    setNotice('Se eliminó la fecha del ' + dateLabel(item.date) + '.')
  }

  function show(item: Occasion) {
    setActive(item)
    const panel = document.getElementById(window.matchMedia('(max-width: 850px)').matches ? 'idea' : 'mes')
    panel?.focus({ preventScroll: true })
    panel?.scrollIntoView({ block: 'start' })
  }

  return (
    <div className="container dates" data-section="calendario">
      <Seo page="calendar" />
      <header className="dates-intro">
        <div>
          <span className="studio-label">Helvella · Costa Rica</span>
          <h1>Calendario floral <em>{year}</em></h1>
          <p>Descubrí cuándo regalar flores eternas y elegí un detalle para cada ocasión.</p>
        </div>
        <a href="#mis-fechas" className="dates-add"><span aria-hidden="true">＋</span> Agregar una fecha personal</a>
      </header>

      <div className="dates-panel" id="mes" tabIndex={-1}>
        <MonthView items={items} active={active} choose={setActive} />
        <GiftIdea item={active} />
      </div>

      <section className="dates-personal" id="mis-fechas" tabIndex={-1}>
        <div>
          <h2>Tus fechas <em>especiales</em></h2>
          <p>Anotá tu aniversario, el cumpleaños de tu pareja o el de tu mamá. Cada fecha tendrá su propia idea de regalo.</p>
        </div>
        <div>
          <form onSubmit={add}>
            <label>Ocasión
              <select name="occasion">{personalIdeas.map(idea => <option key={idea.title}>{idea.title}</option>)}</select>
            </label>
            <MonthPicker field value={month} onChange={next => {
              setMonth(next)
              setDay(Math.min(day, daysInMonth(next)))
            }} />
            <label>Día
              <select value={day} onChange={event => setDay(Number(event.target.value))}>
                {Array.from({ length: daysInMonth(month) }, (_, i) => <option key={i}>{i + 1}</option>)}
              </select>
            </label>
            <button className="btn btn-primary">Agregar</button>
          </form>
          <small>{temporary ? 'El almacenamiento está bloqueado. Tus fechas se perderán al salir de la página.' : 'Guardamos tus fechas en este navegador. Si querés recibir avisos, agregalas también a Google Calendar.'}</small>
          <div role="status">{notice}</div>
          {saved.map(item => (
            <div className="dates-saved" key={keyOf(item)}>
              <button onClick={() => show(item)}>{dateLabel(item.date)} · {item.title} →</button>
              <ExternalLink href={googleCalendarUrl(item)} aria-label={'Agregar a Google Calendar, ' + item.title + ', ' + dateLabel(item.date)}>Google Calendar ↗</ExternalLink>
              <button aria-label={'Eliminar ' + item.title + ' del ' + dateLabel(item.date)} onClick={() => remove(item)}>Eliminar</button>
            </div>
          ))}
        </div>
      </section>

      <section className="dates-year">
        <h2>Fechas para regalar flores <em>en 2027</em></h2>
        <p>Elegí una celebración para ver la idea del taller. Las fechas marcadas como populares son tradiciones informales, sin carácter oficial en Costa Rica.</p>
        <ol>
          {occasions.map(item => (
            <li key={item.date} id={'fecha-' + item.date}>
              <button onClick={() => show(item)}>
                <time dateTime={item.date}>{dateLabel(item.date)}</time>
                <span>{item.title}{item.popular && <small className="dates-popular">Popular</small>}</span><span aria-hidden="true">↗</span>
              </button>
            </li>
          ))}
        </ol>
        <p>¿Cuándo se regalan flores amarillas? En Costa Rica se acostumbra el 21 de marzo y el 21 de septiembre.</p>
      </section>
    </div>
  )
}
