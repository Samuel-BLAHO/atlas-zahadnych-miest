import petraImage from '../assets/images/locations/petra.webp'
import pripyatImage from '../assets/images/locations/pripyat.webp'
import socotraImage from '../assets/images/locations/socotra.webp'
import hashimaImage from '../assets/images/locations/hashima.webp'


export const locations = [
  {
    id: 1,
    slug: 'petra',
    name: 'Petra',
    country: 'Jordan',
    latitude: 30.3285,
    longitude: 35.4444,
    category: 'Historical',
    description: 'The ancient city carved into rose-red stone.',
    image: petraImage,
    subtitle: 'The lost city carved in stone',
    longDescription: 'Hidden among the sandstone mountains of southern Jordan, Petra was once an important centre of the Nabataean civilisation. Its remarkable buildings were carved directly into the surrounding rock.',
    facts: [
      'Located in southern Jordan.',
      'Once an important Nabataean trading centre.',
      'Famous for its architecture carved into sandstone.'
    ]
  },
  {
    id: 2,
    slug: 'pripyat',
    name: 'Pripyat',
    country: 'Ukraine',
    latitude: 51.4045,
    longitude: 30.0542,
    category: 'Abandoned',
    description: 'A forgotten city frozen in time.',
    image: pripyatImage,
    subtitle: 'A city frozen in time',
    longDescription: 'Pripyat was established in 1970 near the Chernobyl Nuclear Power Plant. Following the nuclear disaster in 1986, the city was evacuated and gradually became one of the most recognisable abandoned places in the world.',
    facts: [
      'Founded in 1970.',
      'Located near the Chernobyl Nuclear Power Plant.',
      'Evacuated following the 1986 nuclear disaster.'
    ]
  },
  {
    id: 3,
    slug: 'socotra',
    name: 'Socotra',
    country: 'Yemen',
    latitude: 12.4634,
    longitude: 53.8237,
    category: 'Nature',
    description: 'An extraordinary island with otherworldly landscapes.',
    image: socotraImage,
    subtitle: 'An island unlike any other',
    longDescription: 'Socotra is an isolated archipelago in the Arabian Sea, known for its unusual landscapes and remarkable biodiversity. Many of its plant species are found nowhere else on Earth.',
    facts: [
      'Located in the Arabian Sea.',
      'Part of Yemen.',
      'Famous for its endemic plant species and dragon blood trees.'
    ]
  },
  {
    id: 4,
    slug: 'hashima',
    name: 'Hashima Island',
    country: 'Japan',
    latitude: 32.6278,
    longitude: 129.7383,
    category: 'Abandoned',
    description: 'A deserted island shaped by its industrial past.',
    image: hashimaImage,
    subtitle: 'The forgotten island',
    longDescription: 'Hashima Island, also known as Gunkanjima, was once a densely populated coal mining community. After the mine closed in 1974, the island was abandoned and its concrete buildings were left behind.',
    facts: [
      'Located in Nagasaki Prefecture, Japan.',
      'Formerly an important coal mining settlement.',
      'Abandoned after the mine closed in 1974.'
    ]
  }
]

