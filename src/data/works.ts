export type WorkCategory =
  | 'Directing'
  | 'In Development'
  | 'Associate / AD'
  | 'Cinematography & Art'

export interface FilmWork {
  id: string
  indexNo: string
  group: 'directed' | 'collaborations'
  title: string
  year: string
  status: string
  role: string
  categories: WorkCategory[]
  format: string
  aspectRatio: string
  location: string
  logline: string
  synopsis: string
  directorNote: string
  treatmentExcerpt: string
  frameNote: string
  accolades: string[]
  collaborators: { label: string; value: string }[]
  still: string
  stillCaption: string
}

export const PROFILE = {
  name: 'Rohan Ranganathan',
  monogram: 'RR',
  imdbUrl: 'https://www.imdb.com/name/nm11957792/',
  imdbId: 'nm11957792',
  bases: 'Mumbai & New Delhi, India',
  disciplines: 'Director, Writer & Cinematographer',
  heroSummary:
    'Mumbai and New Delhi-based filmmaker working across documentary and fiction. Associate Director on the Academy Award-nominated All That Breathes (2022); directing I Dream of Villainy (Catapult Film Fund) and fiction feature debut Tyres Will Be Deflated.',
  bioParagraphs: [
    'Working between Mumbai and New Delhi, Rohan Ranganathan directs and shoots films grounded in everyday Indian urban life—stories where social friction, pride, and quiet endurance emerge inside ordinary rooms and neighbourhoods.',
    'Over the last decade, he has worked across landmark independent non-fiction, serving as Associate Director and First Assistant Director on Shaunak Sen’s Academy Award-nominated All That Breathes (2022) and Assistant Director on Cities of Sleep (2015), alongside work as Director of Photography on I Dream of Sea and creative producer on performance showcases with Pallavi Paul.',
    'His own directing slate moves between documentary and dark-humored fiction: I Dream of Villainy (supported by the Catapult Film Fund) follows a veteran Mumbai character actor pursuing one final iconic screen villain role, while his feature debut Tyres Will Be Deflated turns a South Delhi parking dispute into a taut tragicomedy.',
  ],
  representationNote:
    'Available for narrative and documentary directing, cinematography, and creative development.',
  email: 'rohanranganathan@protonmail.com',
  portrait: '/images/rohan-ranganathan.jpg',
}

