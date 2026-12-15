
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
    category: 'Historical',
    description: 'The ancient city carved into rose-red stone.',
    image: petraImage
  },
  {
    id: 2,
    slug: 'pripyat',
    name: 'Pripyat',
    country: 'Ukraine',
    category: 'Abandoned',
    description: 'A forgotten city frozen in time.',
    image: pripyatImage
  },
  {
    id: 3,
    slug: 'socotra',
    name: 'Socotra',
    country: 'Yemen',
    category: 'Nature',
    description: 'An extraordinary island with otherworldly landscapes.',
    image: socotraImage
  },
  {
    id: 4,
    slug: 'hashima',
    name: 'Hashima Island',
    country: 'Japan',
    category: 'Abandoned',
    description: 'A deserted island shaped by its industrial past.',
    image: hashimaImage
  }
]
