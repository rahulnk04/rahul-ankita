import type { FamilyDirectory } from './types';

export const GROOM_FAMILY: FamilyDirectory = {
  side: 'groom',
  title: "Groom's Family — Rahul (Lucky)",
  coreFamily: [
    {
      id: 'gf-father',
      name: 'Sri Rabi Narayan',
      relationship: 'Father',
      photoUrl: '/images/families/groom/father-rabi-narayan.jpg',
    },
    {
      id: 'gf-mother',
      name: 'Srimati Rashmi Rekha',
      relationship: 'Mother',
      photoUrl: '/images/families/groom/mother-rashmi-rekha.jpg',
    },
    {
      id: 'gf-uncle',
      name: 'Sri Biraja Prasad',
      relationship: 'Uncle',
      photoUrl: '/images/families/groom/uncle-biraja-prasad.jpg',
    },
    {
      id: 'gf-aunt',
      name: 'Srimati Sulagna',
      relationship: 'Aunt',
      photoUrl: '/images/families/groom/aunt-sulagna.jpg',
    },
    {
      id: 'gf-bro-1',
      name: 'Sri Rohan',
      relationship: 'Brother',
      photoUrl: '/images/families/groom/brother-rohan.jpg',
    },
    {
      id: 'gf-bro-2',
      name: 'Sri Rohit',
      relationship: 'Brother',
      photoUrl: '/images/families/groom/brother-rohit.jpg',
    },
  ],
  pets: [
    {
      id: 'gf-pet-1',
      name: 'Jackleen',
      relationship: 'Mother',
      photoUrl: '/images/families/groom/pet-jackleen.jpg',
    },
    {
      id: 'gf-pet-2',
      name: 'Cuty',
      relationship: 'Daughter of Jackleen',
      notes: 'Sister of Sweety and Beauty',
      photoUrl: '/images/families/groom/pet-cuty.jpg',
    },
    {
      id: 'gf-pet-3',
      name: 'Sweety',
      relationship: 'Daughter of Jackleen',
      notes: 'Sister of Cuty and Beauty',
      photoUrl: '/images/families/groom/pet-sweety.jpg',
    },
    {
      id: 'gf-pet-4',
      name: 'Beauty',
      relationship: 'Daughter of Jackleen',
      notes: 'Sister of Cuty and Sweety',
      photoUrl: '/images/families/groom/pet-beauty.jpg',
    },
  ],
  paternalExtended: [
    {
      id: 'gf-pat-1',
      name: 'Sri Babaji Charan',
      relationship: "Father's elder brother",
    },
    { id: 'gf-pat-2', name: 'Srimati Manjulata', relationship: 'Wife' },
  ],
  grandparents: [
    {
      id: 'gf-gp-1',
      name: 'Late Sri Bharat Chandra',
      relationship: 'Maternal Grandfather',
      status: 'late',
    },
    {
      id: 'gf-gp-2',
      name: 'Late Srimati Parbati',
      relationship: 'Maternal Grandmother',
      status: 'late',
    },
    {
      id: 'gf-gp-3',
      name: 'Late Sri Sankar',
      relationship: 'Paternal Grandfather',
      status: 'late',
    },
    {
      id: 'gf-gp-4',
      name: 'Late Srimati Priyambada',
      relationship: 'Paternal Grandmother',
      status: 'late',
    },
  ],
  maternalExtended: [
    {
      id: 'gf-mat-1',
      name: 'Sri Prafula Kumar',
      relationship: "Mother's extended parental family",
    },
    {
      id: 'gf-mat-2',
      name: 'Srimati Basanti',
      relationship: "Mother's extended parental family",
    },
  ],
  directCousinsWithSpouses: [
    { id: 'gf-cc-1', cousin: 'Sri Manoj', spouse: 'Srimati Anisha' },
    { id: 'gf-cc-2', cousin: 'Srimati Monoroma', spouse: 'Sri Chitta Ranjan' },
    { id: 'gf-cc-3', cousin: 'Sri Manas', spouse: 'Srimati Sasmita' },
    { id: 'gf-cc-4', cousin: 'Sri Biswaranjan', spouse: 'Srimati Mama' },
    { id: 'gf-cc-5', cousin: 'Sri Dharmaranjan', spouse: 'Srimati Sabita' },
  ],
  otherCousins: [
    'Srimati Sephalika',
    'Srimati Kuni',
    'Srimati Akhaji',
    'Srimati Meera',
    'Srimati Adyasa',
    'Srimati Mamana',
    'Sri Arab',
  ],
  otherExtendedFamily: [
    'Sri Krushna Charan',
    'Sri Govardhan',
    'Sri Jajati Keshari',
    'Srimati Anita',
    'Sri Bijay',
  ],
  pendingItems: [
    'Additional groom-side relatives — Pending',
    'Additional cousin details — Pending',
    'Other family connections — Pending',
    'Individual & family photographs (subject to consent) — Pending',
  ],
};