export const SELECTED_WORKS: FilmWork[] = [
  {
    id: 'tyres-will-be-deflated',
    indexNo: '01',
    group: 'directed',
    title: 'Tyres Will Be Deflated',
    year: 'Upcoming',
    status: 'In Development',
    role: 'Writer & Director',
    categories: ['Directing', 'In Development'],
    format: 'Narrative Feature · Dark Comedy-Drama',
    aspectRatio: '2.39 : 1',
    location: 'Lajpat Nagar, New Delhi',
    logline:
      'A neighbourhood parking standoff spirals into an absurd referendum on middle-class territory and pride.',
    synopsis:
      'Rooted in the lived textures of Lajpat Nagar lanes, Tyres Will Be Deflated refracts everyday urban friction into razor-sharp dark comedy—examining how a few feet of contested asphalt can expose decades of unspoken domestic tension.',
    directorNote:
      'The humour comes entirely from earnestness: people defending minuscule borders with operatic conviction while afternoon tea cools on the veranda.',
    treatmentExcerpt:
      'By 5:15 PM the neem shade moves six inches past the gatepost. Nobody raises their voice yet—only a chalk line, a folded newspaper, and three parked sedans watching the veranda.',
    frameNote:
      'Late-afternoon sodium and golden-hour geometry along residential boundary walls.',
    accolades: [
      'NFDC WAVES Film Bazaar — Official Selection',
      'Backed by the All That Breathes producing team',
    ],
    collaborators: [
      { label: 'Writer / Director', value: 'Rohan Ranganathan' },
      { label: 'Genre', value: 'Dark Comedy / Drama' },
      { label: 'Stage', value: 'Financing & Script Development' },
    ],
    still: '/images/tyres-lajpat.jpg',
    stillCaption: 'Lajpat Nagar location atmosphere study.',
  },
  {
    id: 'i-dream-of-villainy',
    indexNo: '02',
    group: 'directed',
    title: 'I Dream of Villainy',
    year: 'In Production',
    status: 'Documentary Feature',
    role: 'Director',
    categories: ['Directing', 'In Development'],
    format: 'Feature Documentary',
    aspectRatio: '1.66 : 1',
    location: 'Mumbai, India',
    logline:
      'An aging veteran of the Mumbai film industry makes one final bid to play the unforgettable screen villain.',
    synopsis:
      'Set inside the quiet margins of Hindi cinema—audition rooms, vanity mirrors, and late-night rehearsals—I Dream of Villainy follows a working character actor negotiating age, family expectations, and the stubborn pull of the camera.',
    directorNote:
      'Screen villains carry swagger and myth; in real life, chasing that silhouette at seventy requires astonishing vulnerability.',
    treatmentExcerpt:
      'In front of forty-watt bulbs, he rehearses the laugh twice—once for the casting tape, once just to hear if the room still answers back.',
    frameNote:
      'Single-source tungsten vanity bulbs, warm shadow falloff, and intimate room tone.',
    accolades: [
      'Catapult Film Fund — Grantee',
      'International Documentary Development Support',
    ],
    collaborators: [
      { label: 'Director', value: 'Rohan Ranganathan' },
      { label: 'Grant Support', value: 'Catapult Film Fund' },
      { label: 'Stage', value: 'In Production' },
    ],
    still: '/images/villainy-mumbai.jpg',
    stillCaption: 'Mumbai studio dressing room tone study.',
  },
  {
    id: 'all-that-breathes',
    indexNo: '03',
    group: 'collaborations',
    title: 'All That Breathes',
    year: '2022',
    status: 'Released',
    role: 'Associate Director / 1st AD',
    categories: ['Associate / AD'],
    format: 'Feature Documentary · 97 min',
    aspectRatio: '1.85 : 1',
    location: 'New Delhi, India',
    logline:
      'Amid Delhi’s darkening skies and civic unrest, two brothers devote their lives to rescuing injured black kites from a cramped basement.',
    synopsis:
      'Directed by Shaunak Sen, All That Breathes observes brothers Mohammad Saud and Nadeem Shehzad as they tend to thousands of raptors falling from New Delhi’s toxic air—an intimate chronicle of interspecies care inside a restless metropolis.',
    directorNote:
      'Across years of shooting in Wazirabad, the priority on the ground was protecting unhurried observation—letting rain, feathers, soot, and quiet brotherly banter set the pace.',
    treatmentExcerpt:
      'Every afternoon, as smog settles over the Yamuna floodplains, the sky turns dark with circling kites—each injured bird brought down into a humid cellar workshop humming with lathes.',
    frameNote:
      'Dusk rooftops, tangled overhead utility lines, and birds drifting across Delhi haze.',
    accolades: [
      'Academy Award Nominee — Best Documentary Feature',
      'Cannes Film Festival — L’Œil d’or Winner',
      'Sundance — World Cinema Grand Jury Prize',
      'BAFTA & DGA Award Nominee',
    ],
    collaborators: [
      { label: 'Director', value: 'Shaunak Sen' },
      { label: 'Role', value: 'Associate Director / 1st AD' },
      { label: 'Premiere', value: 'Sundance Film Festival 2022' },
    ],
    still: '/images/hero-delhi-dusk.jpg',
    stillCaption: 'New Delhi dusk rooftop atmosphere.',
  },
  {
    id: 'i-dream-of-sea',
    indexNo: '04',
    group: 'collaborations',
    title: 'I Dream of Sea',
    year: 'Documentary',
    status: 'Visions du Réel Lab',
    role: 'Director of Photography',
    categories: ['Cinematography & Art'],
    format: 'Feature Documentary',
    aspectRatio: '1.85 : 1',
    location: 'Coastal India',
    logline:
      'An observational meditation on memory, tidal drift, and coastal communities living beside the sea.',
    synopsis:
      'Directed by Ishani Roy and photographed by Rohan Ranganathan, I Dream of Sea builds an unhurried visual grammar from salt mist, early tides, and quiet coastal endurance.',
    directorNote:
      'Shot largely with available dawn light—allowing fog, horizon lines, and ambient sea sound to dictate shot duration.',
    treatmentExcerpt:
      'Before sunrise, the horizon disappears completely into salt mist; only the hull of a moored boat marks where water ends and sky begins.',
    frameNote:
      'Low-contrast morning fog, horizon stillness, and available coastal exposure.',
    accolades: ['Visions du Réel — Lab Selection'],
    collaborators: [
      { label: 'Director', value: 'Ishani Roy' },
      { label: 'Cinematography', value: 'Rohan Ranganathan' },
      { label: 'Development', value: 'Visions du Réel Lab' },
    ],
    still: '/images/sea-horizon.jpg',
    stillCaption: 'Coastal dawn horizon study.',
  },
]

export interface ArchiveEntry {
  year: string
  title: string
  role: string
  categories: WorkCategory[]
  format: string
  notes: string
  workId?: string
}

export const COMPLETE_INDEX: ArchiveEntry[] = [
  {
    year: 'Upcoming',
    title: 'Tyres Will Be Deflated',
    role: 'Writer & Director',
    categories: ['Directing', 'In Development'],
    format: 'Narrative Feature',
    notes: 'NFDC WAVES Film Bazaar',
    workId: 'tyres-will-be-deflated',
  },
  {
    year: 'In Prod.',
    title: 'I Dream of Villainy',
    role: 'Director',
    categories: ['Directing', 'In Development'],
    format: 'Feature Documentary',
    notes: 'Catapult Film Fund Grantee',
    workId: 'i-dream-of-villainy',
  },
  {
    year: '2022',
    title: 'All That Breathes',
    role: 'Associate Director / 1st AD',
    categories: ['Associate / AD'],
    format: 'Feature Documentary',
    notes: 'Oscar Nominee · Cannes & Sundance',
    workId: 'all-that-breathes',
  },
  {
    year: 'Lab',
    title: 'I Dream of Sea',
    role: 'Director of Photography',
    categories: ['Cinematography & Art'],
    format: 'Documentary',
    notes: 'dir. Ishani Roy · Visions du Réel Lab',
    workId: 'i-dream-of-sea',
  },
  {
    year: 'Showcase',
    title: 'The Wind in Your Body Is Just Visiting…',
    role: 'Creative Producer',
    categories: ['Cinematography & Art'],
    format: 'Performance / Art Showcase',
    notes: 'Collaboration with artist Pallavi Paul',
  },
  {
    year: '2015',
    title: 'Cities of Sleep',
    role: 'Assistant Director',
    categories: ['Associate / AD'],
    format: 'Feature Documentary',
    notes: 'dir. Shaunak Sen · DOK Leipzig Premiere',
  },
  {
    year: 'Ongoing',
    title: 'Selected Commercial & Agency Commissions',
    role: 'Director',
    categories: ['Directing', 'Cinematography & Art'],
    format: 'Digital & Brand Films',
    notes: 'Documentary-led brand & digital films',
  },
]
