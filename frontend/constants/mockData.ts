export interface Fish {
  id: string;
  name: string;
  slug: string;
  scientificName: string;
  description: string;
  habitat: string;
  waterType: 'Freshwater' | 'Saltwater' | 'Brackish';
  activityTime: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Expert';
  size: string;
  weight: string;
  image: string;
  icon: string;
  tags: string[];
}

export interface Bait {
  id: string;
  name: string;
  slug: string;
  type: 'Live' | 'Artificial' | 'Groundbait';
  description: string;
  usageMethod: string;
  image: string;
  icon: string;
}

export interface SpotFishRelation {
  fishId: string;
  fishName: string;
  fishSlug: string;
  percentage: number;
  avgWeight: string;
  maxWeight: string;
}

export interface SpotBaitRelation {
  baitId: string;
  baitName: string;
  baitSlug: string;
  effectivenessScore: number;
  notes: string;
}

export interface Spot {
  id: string;
  name: string;
  slug: string;
  description: string;
  address: string;
  latitude: number;
  longitude: number;
  entryFee: number;
  operatingHours: string;
  contact: string;
  whatsapp: string;
  instagram?: string;
  website?: string;
  image: string;
  fishes: SpotFishRelation[];
  baits: SpotBaitRelation[];
  rating: number;
  reviewsCount: number;
}

export interface Event {
  id: string;
  title: string;
  slug: string;
  description: string;
  poster: string;
  registrationFee: number;
  prizeInfo: string;
  startDate: string;
  endDate: string;
  organizer: string;
  status: 'Upcoming' | 'Ongoing' | 'Completed';
  spotId: string;
  spotName: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  content: string;
  image: string;
  tags: string[];
  date: string;
  author: string;
}

export interface Discussion {
  id: string;
  title: string;
  slug: string;
  content: string;
  author: string;
  likes: number;
  repliesCount: number;
  createdAt: string;
  replies: Array<{
    id: string;
    author: string;
    content: string;
    createdAt: string;
  }>;
}

export interface Submission {
  id: string;
  entityType: 'fish' | 'bait' | 'spot' | 'shop' | 'event';
  submittedBy: string;
  status: 'draft' | 'pending' | 'approved' | 'rejected';
  createdAt: string;
  data: any;
  notes?: string;
}

// MOCK DATA GENERATION

export const mockFishes: Fish[] = [
  {
    id: 'f1',
    name: 'Nila Merah (Red Tilapia)',
    slug: 'nila-merah',
    scientificName: 'Oreochromis niloticus',
    description: 'Nila Merah is one of the most popular freshwater game fish in Malang. Highly active and adaptable, they thrive in warm waters and respond well to various bait types.',
    habitat: 'Lakes, Reservoirs, Slow Rivers, Fishing Ponds',
    waterType: 'Freshwater',
    activityTime: 'Morning and Evening',
    difficulty: 'Easy',
    size: '20 - 45 cm',
    weight: '0.5 - 2.5 kg',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800',
    icon: 'fish',
    tags: ['air-tawar', 'nila', 'casting', 'pelampung']
  },
  {
    id: 'f2',
    name: 'Bandeng (Milkfish)',
    slug: 'bandeng',
    scientificName: 'Chanos chanos',
    description: 'Bandeng is a fighter fish known for its incredible speed and jumping ability. They are highly sought after by local anglers in brackish water ponds around the coast.',
    habitat: 'Estuaries, Brackish Ponds, Coastal Waters',
    waterType: 'Brackish',
    activityTime: 'Daytime',
    difficulty: 'Hard',
    size: '30 - 80 cm',
    weight: '1.0 - 5.0 kg',
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=800',
    icon: 'fish',
    tags: ['air-payau', 'bandeng', 'galatama', 'sensitif']
  },
  {
    id: 'f3',
    name: 'Toman (Giant Snakehead)',
    slug: 'toman',
    scientificName: 'Channa micropeltes',
    description: 'The apex predator of freshwater bodies. Toman is famous for its aggressive strikes and immense raw power. Hooking a giant Toman is the dream of many casting enthusiasts.',
    habitat: 'Swamps, Deep Reservoirs, Overgrown Lake Margins',
    waterType: 'Freshwater',
    activityTime: 'Early Morning & Late Afternoon',
    difficulty: 'Expert',
    size: '50 - 120 cm',
    weight: '3.0 - 15.0 kg',
    image: 'https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&q=80&w=800',
    icon: 'fish',
    tags: ['air-tawar', 'predator', 'casting', 'lure']
  },
  {
    id: 'f4',
    name: 'Kakap Putih (Barramundi)',
    slug: 'kakap-putih',
    scientificName: 'Lates calcarifer',
    description: 'Barramundi is a legendary coastal sportfish. Anglers love the heavy runs and acrobatic headshakes when they try to shake off the hook in estuaries and coastal ponds.',
    habitat: 'Estuaries, Mangrove Creeks, Brackish Ponds',
    waterType: 'Saltwater',
    activityTime: 'Nighttime & Tidal Changes',
    difficulty: 'Hard',
    size: '40 - 100 cm',
    weight: '2.0 - 12.0 kg',
    image: 'https://images.unsplash.com/photo-1529693662653-9d480530a697?auto=format&fit=crop&q=80&w=800',
    icon: 'fish',
    tags: ['air-asin', 'predator', 'casting', 'livebait']
  }
];

