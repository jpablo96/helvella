import { useId } from 'react'
import { IllustrationSvg } from './flowerCatalogRenderers'
import type { FlowerVariant } from './types'

type Props = { color: string; variant: FlowerVariant; className?: string }

function Leaves() {
  return (
    <>
      <path d="M98 162Q91 97 42 39M97 157Q113 74 168 52M90 120Q112 49 101 23" fill="none" stroke="#45634b" strokeWidth="4" />
      <path fill="#45634b" d="M61 75Q29 65 29 30Q57 38 61 75M128 94Q130 46 174 40Q169 78 128 94M84 122Q27 124 19 78Q64 78 84 122" />
      <path fill="#85a17a" d="M29 30Q41 60 61 75Q32 68 29 30M128 94Q159 67 174 40Q173 79 128 94M84 122Q43 109 19 78Q66 79 84 122M102 64Q97 29 125 14Q126 44 102 64M101 48Q81 43 85 13Q102 22 101 48" />
      <path fill="#628160" d="M108 127Q131 81 182 81Q164 126 108 127M107 59Q102 37 125 14Z" />
      <path d="M115 123Q132 108 171 88M100 64Q105 41 118 27" fill="none" stroke="#b6c298" strokeWidth="2" />
    </>
  )
}

function Sprig() {
  return (
    <g stroke="#9da77a" strokeWidth="1.7" fill="#fffdf4">
      <path d="M0 59Q8 32 0 0M4 33 19 13M4 43 -12 22" fill="none" />
      <path d="M-4 0a5 5 0 1 1 9 2 5 5 0 1 1-9-2M14 12a5 5 0 1 1 9 2 5 5 0 1 1-9-2M-17 22a5 5 0 1 1 9 2 5 5 0 1 1-9-2" />
    </g>
  )
}

