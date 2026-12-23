import type { Product } from '../product.types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    sku: 'HF204',
    oemNumbers: ['15410-MFJ-D01', '5GH-13440-20', '16097-0008'],
    name: 'Hiflofiltro HF204 Olajszűrő',
    slug: 'hiflofiltro-hf204-olajszuro',
    description: 'Prémium minőségű, TÜV minősített olajszűrő japán utcai és sportmotorokhoz.',
    brand: 'Hiflofiltro',
    priceHuf: 3490,
    stockQuantity: 14,
    category: { id: 'c1', name: 'Olajszűrők', slug: 'olajszurok' },
    isActive: true,
  },
  {
    id: '2',
    sku: '07HO30SA',
    oemNumbers: ['06455-MEL-003', '45105-MBW-006'],
    name: 'Brembo SA Szinteres Első Fékbetét Pár',
    slug: 'brembo-sa-szinteres-elso-fekbetet',
    description:
      'Magas súrlódási együtthatójú szinteres utcai fékbetét kiváló hideg- és melegfékezési teljesítménnyel.',
    brand: 'Brembo',
    priceHuf: 14900,
    stockQuantity: 4,
    category: { id: 'c2', name: 'Fékbetétek', slug: 'fekbetetek' },
    isActive: true,
  },
  {
    id: '3',
    sku: 'CR9EIA-9',
    oemNumbers: ['98059-59916', '94701-00411'],
    name: 'NGK Laser Iridium Gyújtógyertya (CR9EIA-9)',
    slug: 'ngk-laser-iridium-cr9eia-9',
    description:
      'Hosszú élettartamú irídium elektródás gyújtógyertya a tökéletes égésért és könnyű hidegindításért.',
    brand: 'NGK',
    priceHuf: 5890,
    stockQuantity: 22,
    category: { id: 'c3', name: 'Gyújtógyertyák', slug: 'gyujtogyertyak' },
    isActive: true,
  },
  {
    id: '4',
    sku: 'DID525VX3-114',
    oemNumbers: ['40540-KRN-A31'],
    name: 'DID 525 VX3 X-Ring Arany Láncszett',
    slug: 'did-525-vx3-x-ring-lancszett',
    description: 'Erősített X-gyűrűs meghajtólánc lánckerekekkel 1000 ccm-ig.',
    brand: 'DID',
    priceHuf: 46500,
    stockQuantity: 0, // Teszteléshez: elfogyott állapot
    category: { id: 'c4', name: 'Láncszettek', slug: 'lancszettek' },
    isActive: true,
  },
];