export const mockBaits: Bait[] = [
  {
    id: 'b1',
    name: 'Lumut Sawah (Field Moss)',
    slug: 'lumut-sawah',
    type: 'Live',
    description: 'Fresh green moss found in rice fields. It is the absolute favorite bait for Tilapia (Nila) and other herbivorous freshwater species.',
    usageMethod: 'Wrap a small amount around a fine-wire hook, keep moist and fresh for maximum attraction.',
    image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=800',
    icon: 'leaf'
  },
  {
    id: 'b2',
    name: 'Cacing Tanah (Earthworm)',
    slug: 'cacing-tanah',
    type: 'Live',
    description: 'The classic universal bait. Highly effective for almost all freshwater fish due to its movement and scent profile.',
    usageMethod: 'Thread onto the hook, leaving the tail wiggling to attract fish in murky or deep waters.',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=800',
    icon: 'bug'
  },
  {
    id: 'b3',
    name: 'Minnow Lure (Artificial)',
    slug: 'minnow-lure',
    type: 'Artificial',
    description: 'Hard plastic minnow imitation with lip for diving action. Excellent for predatory fish like Toman and Barramundi.',
    usageMethod: 'Cast and retrieve with jerks to simulate a wounded baitfish.',
    image: 'https://images.unsplash.com/photo-1605647540924-852290f6b0d5?auto=format&fit=crop&q=80&w=800',
    icon: 'anchor'
  }
];

