export type ShippingMethod = 'STORE_PICKUP' | 'MPL' | 'GLS' | 'FOXPOST';
export type PaymentMethod = 'COD' | 'STORE_PICKUP' | 'CARD_ONLINE';

export interface ShippingOption {
  id: ShippingMethod;
  label: string;
  description: string;
  costHuf: number;
  requiresAddress: boolean;
  requiresPointId?: boolean;
}

export const SHIPPING_OPTIONS: ShippingOption[] = [
  {
    id: 'STORE_PICKUP',
    label: 'Személyes bolti átvétel',
    description: 'Üzletünkben nyitvatartási időben azonnal átvehető',
    costHuf: 0,
    requiresAddress: false,
  },
  {
    id: 'MPL',
    label: 'MPL (Magyar Posta) házhozszállítás',
    description: 'Kézbesítés 2–4 munkanapon belül',
    costHuf: 1990,
    requiresAddress: true,
  },
  {
    id: 'GLS',
    label: 'GLS Futárszolgálat',
    description: 'Gyors házhozszállítás 1–2 munkanapon belül',
    costHuf: 2190,
    requiresAddress: true,
  },
  {
    id: 'FOXPOST',
    label: 'Foxpost csomagautomata',
    description: 'Átvétel 0–24 órában az ország bármely automatájában',
    costHuf: 1390,
    requiresAddress: false,
    requiresPointId: true,
  },
];
