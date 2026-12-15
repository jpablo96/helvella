import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { costaRicaDate, dateLabel, months, monthOf, upcomingOccasions, year } from '../../data/calendar'
import { PAGES } from '../../data/seo'

export default function UpcomingDates() {
  // Hydrate with the same day as the static page, then follow local midnight in Costa Rica.
  const [today, setToday] = useState<string>(() => import.meta.env.VITE_BUILD_DATE ?? costaRicaDate())
  useEffect(() => {
    let timer: number
    function refresh() {
      window.clearTimeout(timer)
      const now = new Date()
      const day = costaRicaDate(now)
      setToday(day)
      const midnight = Date.parse(day + 'T00:00:00-06:00') + 86_400_000
      timer = window.setTimeout(refresh, midnight - now.getTime() + 100)
    }
    refresh()
    document.addEventListener('visibilitychange', refresh)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])

  const next = upcomingOccasions(today)
  const calendar = PAGES.calendar.path
  return (
    <section className="studio-block container upcoming" aria-labelledby="upcoming-title" data-section="calendario">
      <div className="studio-header">
        <h2 id="upcoming-title">{next.length ? 'Próximas fechas para regalar' : 'Fechas para recordar'}</h2>
        <Link className="studio-link" to={calendar}>Ver calendario completo →</Link>
      </div>
      <p>Siempre hay una buena razón para regalar flores eternas.</p>
      {next.length > 0 && (
        <ol className="upcoming-list">
          {next.map(item => (
            <li key={item.date}>
              <Link to={calendar + '#fecha-' + item.date}
                aria-label={'Ver ideas para ' + item.title + ', ' + dateLabel(item.date) + ' de ' + year}>
                <time dateTime={item.date}>
                  <strong>{item.date.slice(-2)}</strong>
                  {months[monthOf(item.date)].slice(0, 3)} {year}
                </time>
                <div>
                  <h3>{item.title}</h3>
                  <span>Ver ideas →</span>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      )}
      <p className="upcoming-personal">
        ¿Hay una fecha que solo ustedes conocen?{' '}
        <Link className="studio-link" to={calendar + '#mis-fechas'}>Anotá un aniversario o cumpleaños →</Link>
      </p>
    </section>
  )
}
