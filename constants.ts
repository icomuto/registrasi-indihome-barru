import { InternetPlan } from './types';

export const AVAILABLE_PLANS: InternetPlan[] = [
  {
    id: 'jitu-20',
    name: 'Paket Jitu 1P',
    speed: '20 Mbps',
    price: 180000,
    description: 'Paket hemat untuk aktivitas ringan.',
    features: [
      'Unlimited Internet', 
      'Termasuk IndiHome TV App', 
      'Ideal untuk 1-3 Perangkat',
      'Biaya Pasang Rp 166.500'
    ],
    bestFor: 'Penggunaan Dasar'
  },
  {
    id: 'jitu-50',
    name: 'Paket Streaming 1P',
    speed: '50 Mbps',
    price: 240000,
    description: 'Kecepatan stabil dengan bonus streaming.',
    features: [
      'Unlimited Internet', 
      'Termasuk: Catchplay+, IndiHome TV, Prime Video', 
      'Ideal untuk 3-5 Perangkat',
      'Biaya Pasang Rp 166.500'
    ],
    bestFor: 'Keluarga Kecil'
  },
  {
    id: 'jitu-75',
    name: 'Paket High Speed 1P',
    speed: '75 Mbps',
    price: 270000,
    description: 'Lebih ngebut untuk banyak perangkat.',
    features: [
      'Unlimited Internet', 
      'Termasuk: Catchplay+, IndiHome TV, Prime Video', 
      'Ideal untuk 5-7 Perangkat',
      'Biaya Pasang Rp 166.500'
    ],
    bestFor: 'Streaming 4K & Gaming'
  },
  {
    id: 'jitu-150',
    name: 'Paket Ultra 1P',
    speed: '150 Mbps',
    price: 375000,
    description: 'Performa tinggi untuk heavy user.',
    features: [
      'Unlimited Internet', 
      'Termasuk: Catchplay+, IndiHome TV, Prime Video', 
      'Ideal untuk 7-10 Perangkat',
      'Biaya Pasang Rp 166.500'
    ],
    bestFor: 'Smart Home & WFH'
  },
  {
    id: 'jitu-200',
    name: 'Paket Ultimate 1P',
    speed: '200 Mbps',
    price: 515000,
    description: 'Kecepatan maksimal dengan hiburan lengkap.',
    features: [
      'Unlimited Internet', 
      'Termasuk: Netflix, Catchplay+, IndiHome TV, Prime Video', 
      'Prioritas Layanan',
      'Biaya Pasang Rp 166.500'
    ],
    bestFor: 'Power User & Content Creator'
  }
];

export const formatRupiah = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(amount);
};