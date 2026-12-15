import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import Seo from '../components/Seo'
import SocialLinks from '../components/SocialLinks'
import { FOUNDERS } from '../data/site'
import './About.css'

const ABOUT_IMAGE_URL = '/gallery/post1/post1.webp'

const values = [
  {
    title: 'Calidad artesanal',
    text: 'Doblamos cada limpiapipas para formar los pétalos y las hojas. Después unimos las piezas y ajustamos los tallos a la altura del florero.',
  },
  {
    title: 'Atención personalizada',
    text: 'Trabajamos directamente con vos para entender lo que necesitás, ya sea un regalo, una decoración o un arreglo para un evento especial.',
  },
  {
    title: 'Pasión creativa',
    text: 'Amamos lo que hacemos y eso se refleja en cada pieza. Buscamos constantemente nuevas formas de expresar belleza a través de nuestras manos.',
  },
] as const

function StorySection() {
  return (
    <section className="section bg-beige">
      <div className="container about-grid">
        <div className="about-text">
          <span className="eyebrow">Nuestra esencia</span>
          <h2>
            Arte con alma, <em>hecho en Costa Rica</em>
          </h2>
          <p>
            Somos Naye y Pablo. En nuestro taller de Costa Rica hacemos <strong>flores eternas</strong> con limpiapipas.
            Para un ramo, elegimos las flores, probamos cómo se ven juntas y ajustamos la altura de cada tallo antes de envolverlo.
          </p>
          <p>
            Si ya tenés una idea, mandanos una foto o contanos qué colores le gustan a la persona
            que va a recibir el regalo. Podemos armar desde una flor individual hasta un arreglo en florero.
          </p>
        </div>
        <figure className="about-figure framed">
          <img
            src={ABOUT_IMAGE_URL}
            alt="Arreglo de rosas eternas hecho a mano por Helvella"
            loading="lazy"
            decoding="async"
          />
          <figcaption>Hecho a mano, pétalo a pétalo</figcaption>
        </figure>
      </div>
    </section>
  )
}

function FoundersSection() {
  return (
    <section className="section bg-beige">
      <div className="container">
        <SectionHeader
          eyebrow="El equipo"
          title="Cofundadores"
          subtitle="Detrás de cada arreglo estamos los dos."
        />
        <div className="founders-grid">
          {FOUNDERS.map((founder) => (
            <article key={founder.name} className="founder-card">
              <div className="founder-avatar" aria-hidden="true">
                {founder.photo ? (
                  <img src={founder.photo} alt="" className="founder-photo" />
                ) : (
                  <span className="founder-initial">{founder.initial}</span>
                )}
              </div>
              <h3>{founder.name}</h3>
              <p>{founder.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ValuesSection() {
  return (
    <section className="section bg-beige">
      <div className="container">
        <SectionHeader eyebrow="Valores" title="Lo que nos define" />
        <ol className="values-grid">
          {values.map((value, index) => (
            <li key={value.title} className="value-card">
              <span className="value-index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function FutureSection() {
  return (
    <section className="section bg-beige">
      <div className="container">
        <div className="future-card surface-ciruela framed">
          <span className="eyebrow">Redes sociales</span>
          <h2>Más creaciones del taller</h2>
          <p>
            Seguimos creando nuevas flores, macetitas y arreglos. Seguinos en redes para enterarte
            de los lanzamientos y novedades.
          </p>
          <SocialLinks size="lg" showLabels onDark />
        </div>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <>
      <Seo page="about" />
      <PageHero
        eyebrow="Nuestra historia"
        title="Quiénes somos"
        lead="Helvella es un taller de flores eternas en Costa Rica. Nace del amor por las manualidades y el deseo de crear piezas que transmitan emoción y perduren en el tiempo."
      />
      <StorySection />
      <FoundersSection />
      <ValuesSection />
      <FutureSection />
    </>
  )
}
