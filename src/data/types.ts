export type FloresEternasSubcategory =
  | 'todos'
  | 'flores-individuales'
  | 'macetitas'
  | 'arreglos'
  | 'animalitos'
  | 'broches'

export type IllustrationType =
  | 'rosa'
  | 'girasol'
  | 'tulipan'
  | 'margarita'
  | 'ramo'
  | 'broche'
  | 'macetita-animal'
  | 'macetita'
  | 'centro-mesa'
  | 'arreglo'
  | 'conejo'
  | 'elefante'
  | 'osito'
  | 'mariposa'
  | 'pollito'
  | 'amigurumi-flor'
  | 'bolso'
  | 'posavasos'
  | 'gorro'
  | 'acuarela'
  | 'lienzo'
  | 'retrato-botanico'
  | 'mini-cuadro'
  | 'collar'
  | 'pulsera'
  | 'aretes'
  | 'marcador'
  | 'flor'
  | 'lavanda'
  | 'lirio'
  | 'clavel'
  | 'gardenia'
  | 'cala'
  | 'gerbera'
  | 'dalia'
  | 'clivia'
  | 'hibisco'
  | 'cerezo'
  | 'lirio-del-valle'
  | 'peonia'
  | 'jacinto'
  | 'narciso'
  | 'diente-de-leon'
  | 'cempasuchil'
  | 'hortensia'
  | 'orquidea'

export interface Product {
  id: string
  name: string
  /** Sorts the product in place of its name, e.g. to keep sizes in order from small to large. */
  sortKey?: string
  description: string
  /** Short line shown under the name on the card, e.g. the options the buyer picks from. */
  note?: string
  subcategory?: FloresEternasSubcategory
  /** Drawn placeholder, shown while the product has no photo (or if the photo fails to load). */
  illustration: IllustrationType
  /** Product photo under /catalog, 4:5 like the gallery, cut by scripts/crop-catalog-images.mjs. */
  image?: string
  /** Price as shown, e.g. "₡3.000". Products without one read "Cotizar". */
  price?: string
  /** The price is a starting price. The card shows a small "Desde" above it. */
  priceFrom?: boolean
  available: boolean
  color: string
}