export const BRIDE_FAMILY: FamilyDirectory = {
  side: 'bride',
  title: "Bride's Family — Ankita (Pooja)",
  coreFamily: [
    {
      id: 'bf-father',
      name: 'Sri Gautham',
      relationship: 'Father',
      photoUrl: '/images/families/bride/father-gautham.jpg',
    },
    {
      id: 'bf-mother',
      name: 'Srimati Anupama',
      relationship: 'Mother',
      photoUrl: '/images/families/bride/mother-anupama.jpg',
    },
    {
      id: 'bf-brother',
      name: 'Sri Ankit',
      relationship: 'Brother',
      photoUrl: '/images/families/bride/brother-ankit.jpg',
    },
  ],
  grandparents: [
    {
      id: 'bf-gp-1',
      name: 'Sri Govardhan',
      relationship: 'Paternal Grandfather',
      status: 'living',
    },
    {
      id: 'bf-gp-2',
      name: 'Late Srimati Laxmi',
      relationship: 'Paternal Grandmother',
      status: 'late',
    },
    {
      id: 'bf-gp-3',
      name: 'Late Sri Anadi',
      relationship: 'Maternal Grandfather',
      status: 'late',
    },
    {
      id: 'bf-gp-4',
      name: 'Srimati Parbati',
      relationship: 'Maternal Grandmother',
      status: 'living',
      photoUrl: '/images/families/bride/grandparent-parbati.jpg',
    },
  ],
  unclesAndAunts: [
    {
      id: 'bf-ua-1',
      name: 'Sri Susant Kumar',
      relationship: 'Uncle',
      photoUrl: '/images/families/bride/uncle-susant-kumar.jpg',
    },
    {
      id: 'bf-ua-2',
      name: 'Srimati Shika',
      relationship: 'Aunt',
      photoUrl: '/images/families/bride/aunt-shika.jpg',
    },
    {
      id: 'bf-ua-3',
      name: 'Sri Amar Kumar',
      relationship: 'Uncle',
      photoUrl: '/images/families/bride/uncle-amar-kumar.jpg',
    },
    {
      id: 'bf-ua-4',
      name: 'Sri Biswanath',
      relationship: 'Uncle',
      photoUrl: '/images/families/bride/uncle-biswanath.jpg',
    },
    {
      id: 'bf-ua-5',
      name: 'Srimati Sorojini',
      relationship: 'Aunt',
      photoUrl: '/images/families/bride/aunt-sorojini.jpg',
    },
  ],
  otherCousins: [
    'Sri Anshuman',
    'Sri Ayushman',
    'Sri Krishna',
    'Srimati Itishree',
    'Srimati Charchika',
    'Sri Bijay',
  ],
  pendingItems: [
    'Additional paternal relatives — Pending',
    'Additional maternal relatives — Pending',
    'Additional uncles and aunts — Pending',
    'Additional cousins and their spouses — Pending',
    'Other extended family members — Pending',
    'Individual & family photographs (subject to consent) — Pending',
  ],
};