export const mockSpots: Spot[] = [
  {
    id: 's1',
    name: 'Pemancingan Pak Mul (Karangploso)',
    slug: 'pemancingan-pak-mul-karangploso',
    description: 'A premium fishing pond complex in Karangploso, Malang. Features dedicated pools for Tilapia and Milkfish. Perfect for weekend family fishing trips with beautiful mountain view.',
    address: 'Jl. Raya Karangploso No. 45, Karangploso, Kabupaten Malang',
    latitude: -7.8923,
    longitude: 112.6062,
    entryFee: 15000,
    operatingHours: '08:00 - 17:00 (Daily)',
    contact: '+628123456789',
    whatsapp: '628123456789',
    instagram: 'pemancingan_pakmul',
    website: 'www.pakmulfishing.com',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800',
    rating: 4.8,
    reviewsCount: 124,
    fishes: [
      { fishId: 'f1', fishName: 'Nila Merah (Red Tilapia)', fishSlug: 'nila-merah', percentage: 75, avgWeight: '0.8kg', maxWeight: '2.2kg' },
      { fishId: 'f2', fishName: 'Bandeng (Milkfish)', fishSlug: 'bandeng', percentage: 25, avgWeight: '1.2kg', maxWeight: '3.5kg' }
    ],
    baits: [
      { baitId: 'b1', baitName: 'Lumut Sawah (Field Moss)', baitSlug: 'lumut-sawah', effectivenessScore: 95, notes: 'Particularly lethal for Nila in the morning pool.' },
      { baitId: 'b2', baitName: 'Cacing Tanah (Earthworm)', baitSlug: 'cacing-tanah', effectivenessScore: 80, notes: 'Works well near the pond inlets.' }
    ]
  },
  {
    id: 's2',
    name: 'Bendungan Karangkates (Sutami)',
    slug: 'bendungan-karangkates-sutami',
    description: 'The ultimate wild freshwater fishing spot in Southern Malang. A massive reservoir hosting giants like Toman and Tilapia. Requires proper gear and local knowledge.',
    address: 'Sumberpucung, Kabupaten Malang, Jawa Timur',
    latitude: -8.1584,
    longitude: 112.4503,
    entryFee: 5000,
    operatingHours: '24 Hours',
    contact: '+628567890123',
    whatsapp: '628567890123',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800',
    rating: 4.6,
    reviewsCount: 310,
    fishes: [
      { fishId: 'f1', fishName: 'Nila Merah (Red Tilapia)', fishSlug: 'nila-merah', percentage: 60, avgWeight: '0.5kg', maxWeight: '1.8kg' },
      { fishId: 'f3', fishName: 'Toman (Giant Snakehead)', fishSlug: 'toman', percentage: 40, avgWeight: '4.2kg', maxWeight: '12.0kg' }
    ],
    baits: [
      { baitId: 'b3', baitName: 'Minnow Lure (Artificial)', baitSlug: 'minnow-lure', effectivenessScore: 90, notes: 'Cast near submerged trees for aggressive Toman strikes.' },
      { baitId: 'b2', baitName: 'Cacing Tanah (Earthworm)', baitSlug: 'cacing-tanah', effectivenessScore: 75, notes: 'Good for deep bottom fishing.' }
    ]
  }
];

export const mockEvents: Event[] = [
  {
    id: 'e1',
    title: 'Malang Galatama Nila Championship 2026',
    slug: 'malang-galatama-nila-championship-2026',
    description: 'The biggest Tilapia competition in East Java. Compete for the heaviest overall catch. Prizes include new motorcycles, premium carbon rods, and cash prizes.',
    poster: 'https://images.unsplash.com/photo-1531058020387-3be344559be6?auto=format&fit=crop&q=80&w=800',
    registrationFee: 150000,
    prizeInfo: 'Total Prize Rp 50.000.000 + Trophy',
    startDate: '2026-07-12T08:00:00Z',
    endDate: '2026-07-12T16:00:00Z',
    organizer: 'Malang Angler Association',
    status: 'Upcoming',
    spotId: 's1',
    spotName: 'Pemancingan Pak Mul (Karangploso)'
  },
  {
    id: 'e2',
    title: 'Sutami Predator Hunting - Toman Casting Trophy',
    slug: 'sutami-predator-hunting-toman-casting-trophy',
    description: 'A wild casting competition targeting the fierce Giant Snakehead (Toman) of Karangkates reservoir. Kayak and boat categories available.',
    poster: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800',
    registrationFee: 200000,
    prizeInfo: 'Total Prize Rp 30.000.000 + Custom Cast Rods',
    startDate: '2026-08-05T06:00:00Z',
    endDate: '2026-08-06T14:00:00Z',
    organizer: 'Malang Lure Caster Community',
    status: 'Upcoming',
    spotId: 's2',
    spotName: 'Bendungan Karangkates (Sutami)'
  }
];

