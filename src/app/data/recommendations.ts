export interface Recommendation {
  id: string;
  name: string;
  type: 'restaurant' | 'hotel' | 'attraction' | 'cafe' | 'shop' | 'experience';
  description: string;
  rating: number;
  tags: string[];
  location: string; // Google Maps search query or address
  /** Optional thumbnail for list cards */
  image?: string;
}

export interface City {
  id: string;
  name: string;
  /** Hero image URL for landing page cards */
  heroImage?: string;
  recommendations: Recommendation[];
}

export interface Country {
  id: string;
  name: string;
  flag: string;
  cities: City[];
}

// Load custom recommendations from localStorage
const loadCustomRecommendations = (): any[] => {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem('custom_recommendations');
  return stored ? JSON.parse(stored) : [];
};

// Merge custom recommendations with default data
const mergeRecommendations = (countries: Country[]): Country[] => {
  const customRecs = loadCustomRecommendations();
  if (customRecs.length === 0) return countries;

  // Create a deep copy of countries
  const merged = JSON.parse(JSON.stringify(countries));

  // Add custom recommendations to their respective cities
  customRecs.forEach((customRec: any) => {
    const country = merged.find((c: Country) => c.id === customRec.countryId);
    if (country) {
      const city = country.cities.find((c: City) => c.id === customRec.cityId);
      if (city) {
        city.recommendations.push({
          id: customRec.id,
          name: customRec.name,
          type: customRec.type,
          description: customRec.description,
          rating: customRec.rating,
          tags: customRec.tags,
          location: customRec.location,
        });
      }
    }
  });

  return merged;
};

/** Unsplash hero images per city id (unique across dataset) */
const CITY_HERO_IMAGES: Record<string, string> = {
  tokyo:
    'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1600&q=85&auto=format&fit=crop',
  kyoto:
    'https://images.unsplash.com/photo-1493976040374-85c648eccc8d?w=1600&q=85&auto=format&fit=crop',
  taipei:
    'https://images.unsplash.com/photo-1470004914212-05527e49350b?w=1600&q=85&auto=format&fit=crop',
  jiufen:
    'https://images.unsplash.com/photo-1598935898639-9b592432228a?w=1600&q=85&auto=format&fit=crop',
  'sun-moon-lake':
    'https://images.unsplash.com/photo-1590254553792-747a7f06a4fc?w=1600&q=85&auto=format&fit=crop',
  taichung:
    'https://images.unsplash.com/photo-1583417319070-d0fbc08b0cb9?w=1600&q=85&auto=format&fit=crop',
  hualien:
    'https://images.unsplash.com/photo-1596323640719-263c5b0e8a1c?w=1600&q=85&auto=format&fit=crop',
  rome:
    'https://images.unsplash.com/photo-1552832230-c0197dd771b6?w=1600&q=85&auto=format&fit=crop',
  florence:
    'https://images.unsplash.com/photo-1541370976299-4d24ebbc9077?w=1600&q=85&auto=format&fit=crop',
  paris:
    'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1600&q=85&auto=format&fit=crop',
  lyon:
    'https://images.unsplash.com/photo-1565008576549-57e63584ad5e?w=1600&q=85&auto=format&fit=crop',
};

const DEFAULT_CITY_HERO =
  'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600&q=85&auto=format&fit=crop';

function applyCityHeroImages(countries: Country[]): Country[] {
  return countries.map((country) => ({
    ...country,
    cities: country.cities.map((city) => ({
      ...city,
      heroImage: city.heroImage ?? CITY_HERO_IMAGES[city.id] ?? DEFAULT_CITY_HERO,
    })),
  }));
}

export type TabCategory = 'restaurants' | 'hotels' | 'sights';

export const TAB_LABELS: Record<TabCategory, string> = {
  restaurants: 'Restaurants',
  hotels: 'Hotels',
  sights: 'Sights',
};

export function recommendationMatchesTab(rec: Recommendation, tab: TabCategory): boolean {
  switch (tab) {
    case 'restaurants':
      return rec.type === 'restaurant' || rec.type === 'cafe';
    case 'hotels':
      return rec.type === 'hotel';
    case 'sights':
      return (
        rec.type === 'attraction' ||
        rec.type === 'shop' ||
        rec.type === 'experience'
      );
    default:
      return false;
  }
}