// The petals inherit their colour from each individual use of the flower.
function Gerbera({ id }: { id: string }) {
  return (
    <g id={id}>
      {Array.from({ length: 14 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 360 / 14})`}>
          <path d="M0-6C-7-12-10-31-3-34Q0-35 2-34C10-35 7-14 0-6" fill="currentColor" stroke="#ae5a48" strokeOpacity=".3" strokeWidth=".9" />
          <path d="M0-9Q-5-18-2-32Q-1-17 1-13" fill="#fff" opacity=".52" />
          <path d="M0-7Q3-18 1-25Q7-14 0-7" fill="#ad4b31" opacity=".34" />
        </g>
      ))}
      <circle r="12" fill="#e59431" />
      <circle r="9" fill="#934323" stroke="#ffd46c" strokeWidth="4" strokeDasharray="1.8 2.2" />
      <circle r="6" fill="#663727" />
      <path d="M-4 0Q-3-4 1-4M3 1h.3M-1 3h.2" stroke="#de8940" strokeLinecap="round" fill="none" strokeWidth="2" />
    </g>
  )
}

function Bow() {
  return (
    <g transform="translate(100 162) rotate(-7)">
      <path fill="#95591f" d="M0 0Q-6 35-35 48L-31 34-43 33Q-19 25-8 0M2-3Q18 29 33 31L23 35 26 48Q7 36 2-3" />
      <path fill="#dfa547" d="M0 0Q-11 29-35 48L-31 34Q-16 26-5 0M2-3Q13 26 23 35L26 48Q6 32 2-3" />
      {[-1, 1].map(side => (
        <g key={side} transform={`scale(${side} 1)`}>
          <path d="M3-1Q40-35 40-10Q41 24 3 4Z" fill="#d69331" stroke="#ab6a22" />
          <path d="M5 1Q27-25 37-17Q25-17 5 1" fill="#ffde86" />
          <path d="M6 2Q34-9 37 4Q34 17 6 2" fill="#905422" />
          <path d="M7 2Q27 8 37 4Q35 18 7 2" fill="#f2c664" />
        </g>
      ))}
      <rect x="-7" y="-9" width="14" height="18" rx="5" fill="#edb64f" stroke="#a86b24" />
      <path d="M-3-6Q-5 0-2 5" stroke="#ffdf8d" strokeWidth="3" fill="none" />
    </g>
  )
}

export function Ramo(props: Props) {
  const id = useId()
  return (
    <IllustrationSvg viewBox="0 0 200 240" {...props}>
      <defs>
        <Gerbera id={id} />
        <linearGradient id={id + '-paper'}>
          <stop stopColor="#fffcf0" />
          <stop offset=".45" stopColor="#f5e8d5" />
          <stop offset=".8" stopColor="#d7bda5" />
          <stop offset="1" stopColor="#fffaf5" />
        </linearGradient>
      </defs>
      <g transform="rotate(7 100 120)">
        <path d="M84 163 9 67 63 26 105 53 148 24 190 71 116 165" fill="#d7b79e" />
        <path d="M93 160 15 56 57 23 103 59 158 22 185 71 112 162" fill="#fffaf3" stroke="#d5baa6" />
        <Leaves />
        <g transform="translate(140 46) rotate(26)"><Sprig /></g>
        <g transform="translate(49 57) rotate(-34)"><Sprig /></g>
        <use href={'#' + id} transform="translate(75 57) rotate(-10)" color="#ffe8a0" />
        <use href={'#' + id} transform="translate(128 67) scale(.9)" color="#ffa64f" />
        <use href={'#' + id} transform="translate(51 94) scale(.68)" color="#fffdf1" />
        <use href={'#' + id} transform="translate(145 101) scale(.62)" color="#fffdf1" />
        <use href={'#' + id} transform="translate(98 99) rotate(10) scale(1.16)" color={props.color} />
        <g fill={`url(#${id}-paper)`} stroke="#ccaa95" strokeLinejoin="round">
          <path d="M11 98Q55 106 112 157L86 166Q41 142 11 98Z" />
          <path d="M188 92Q130 102 87 157L112 170Q182 120 188 92Z" />
          <path d="M87 158 72 220Q90 235 125 221L112 158Z" />
        </g>
        <path d="m18 102 66 51-33-22ZM178 100l-68 56 43-29ZM97 170l-12 55 7 1Z" fill="#fff" opacity=".74" />
        <Bow />
      </g>
    </IllustrationSvg>
  )
}

function Tulip({ color }: { color: string }) {
  return (
    <g fill={color} stroke="#843849" strokeOpacity=".45" strokeWidth="1.4">
      <path d="M0 5Q-26-3 0-34Q26-3 0 5" />
      <path d="M0 6Q-25 4-16-29Q3-21 7 3Z" />
      <path d="M-7 5Q-4-16 17-27Q24 11-7 5Z" />
      <path d="M-15-22Q-18-3-8 1M0 0Q8-3 14-19" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="3" />
    </g>
  )
}

function PolarBear() {
  return (
    <g fill="#fffdf7" stroke="#ceb7b0" strokeWidth="2">
      {[59, 141].map(x => (
        <g key={x}>
          <circle cx={x} cy="40" r="20" />
          <circle cx={x} cy="40" r="12" fill="#ecadb6" />
        </g>
      ))}
      <rect x="47" y="32" width="106" height="94" rx="45" />
      <g fill="#39282c" stroke="none">
        <circle cx="76" cy="73" r="5" /><circle cx="124" cy="73" r="5" />
        <ellipse cx="65" cy="86" rx="10" ry="5" fill="#f7c8c8" />
        <ellipse cx="135" cy="86" rx="10" ry="5" fill="#f7c8c8" />
        <ellipse cx="100" cy="90" rx="22" ry="16" fill="#f2e4db" />
        <path d="M91 84C91 79 109 79 109 84Q100 100 91 84" />
        <path d="M100 90v4q-4 6-9 1m9-1q4 6 9 1" fill="none" stroke="#39282c" />
      </g>
    </g>
  )
}

export function Macetita({ bear = false, ...props }: Props & { bear?: boolean }) {
  return (
    <IllustrationSvg viewBox="0 0 200 240" {...props}>
      {bear ? <PolarBear /> : <Leaves />}
      <path d="M36 128Q100 149 164 128L151 203Q149 224 100 224T49 203Z" fill={bear ? '#ebddc2' : '#a57551'} stroke="#93694c" />
      <path d="M46 136Q53 219 69 214L62 139M117 138 114 223Q147 221 151 200L162 131Z" fill="#633718" opacity=".16" />
      {Array.from({ length: 11 }, (_, i) => (
        <path key={i} d={`M${50 + i * 10} 139l${10 - i * 2} ${79 - Math.abs(i - 5) * 2}`} stroke="#fff8dc" strokeWidth="3" opacity=".35" />
      ))}
      <path d="M35 127Q97 142 165 127" fill="none" stroke="#597c44" strokeWidth="16" strokeLinecap="round" />
      {(bear ? [36, 68, 100, 132, 164] : [54, 99, 145]).map((x, i) => (
        <g key={x} transform={bear
          ? `translate(${x} ${132 - Math.abs(i - 2) * 4}) rotate(${(i-2)*14})`
          : `translate(${x} ${i === 1 ? 63 : 96}) rotate(${(i-1)*20}) scale(1.36)`}>
          <Tulip color={props.color} />
        </g>
      ))}
      {bear && <Bow />}
    </IllustrationSvg>
  )
}

export function MacetitaAnimal(props: Props) {
  return <Macetita {...props} bear />
}

export function Arreglo(props: Props) {
  const id = useId()
  return (
    <IllustrationSvg viewBox="0 0 200 240" {...props}>
      <defs><Gerbera id={id} /></defs>
      <Leaves />
      <path d="M58 125C10 165 34 224 81 224H119C166 224 190 165 142 125Z" fill="#fffdf6" stroke="#d2bbb0" strokeWidth="2" />
      <path d="M39 151Q43 224 146 215Q56 249 35 187Z" fill="#e6d9cf" />
      <path d="M124 138Q164 174 131 209M104 138Q144 180 107 216M86 138Q123 180 86 216" fill="none" stroke="#ece1d5" strokeWidth="5" />
      <use href={'#'+id} transform="translate(83 53)" color={props.color} />
      <use href={'#'+id} transform="translate(134 70)" color="#fffdf6" />
      <use href={'#'+id} transform="translate(51 94) scale(.96)" color="#9eb241" />
      <use href={'#'+id} transform="translate(109 111) scale(1.33)" color={props.color} />
    </IllustrationSvg>
  )
}

export function Broche(props: Props) {
  const id = useId()
  return (
    <IllustrationSvg viewBox="0 0 200 240" {...props}>
      <defs><Gerbera id={id} /></defs>
      <path d="M14 42 69 19 129 19 186 42V206Q100 234 14 206Z" fill="#292639" />
      <path d="M71 19H133L150 160Z" fill="#eee6e0" />
      <path d="M74 18 29 70 68 77 44 97 151 209 143 143Z" fill="#454054" stroke="#66566a" />
      <g transform="translate(30 40) rotate(-12 65 80) scale(.62)">
        <Leaves />
        <use href={'#'+id} transform="translate(109 92) scale(1.25)" color={props.color} />
      </g>
      <circle cx="159" cy="186" r="7" fill="#d4b07b" />
    </IllustrationSvg>
  )
}