export const mockArticles: Article[] = [
  {
    id: 'a1',
    title: '5 Best Wild Fishing Spots in Malang You Must Visit',
    slug: '5-best-wild-fishing-spots-in-malang',
    content: 'Malang offers some of the finest wild fishing grounds in East Java. From the scenic Karangkates reservoir to secluded estuaries on the southern coast. Learn the exact coordinates and seasonal times to target monster fish...',
    image: 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?auto=format&fit=crop&q=80&w=800',
    tags: ['wild-fishing', 'malang-spots', 'guides'],
    date: 'Jun 15, 2026',
    author: 'Sam Angler'
  },
  {
    id: 'a2',
    title: 'Ultimate Guide: How to Select and Hook Field Moss for Red Tilapia',
    slug: 'ultimate-guide-hooking-field-moss-red-tilapia',
    content: 'Using field moss (lumut sawah) requires technique. In this guide, we break down the difference between fine and coarse moss, how to use salt or vanilla attractants, and how to coil it onto the hook perfectly...',
    image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=800',
    tags: ['bait-guide', 'nila', 'techniques'],
    date: 'Jun 10, 2026',
    author: 'Pakde Mancing'
  }
];

export const mockDiscussions: Discussion[] = [
  {
    id: 'd1',
    title: 'Is Karangkates Water Level rising? Good time for Toman?',
    slug: 'karangkates-water-level-toman-fishing',
    content: 'Hi fellow casters, heard that the rain has been heavy around Southern Malang. Is the water level in Sutami/Karangkates rising? Usually, the Toman is highly active near the newly flooded grass. Any updates?',
    author: 'CasterMalang99',
    likes: 24,
    repliesCount: 3,
    createdAt: '2 hours ago',
    replies: [
      { id: 'r1', author: 'TomanHunter', content: 'Yes, it rose about 1 meter last week. Toman is nesting near the banks. Good time to use topwater frog lures!', createdAt: '1 hour ago' },
      { id: 'r2', author: 'SutamiLover', content: 'Be careful of the strong wind in the afternoon. Use a boat if you go deep.', createdAt: '30 mins ago' }
    ]
  },
  {
    id: 'd3',
    title: 'Recommended gear ratio for Barramundi casting?',
    slug: 'recommended-gear-ratio-barramundi-casting',
    content: 'Planning to target Kakap Putih in southern Malang estuaries. Should I use a high speed reel (8.1) or lower (6.3) for slow retrieval of soft baits?',
    author: 'KakapPro',
    likes: 15,
    repliesCount: 1,
    createdAt: '1 day ago',
    replies: [
      { id: 'r3', author: 'EstuaryMan', content: '6.3 is better for slow, realistic swimming action of soft plastics. High ratio is only for retrieving quickly in snags.', createdAt: '18 hours ago' }
    ]
  }
];

export const mockSubmissions: Submission[] = [
  {
    id: 'sub1',
    entityType: 'spot',
    submittedBy: 'MancingMania_88',
    status: 'pending',
    createdAt: '2026-06-18T10:30:00Z',
    data: {
      name: 'Pemancingan Golden Fish Pujon',
      address: 'Pujon, Malang Regency',
      entryFee: 25000,
      latitude: -7.8392,
      longitude: 112.4831,
      description: 'High altitude trout and tilapia pond with cold mountain water.',
      operatingHours: '07:00 - 18:00',
      whatsapp: '628999888777'
    },
    notes: 'Please review coordinates. Located right behind Pujon Market.'
  },
  {
    id: 'sub2',
    entityType: 'fish',
    submittedBy: 'BiologiLaut',
    status: 'pending',
    createdAt: '2026-06-17T14:15:00Z',
    data: {
      name: 'Wader Pari',
      scientificName: 'Rasbora lateristriata',
      waterType: 'Freshwater',
      difficulty: 'Easy',
      habitat: 'Clear fast flowing streams, rivers',
      description: 'Small native fish found in Malang creeks, highly popular for microfishing.',
      size: '5 - 12 cm',
      weight: '5 - 30 g'
    },
    notes: 'Important native species representing Malang river ecosystem.'
  }
];
