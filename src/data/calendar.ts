export const year = 2027
export const months = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
]

export interface Occasion {
  date: string
  title: string
  idea: string
  post: string
  personal?: boolean
  popular?: boolean
}

export const occasions: Occasion[] = [
  {
    date: '2027-01-01', title: 'Año Nuevo', post: 'post6',
    idea: 'Para quien empieza un proyecto, una macetita de tulipanes en su escritorio y una nota con tu primer deseo del año.',
  },
  {
    date: '2027-02-14', title: 'San Valentín', post: 'post1',
    idea: 'Para el Día del Amor y la Amistad, combiná rosas color vino y una blanca. Contale en una carta qué recuerdo representa cada una.',
  },
  {
    date: '2027-03-08', title: 'Día Internacional de la Mujer', post: 'post18',
    idea: 'Si querés reconocer a una mujer que te abrió camino, acompañá unas lavandas con unas palabras sobre lo que aprendiste de ella.',
  },
  {
    date: '2027-03-21', title: 'Día de las Flores Amarillas', post: 'post2',
    idea: 'Sorprendé a quien te alegra los días con tres girasoles en un florero. En Costa Rica esta tradición también se celebra en septiembre.',
  },
  {
    date: '2027-04-23', title: 'Día del Libro', post: 'post11',
    idea: 'Regalá tu libro favorito junto con una rosa eterna. Dejá una dedicatoria en la página que te hizo pensar en esa persona.',
  },
  {
    date: '2027-05-15', title: 'Día Internacional de las Familias', post: 'post8',
    idea: 'Elegí una gerbera de un color distinto para cada integrante de la familia y juntalas en la mesa para el café.',
  },
  {
    date: '2027-06-08', title: 'Día de los Mejores Amigos', post: 'post8', popular: true,
    idea: 'Elegí dos gerberas de colores distintos y compartilas con esa persona que conoce todas tus historias.',
  },
  {
    date: '2027-06-20', title: 'Día del Padre', post: 'post14',
    idea: 'En Costa Rica se celebra el tercer domingo de junio. Para papá, elegí un broche de solapa en el color que más usa.',
  },
  {
    date: '2027-07-30', title: 'Día Internacional de la Amistad', post: 'post10',
    idea: 'Dos macetitas a juego, una para vos y otra para esa amistad que siempre te guarda un espacio en su mesa.',
  },
  {
    date: '2027-08-01', title: 'Día de la Novia', post: 'post6', popular: true,
    idea: 'Regalale tulipanes de su color favorito junto con una nota que le recuerde la primera vez que salieron.',
  },
  {
    date: '2027-08-15', title: 'Día de la Madre', post: 'post15',
    idea: 'En Costa Rica celebramos a mamá el 15 de agosto. Armá un ramo con las flores que te recuerdan el jardín de su casa.',
  },
  {
    date: '2027-08-18', title: 'Día de la Pareja', post: 'post11', popular: true,
    idea: 'Una rosa para cada uno. Elijan dos colores que les recuerden un viaje o una canción que comparten.',
  },
  {
    date: '2027-09-09', title: 'Día de la Niñez', post: 'post22',
    idea: 'Un osito entre tulipanes rosados para decorar el rincón de lectura y acompañar los cuentos de la noche.',
  },
  {
    date: '2027-09-21', title: 'Día de las Flores Amarillas', post: 'post21',
    idea: 'Para la segunda fecha de esta tradición, elegí tulipanes amarillos y lirios en una macetita que pueda tener cerca todo el año.',
  },
  {
    date: '2027-10-01', title: 'Día de la Persona Adulta Mayor', post: 'post3',
    idea: 'Llevá una hortensia a la próxima visita a tus abuelos y pediles que te cuenten la historia de una foto familiar.',
  },
  {
    date: '2027-10-03', title: 'Día del Novio', post: 'post12', popular: true,
    idea: 'Sorprendelo con un girasol para su escritorio y una invitación para pasar la tarde juntos.',
  },
  {
    date: '2027-11-22', title: 'Día de la Maestra y del Maestro', post: 'post12',
    idea: 'Un girasol para el escritorio y una tarjeta escrita a mano con esa lección que todavía recordás.',
  },
  {
    date: '2027-12-25', title: 'Navidad', post: 'post5',
    idea: 'Para quien reúne a la familia, llevá un centro de mesa de girasoles y margaritas que pueda conservar después de las fiestas.',
  },
]

export const personalIdeas = [
  { title: 'Aniversario de pareja', post: 'post1', idea: 'Recreá las flores de su primera cita o elegí una rosa por cada año que llevan juntos.' },
  { title: 'Cumpleaños de tu pareja', post: 'post9', idea: 'Una macetita de corazones y una invitación para volver a ese lugar especial para ustedes.' },
  { title: 'Cumpleaños de tu mamá', post: 'post3', idea: 'Elegí una hortensia en el tono favorito de mamá y regalásela con el desayuno.' },
  { title: 'Cumpleaños de tu papá', post: 'post17', idea: 'Una macetita para acompañarlo en su lugar favorito de la casa.' },
  { title: 'Cumpleaños de una amistad', post: 'post8', idea: 'Combiná una gerbera de su color favorito con una foto de un viaje que hicieron juntos.' },
  { title: 'Cumpleaños de un familiar', post: 'post6', idea: 'Unos tulipanes en los colores de su equipo o de su rincón favorito.' },
  { title: 'Aniversario de bodas', post: 'post15', idea: 'Elegí las flores del ramo de la boda para volver a compartir ese recuerdo.' },
  { title: 'Graduación', post: 'post12', idea: 'Un girasol para las fotos de la graduación y para su próximo escritorio.' },
  { title: 'Otra fecha especial', post: 'post21', idea: 'Pensá en un color que les recuerde un momento juntos y usalo como punto de partida para el arreglo.' },
]

export function dateLabel(date: string) {
  const [, month, day] = date.split('-')
  return Number(day) + ' de ' + months[Number(month) - 1]
}

export function monthOf(date: string) {
  return Number(date.slice(5, 7)) - 1
}

export function dateKey(month: number, day: number) {
  return new Date(Date.UTC(year, month, day)).toISOString().slice(0, 10)
}

export function daysInMonth(month: number) {
  return new Date(Date.UTC(year, month + 1, 0)).getUTCDate()
}

// Google uses an exclusive end date for all-day events. UTC keeps the date stable across devices.
export function googleCalendarUrl(item: Occasion, planGift = false) {
  const start = new Date(item.date + 'T00:00:00Z')
  if (planGift) start.setUTCDate(start.getUTCDate() - 7)
  const end = new Date(start)
  end.setUTCDate(end.getUTCDate() + 1)
  const compact = (date: Date) => date.toISOString().slice(0, 10).replaceAll('-', '')
  const title = item.personal ? item.title.replace(' de tu ', ' de mi ') : item.title
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: planGift ? 'Pedir flores para ' + title : title,
    dates: compact(start) + '/' + compact(end),
    details: (planGift ? title + ' · ' + dateLabel(item.date) + ' de ' + year + '\n' : '') + item.idea,
  })
  return 'https://calendar.google.com/calendar/r/eventedit?' + params.toString()
}

const localDate = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Costa_Rica' })

export function costaRicaDate(now = new Date()) {
  return localDate.format(now)
}

export function upcomingOccasions(today: string) {
  return occasions.filter(item => item.date >= today).slice(0, 3)
}
