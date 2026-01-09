import artwork1 from '@/assets/artwork-1.jpg';
import artwork2 from '@/assets/artwork-2.jpg';
import artwork3 from '@/assets/artwork-3.jpg';
import artwork4 from '@/assets/artwork-4.jpg';
import artwork5 from '@/assets/artwork-5.jpg';
import artwork6 from '@/assets/artwork-6.jpg';

export interface Artwork {
  id: string;
  title: string;
  artist: string;
  description: string;
  image: string;
  basePrice: number;
  currentPrice: number;
  edition: string;
  available: number;
  total: number;
  category: 'original' | 'print' | 'fabric' | 'paper';
  badges: string[];
  demandLevel: 'low' | 'medium' | 'high';
}

export const artworks: Artwork[] = [
  {
    id: '1',
    title: 'Azure Harmony',
    artist: 'Elena Vasquez',
    description: 'A profound exploration of contrast and balance, where deep ocean blues meet warm earth tones in a dance of opposing forces.',
    image: artwork1,
    basePrice: 2400,
    currentPrice: 2400,
    edition: 'Original',
    available: 1,
    total: 1,
    category: 'original',
    badges: ['🛡 Trust-Protected Price'],
    demandLevel: 'medium',
  },
  {
    id: '2',
    title: 'Garden of Whispers',
    artist: 'Marie Chen',
    description: 'Delicate peonies captured in a moment of perfect bloom, their soft petals telling stories of fleeting beauty.',
    image: artwork2,
    basePrice: 1800,
    currentPrice: 1800,
    edition: 'Limited Edition',
    available: 8,
    total: 25,
    category: 'print',
    badges: ['Limited Edition', '🛡 Trust-Protected Price'],
    demandLevel: 'high',
  },
  {
    id: '3',
    title: 'Geometric Dawn',
    artist: 'Marcus Okonkwo',
    description: 'Minimalist forms emerge from a muted palette, creating a meditative space where geometry meets organic flow.',
    image: artwork3,
    basePrice: 950,
    currentPrice: 950,
    edition: 'Open Edition',
    available: 50,
    total: 100,
    category: 'paper',
    badges: ['🛡 Trust-Protected Price'],
    demandLevel: 'low',
  },
  {
    id: '4',
    title: 'Tempest Rising',
    artist: 'Sebastian Moore',
    description: 'The raw power of nature captured in sweeping brushstrokes, where light breaks through the chaos of the storm.',
    image: artwork4,
    basePrice: 3200,
    currentPrice: 3200,
    edition: 'Original',
    available: 1,
    total: 1,
    category: 'original',
    badges: ['🛡 Trust-Protected Price'],
    demandLevel: 'medium',
  },
  {
    id: '5',
    title: 'Golden Hour',
    artist: 'Sofia Andersson',
    description: 'A contemporary portrait bathed in warm light, capturing the quiet strength in a moment of contemplation.',
    image: artwork5,
    basePrice: 2100,
    currentPrice: 2100,
    edition: 'Limited Edition',
    available: 3,
    total: 10,
    category: 'print',
    badges: ['Limited Edition', '🛡 Trust-Protected Price'],
    demandLevel: 'high',
  },
  {
    id: '6',
    title: 'Mountain Solitude',
    artist: 'Hiroshi Tanaka',
    description: 'Misty peaks rise from tranquil waters, inviting the viewer into a world of peaceful contemplation.',
    image: artwork6,
    basePrice: 1500,
    currentPrice: 1500,
    edition: 'Open Edition',
    available: 30,
    total: 50,
    category: 'fabric',
    badges: ['🛡 Trust-Protected Price'],
    demandLevel: 'low',
  },
];

export const collections = [
  {
    id: 'original',
    title: 'Original Paintings',
    description: 'One-of-a-kind masterpieces, each carrying the soul of its creator.',
    count: artworks.filter(a => a.category === 'original').length,
  },
  {
    id: 'print',
    title: 'Limited Edition Prints',
    description: 'Museum-quality reproductions, numbered and signed.',
    count: artworks.filter(a => a.category === 'print').length,
  },
  {
    id: 'fabric',
    title: 'Art on Fabric',
    description: 'Wearable art that moves with you through the world.',
    count: artworks.filter(a => a.category === 'fabric').length,
  },
  {
    id: 'paper',
    title: 'Art on Paper',
    description: 'Intimate pieces for thoughtful spaces.',
    count: artworks.filter(a => a.category === 'paper').length,
  },
];