export function flattenCitiesWithCountry(
  countryList: Country[],
): { country: Country; city: City }[] {
  return countryList.flatMap((country) =>
    country.cities.map((city) => ({ country, city })),
  );
}

/** Short location line for cards (first segment of address) */
export function shortLocationLine(location: string): string {
  const parts = location.split(',').map((s) => s.trim());
  if (parts.length >= 2) return `${parts[0]} · ${parts[1]}`;
  return parts[0] ?? location;
}

const baseCountries: Country[] = [
  {
    id: 'japan',
    name: 'Japan',
    flag: '',
    cities: [
      {
        id: 'tokyo',
        name: 'Tokyo',
        recommendations: [
          {
            id: 'tsukiji',
            name: 'Tsukiji Outer Market',
            type: 'attraction',
            description: 'Famous fish market with incredible street food and fresh seafood. Get there early for the best experience.',
            rating: 4.8,
            tags: ['food', 'market', 'morning'],
            location: 'Tsukiji Outer Market, Tokyo, Japan'
          },
          {
            id: 'teamlab',
            name: 'teamLab Borderless',
            type: 'experience',
            description: 'Immersive digital art museum with stunning interactive installations. A must-visit for art and tech lovers.',
            rating: 4.9,
            tags: ['art', 'technology', 'instagram-worthy'],
            location: 'teamLab Borderless, Azabudai Hills, Tokyo'
          },
          {
            id: 'ichiran',
            name: 'Ichiran Ramen',
            type: 'restaurant',
            description: 'Private booth ramen experience with customizable tonkotsu ramen. Perfect for solo dining.',
            rating: 4.6,
            tags: ['ramen', 'casual', 'late-night'],
            location: 'Ichiran Ramen Shibuya, Tokyo, Japan'
          }
        ]
      },
      {
        id: 'kyoto',
        name: 'Kyoto',
        recommendations: [
          {
            id: 'fushimi',
            name: 'Fushimi Inari Shrine',
            type: 'attraction',
            description: 'Thousands of vermillion torii gates create a tunnel up the mountain. Best visited early morning or late afternoon.',
            rating: 4.9,
            tags: ['shrine', 'hiking', 'photography'],
            location: 'Fushimi Inari Taisha, Kyoto, Japan'
          },
          {
            id: 'arashiyama',
            name: 'Arashiyama Bamboo Grove',
            type: 'attraction',
            description: 'Serene bamboo forest path that feels otherworldly. Visit early to avoid crowds.',
            rating: 4.7,
            tags: ['nature', 'photography', 'peaceful'],
            location: 'Arashiyama Bamboo Grove, Kyoto, Japan'
          },
          {
            id: 'kikunoi',
            name: 'Kikunoi Honten',
            type: 'restaurant',
            description: 'Three Michelin-star kaiseki restaurant showcasing the art of Kyoto cuisine. Reserve months in advance.',
            rating: 5.0,
            tags: ['fine-dining', 'kaiseki', 'michelin'],
            location: 'Kikunoi Honten, Kyoto, Japan'
          }
        ]
      }
    ]
  },
  {
    id: 'taiwan',
    name: 'Taiwan',
    flag: '🇹🇼',
    cities: [
      {
        id: 'taipei',
        name: 'Taipei',
        recommendations: [
          {
            id: 'zhongshan-area',
            name: 'Zhongshan District',
            type: 'experience',
            description: 'Explore around Chifeng Street for local vibes, great cafes, and authentic Taiwanese culture.',
            rating: 4.7,
            tags: ['neighborhood', 'local', 'culture'],
            location: 'Chifeng Street, Zhongshan District, Taipei, Taiwan'
          },
          {
            id: 'yongkang-street',
            name: 'Yongkang Street',
            type: 'experience',
            description: 'Famous food street with numerous restaurants and the original Din Tai Fung. Perfect for food hopping.',
            rating: 4.8,
            tags: ['food', 'shopping', 'busy'],
            location: 'Yongkang Street, Taipei, Taiwan'
          },
          {
            id: 'dihua-street',
            name: 'Dihua Street',
            type: 'experience',
            description: 'Historic street with traditional shops, herbal medicine stores, and dried goods. Beautiful old architecture.',
            rating: 4.6,
            tags: ['history', 'shopping', 'traditional'],
            location: 'Dihua Street, Taipei, Taiwan'
          },
          {
            id: 'taiwan-beef-noodles',
            name: 'Taiwan Beef Noodles · Chicken Soup',
            type: 'restaurant',
            description: 'Authentic beef noodle soup and chicken soup. A must-try for traditional Taiwanese comfort food.',
            rating: 4.7,
            tags: ['beef-noodles', 'local', 'comfort-food'],
            location: 'Taiwan Beef Noodles Chicken Soup, Taipei, Taiwan'
          },
          {
            id: 'fuhong-beef-noodles',
            name: 'Fuhong Beef Noodles',
            type: 'restaurant',
            description: 'Famous beef noodle spot beloved by locals. Rich broth and tender beef.',
            rating: 4.8,
            tags: ['beef-noodles', 'popular', 'authentic'],
            location: 'Fuhong Beef Noodles, Taipei, Taiwan'
          },
          {
            id: 'weekend-chicken',
            name: 'Weekend Chicken',
            type: 'restaurant',
            description: 'Specialty chicken restaurant with unique preparations and flavors.',
            rating: 4.6,
            tags: ['chicken', 'casual', 'local'],
            location: 'Weekend Chicken, Taipei, Taiwan'
          },
          {
            id: 'bar-mood-taipei',
            name: 'Bar Mood Taipei',
            type: 'experience',
            description: 'Stylish cocktail bar with creative drinks and great atmosphere for evening drinks.',
            rating: 4.7,
            tags: ['cocktails', 'nightlife', 'trendy'],
            location: 'Bar Mood Taipei, Taiwan'
          },
          {
            id: 'to-infinity-and-beyond',
            name: 'To Infinity and Beyond',
            type: 'experience',
            description: 'Unique bar experience with creative cocktails and fun ambiance.',
            rating: 4.6,
            tags: ['bar', 'cocktails', 'fun'],
            location: 'To Infinity and Beyond, Taipei, Taiwan'
          },
          {
            id: 'raohe-night-market',
            name: 'Raohe Night Market',
            type: 'experience',
            description: 'If you only go to one night market, make it Raohe. Covered street with amazing street food and less crowded than Shilin.',
            rating: 4.9,
            tags: ['night-market', 'street-food', 'must-visit'],
            location: 'Raohe Night Market, Taipei, Taiwan'
          },
          {
            id: 'linjiang-night-market',
            name: 'Linjiang Night Market',
            type: 'experience',
            description: 'Smaller, more local night market with great food stalls and fewer tourists.',
            rating: 4.5,
            tags: ['night-market', 'local', 'food'],
            location: 'Linjiang Night Market, Taipei, Taiwan'
          },
          {
            id: 'ningxia-night-market',
            name: 'Ningxia Night Market',
            type: 'experience',
            description: 'Traditional night market focused on food. More compact and easier to navigate.',
            rating: 4.6,
            tags: ['night-market', 'traditional', 'food'],
            location: 'Ningxia Night Market, Taipei, Taiwan'
          },
          {
            id: 'chiang-kai-shek',
            name: 'Chiang Kai-shek Memorial',
            type: 'attraction',
            description: 'Iconic landmark with impressive architecture and changing of the guard ceremony. Beautiful grounds to explore.',
            rating: 4.8,
            tags: ['history', 'monument', 'photography'],
            location: 'Chiang Kai-shek Memorial Hall, Taipei, Taiwan'
          },
          {
            id: 'national-palace-museum',
            name: 'National Palace Museum',
            type: 'attraction',
            description: 'World-class museum with extensive Chinese imperial art collection. Plan to spend several hours here.',
            rating: 4.9,
            tags: ['museum', 'art', 'history'],
            location: 'National Palace Museum, Taipei, Taiwan'
          },
          {
            id: 'taipei-fine-arts',
            name: 'Taipei Fine Arts Museum',
            type: 'attraction',
            description: 'Contemporary art museum with rotating exhibitions and modern installations.',
            rating: 4.7,
            tags: ['art', 'contemporary', 'museum'],
            location: 'Taipei Fine Arts Museum, Taipei, Taiwan'
          },
          {
            id: 'elephant-mountain',
            name: 'Elephant Mountain Hike',
            type: 'attraction',
            description: 'Not really a hike, more like walking up continuous stairs, but the Taipei 101 view at the top is worth it. Go for sunset.',
            rating: 4.8,
            tags: ['views', 'photography', 'sunset'],
            location: 'Elephant Mountain, Taipei, Taiwan'
          },
          {
            id: 'lao-jiang-house',
            name: 'Lao Jiang\'s House',
            type: 'restaurant',
            description: 'Traditional Taiwanese breakfast spot. Get there early for fresh you tiao and soy milk.',
            rating: 4.7,
            tags: ['breakfast', 'traditional', 'local'],
            location: 'Lao Jiang\'s House, Taipei, Taiwan'
          },
          {
            id: 'fuhang-soy-milk',
            name: 'Fuhang Soy Milk',
            type: 'restaurant',
            description: 'Legendary breakfast spot. The wait is long but the fresh you tiao and warm soy milk is worth it.',
            rating: 4.8,
            tags: ['breakfast', 'famous', 'queue'],
            location: 'Fuhang Soy Milk, Taipei, Taiwan'
          },
          {
            id: 'oolong-tea-project',
            name: 'Oolong Tea Project',
            type: 'cafe',
            description: 'Get the Dark Roasted Oolong milk tea. Best milk tea I had in Taipei - rich and not too sweet.',
            rating: 4.9,
            tags: ['milk-tea', 'must-try', 'taiwanese'],
            location: 'Oolong Tea Project, Taipei, Taiwan'
          },
          {
            id: 'sunny-hills',
            name: 'Sunny Hills Minsheng Store',
            type: 'shop',
            description: 'They sit you down with complimentary pineapple cake and tea. Perfect place to buy food souvenirs.',
            rating: 4.8,
            tags: ['souvenirs', 'pineapple-cake', 'free-tasting'],
            location: 'Sunny Hills Minsheng Store, Taipei, Taiwan'
          },
          {
            id: 'jia-vin-bakery',
            name: 'Jia Vin Bakery',
            type: 'shop',
            description: 'Famous for their nougat biscuits - perfect gifts to bring home. Get there early as they sell out.',
            rating: 4.7,
            tags: ['souvenirs', 'bakery', 'popular'],
            location: 'Jia Vin Bakery, Taipei, Taiwan'
          },
          {
            id: 'gyukatsu-motomura',
            name: 'Gyukatsu Motomura',
            type: 'restaurant',
            description: 'Viral Japanese beef katsu chain with a Taipei location. Crispy outside, rare inside beef cutlet.',
            rating: 4.6,
            tags: ['japanese', 'katsu', 'popular'],
            location: 'Gyukatsu Motomura, Taipei, Taiwan'
          },
          {
            id: 'tsujihan',
            name: 'Tsujihan',
            type: 'restaurant',
            description: 'Famous Japanese kaisen-don (seafood rice bowl) chain. Fresh sashimi over rice with customizable toppings.',
            rating: 4.7,
            tags: ['japanese', 'seafood', 'rice-bowl'],
            location: 'Tsujihan, Taipei, Taiwan'
          },
          {
            id: 'im-donut',
            name: 'I\'m Donut',
            type: 'cafe',
            description: 'Trendy Japanese donut shop that went viral. Fluffy and unique flavors.',
            rating: 4.5,
            tags: ['dessert', 'japanese', 'instagram'],
            location: 'I\'m Donut, Taipei, Taiwan'
          },
          {
            id: 'iyoshi-cola',
            name: 'Iyoshi Cola',
            type: 'cafe',
            description: 'Viral Japanese specialty cola drinks with unique flavors. Fun to try.',
            rating: 4.4,
            tags: ['drinks', 'japanese', 'trendy'],
            location: 'Iyoshi Cola, Taipei, Taiwan'
          }
        ]
      },
      {
        id: 'jiufen',
        name: 'Jiufen',
        recommendations: [
          {
            id: 'jiufen-half-day',
            name: 'Jiufen Old Street',
            type: 'experience',
            description: 'There isn\'t actually much to Jiufen so a half day trip is perfect since it\'s your first time. You can take the bus directly from Ximending/Beitou.',
            rating: 4.6,
            tags: ['half-day', 'scenic', 'old-street'],
            location: 'Jiufen Old Street, New Taipei City, Taiwan'
          },
          {
            id: 'artist-teahouse',
            name: 'Artist Teahouse (水心月茶房)',
            type: 'cafe',
            description: 'Nice alternative to AMEI Tea House. Has the mountain view instead of lanterns and isn\'t packed with tourists.',
            rating: 4.8,
            tags: ['tea', 'views', 'peaceful'],
            location: 'Artist Teahouse, Jiufen, Taiwan'
          }
        ]
      },
      {
        id: 'sun-moon-lake',
        name: 'Sun Moon Lake',
        recommendations: [
          {
            id: 'sun-moon-lake-overnight',
            name: 'Sun Moon Lake Stay',
            type: 'experience',
            description: 'Recommend staying overnight so you can see sunset/sunrise and explore at your own pace. The lake is magical during golden hour.',
            rating: 4.9,
            tags: ['scenic', 'overnight', 'sunrise'],
            location: 'Sun Moon Lake, Nantou County, Taiwan'
          },
          {
            id: 'ebike-lake-circuit',
            name: 'E-Bike Lake Circuit',
            type: 'experience',
            description: 'Rent an e-bike for the whole day and bike around the entire lake. Some parts are on the actual road but most are on bike paths. Check weather beforehand to make sure it\'s sunny so you can actually see the lake whilst you bike.',
            rating: 4.8,
            tags: ['biking', 'scenic', 'active'],
            location: 'Sun Moon Lake Bike Path, Nantou County, Taiwan'
          }
        ]
      },
      {
        id: 'taichung',
        name: 'Taichung',
        recommendations: [
          {
            id: 'minimal-gelato',
            name: 'Minimal Gelato',
            type: 'cafe',
            description: 'Popular gelato spot - we waited just under an hour but the unique flavors were worth it.',
            rating: 4.7,
            tags: ['dessert', 'gelato', 'popular'],
            location: 'Minimal Gelato, Taichung, Taiwan'
          },
          {
            id: 'taichung-stop',
            name: 'Taichung Overnight',
            type: 'experience',
            description: 'Good stopover between Sun Moon Lake and Alishan if you have time, but not necessary if you\'re on a tight schedule.',
            rating: 4.5,
            tags: ['stopover', 'optional', 'convenient'],
            location: 'Taichung, Taiwan'
          }
        ]
      },
      {
        id: 'hualien',
        name: 'Hualien',
        recommendations: [
          {
            id: 'taroko-gorge',
            name: 'Taroko Gorge National Park',
            type: 'attraction',
            description: 'Stunning marble gorge with hiking trails. Worth checking if it\'s been fully restored since the earthquake - some trails were closed last year.',
            rating: 4.8,
            tags: ['nature', 'hiking', 'scenic'],
            location: 'Taroko Gorge National Park, Hualien, Taiwan'
          }
        ]
      }
    ]
  },
  {
    id: 'italy',
    name: 'Italy',
    flag: '🇮🇹',
    cities: [
      {
        id: 'rome',
        name: 'Rome',
        recommendations: [
          {
            id: 'colosseum',
            name: 'Colosseum',
            type: 'attraction',
            description: 'Ancient amphitheater and iconic symbol of Rome. Book skip-the-line tickets for underground tour.',
            rating: 4.8,
            tags: ['history', 'ancient', 'monument'],
            location: 'Colosseum, Rome, Italy'
          },
          {
            id: 'trastevere',
            name: 'Trastevere Neighborhood',
            type: 'experience',
            description: 'Charming medieval district with cobblestone streets, authentic trattorias, and vibrant nightlife.',
            rating: 4.7,
            tags: ['neighborhood', 'food', 'nightlife'],
            location: 'Trastevere, Rome, Italy'
          },
          {
            id: 'roscioli',
            name: 'Roscioli',
            type: 'restaurant',
            description: 'Legendary bakery and restaurant with exceptional carbonara and extensive wine selection.',
            rating: 4.9,
            tags: ['pasta', 'wine', 'authentic'],
            location: 'Roscioli, Via dei Giubbonari, Rome, Italy'
          }
        ]
      },
      {
        id: 'florence',
        name: 'Florence',
        recommendations: [
          {
            id: 'uffizi',
            name: 'Uffizi Gallery',
            type: 'attraction',
            description: 'World-renowned art museum housing works by Botticelli, Leonardo da Vinci, and Michelangelo.',
            rating: 4.9,
            tags: ['art', 'museum', 'renaissance'],
            location: 'Uffizi Gallery, Florence, Italy'
          },
          {
            id: 'mercato',
            name: 'Mercato Centrale',
            type: 'attraction',
            description: 'Two-story food market with fresh produce downstairs and restaurants upstairs.',
            rating: 4.5,
            tags: ['food', 'market', 'casual'],
            location: 'Mercato Centrale, Florence, Italy'
          },
          {
            id: 'enoteca',
            name: 'Enoteca Pinchiorri',
            type: 'restaurant',
            description: 'Three Michelin-star restaurant with innovative Tuscan cuisine and extraordinary wine cellar.',
            rating: 5.0,
            tags: ['fine-dining', 'michelin', 'wine'],
            location: 'Enoteca Pinchiorri, Florence, Italy'
          }
        ]
      }
    ]
  },
  {
    id: 'france',
    name: 'France',
    flag: '',
    cities: [
      {
        id: 'paris',
        name: 'Paris',
        recommendations: [
          {
            id: 'louvre',
            name: 'Musée du Louvre',
            type: 'attraction',
            description: 'The world\'s largest art museum. Book timed entry tickets online to avoid hours-long queues.',
            rating: 4.8,
            tags: ['art', 'museum', 'iconic'],
            location: 'Louvre Museum, Paris, France'
          },
          {
            id: 'marais',
            name: 'Le Marais',
            type: 'experience',
            description: 'Historic district with trendy boutiques, galleries, and the best falafel at L\'As du Fallafel.',
            rating: 4.7,
            tags: ['neighborhood', 'shopping', 'food'],
            location: 'Le Marais, Paris, France'
          },
          {
            id: 'septime',
            name: 'Septime',
            type: 'restaurant',
            description: 'Modern French cuisine with seasonal menus and natural wines. Book well in advance.',
            rating: 4.9,
            tags: ['modern-french', 'seasonal', 'wine'],
            location: 'Septime, Rue de Charonne, Paris, France'
          }
        ]
      },
      {
        id: 'lyon',
        name: 'Lyon',
        recommendations: [
          {
            id: 'bouchon',
            name: 'Traditional Bouchons',
            type: 'restaurant',
            description: 'Authentic Lyonnaise restaurants serving regional specialties like quenelles and andouillette.',
            rating: 4.6,
            tags: ['traditional', 'authentic', 'local'],
            location: 'Bouchon Lyon, France'
          },
          {
            id: 'vieux-lyon',
            name: 'Vieux Lyon',
            type: 'attraction',
            description: 'Medieval old town with Renaissance architecture and secret traboules (hidden passageways).',
            rating: 4.7,
            tags: ['history', 'architecture', 'unesco'],
            location: 'Vieux Lyon, Lyon, France'
          },
          {
            id: 'paul-bocuse',
            name: 'L\'Auberge du Pont de Collonges',
            type: 'restaurant',
            description: 'Paul Bocuse\'s legendary three Michelin-star restaurant, a temple of French gastronomy.',
            rating: 5.0,
            tags: ['fine-dining', 'michelin', 'legendary'],
            location: 'L\'Auberge du Pont de Collonges, Collonges-au-Mont-d\'Or, France'
          }
        ]
      }
    ]
  }
];

export const countries = applyCityHeroImages(mergeRecommendations(baseCountries));

// Function to refresh countries data (call this after adding new recommendations)
export const refreshCountries = (): Country[] => {
  return applyCityHeroImages(mergeRecommendations(baseCountries));
};