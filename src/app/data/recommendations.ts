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
  /**
   * Google Place Photo reference (from Places API). Usually filled via
   * `npm run fetch-place-photos` and `placePhotoRefs.json` instead of inline.
   */
  placePhotoRef?: string;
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

/** Default when a city has no custom hero */
const CITY_HERO_PLACEHOLDER = "/city-hero-placeholder.svg";

/** Local assets in `public/city-heroes/` */
const CITY_HERO_OVERRIDES: Record<string, string> = {
  "hong-kong": "/city-heroes/hong-kong.png",
  seoul: "/city-heroes/seoul.png",
  kyoto: "/city-heroes/kyoto.png",
  taichung: "/city-heroes/taichung.png",
  "new-york": "/city-heroes/new-york.png",
};

function applyCityHeroImages(countries: Country[]): Country[] {
  return countries.map((country) => ({
    ...country,
    cities: country.cities.map((city) => ({
      ...city,
      heroImage:
        city.heroImage ?? CITY_HERO_OVERRIDES[city.id] ?? CITY_HERO_PLACEHOLDER,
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
    flag: '🇯🇵',
    cities: [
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
      },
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
            name: 'Zhongshan — Chifeng Street area',
            type: 'experience',
            description: 'Areas to explore: Zhongshan, around Chifeng Street. Local vibes, cafes, and wandering.',
            rating: 4.7,
            tags: ['neighborhood', 'local', 'areas'],
            location: 'Chifeng Street, Zhongshan District, Taipei, Taiwan'
          },
          {
            id: 'yongkang-street',
            name: 'Yongkang Street',
            type: 'experience',
            description: 'Areas to explore: Yongkang Street — food, shops, and the original Din Tai Fung nearby.',
            rating: 4.8,
            tags: ['food', 'shopping', 'areas'],
            location: 'Yongkang Street, Taipei, Taiwan'
          },
          {
            id: 'dihua-street',
            name: 'Dihua Street',
            type: 'experience',
            description: 'Areas to explore: Dihua — historic street, traditional shops, herbs, and dried goods.',
            rating: 4.6,
            tags: ['history', 'shopping', 'areas'],
            location: 'Dihua Street, Taipei, Taiwan'
          },
          {
            id: 'taiwan-beef-noodles',
            name: 'Taiwan Beef Noodles · Chicken Soup',
            type: 'restaurant',
            description: 'Restaurants: beef noodles and chicken soup — very Taipei comfort food.',
            rating: 4.7,
            tags: ['beef-noodles', 'local', 'comfort-food'],
            location: 'Taiwan Beef Noodles Chicken Soup, Taipei, Taiwan'
          },
          {
            id: 'fuhong-beef-noodles',
            name: 'Fuhong Beef Noodles',
            type: 'restaurant',
            description: 'Restaurants: local favourite for rich broth and beef.',
            rating: 4.8,
            tags: ['beef-noodles', 'popular', 'authentic'],
            location: 'Fuhong Beef Noodles, Taipei, Taiwan'
          },
          {
            id: 'weekend-chicken',
            name: 'Weekend Chicken',
            type: 'restaurant',
            description: 'Restaurants: chicken spot worth slotting in if you like a focused meal.',
            rating: 4.6,
            tags: ['chicken', 'casual', 'local'],
            location: 'Weekend Chicken, Taipei, Taiwan'
          },
          {
            id: 'bar-mood-taipei',
            name: 'Bar Mood Taipei',
            type: 'experience',
            description: 'Restaurants / bars: solid cocktails, good for an evening in Taipei.',
            rating: 4.7,
            tags: ['cocktails', 'nightlife', 'trendy'],
            location: 'Bar Mood Taipei, Taiwan'
          },
          {
            id: 'to-infinity-and-beyond',
            name: 'To Infinity and Beyond',
            type: 'experience',
            description: 'Restaurants / bars: fun drinks and easy night-out energy.',
            rating: 4.6,
            tags: ['bar', 'cocktails', 'fun'],
            location: 'To Infinity and Beyond, Taipei, Taiwan'
          },
          {
            id: 'raohe-night-market',
            name: 'Raohe Night Market',
            type: 'experience',
            description: 'Night markets: if you had to go to one, I\'d go Raohe. Amazing street food (covered strip; less Shilin-crowd vibes).',
            rating: 4.9,
            tags: ['night-market', 'street-food', 'must-visit'],
            location: 'Raohe Night Market, Taipei, Taiwan'
          },
          {
            id: 'linjiang-night-market',
            name: 'Linjiang Night Market',
            type: 'experience',
            description: 'Night markets: smaller, more local, fewer tourists, still great food.',
            rating: 4.5,
            tags: ['night-market', 'local', 'food'],
            location: 'Linjiang Night Market, Taipei, Taiwan'
          },
          {
            id: 'ningxia-night-market',
            name: 'Ningxia Night Market',
            type: 'experience',
            description: 'Night markets: compact, food-first, easy to do in an evening.',
            rating: 4.6,
            tags: ['night-market', 'traditional', 'food'],
            location: 'Ningxia Night Market, Taipei, Taiwan'
          },
          {
            id: 'chiang-kai-shek',
            name: 'Chiang Kai-shek Memorial',
            type: 'attraction',
            description: 'Activities: big landmark, good architecture, and the changing of the guard if you line it up. Grounds are nice to walk.',
            rating: 4.8,
            tags: ['history', 'monument', 'photography'],
            location: 'Chiang Kai-shek Memorial Hall, Taipei, Taiwan'
          },
          {
            id: 'national-palace-museum',
            name: 'National Palace Museum',
            type: 'attraction',
            description: 'Activities: imperial art collection — worth a half day or more.',
            rating: 4.9,
            tags: ['museum', 'art', 'history'],
            location: 'National Palace Museum, Taipei, Taiwan'
          },
          {
            id: 'taipei-fine-arts',
            name: 'Taipei Fine Arts Museum',
            type: 'attraction',
            description: 'Activities: contemporary art, rotating shows.',
            rating: 4.7,
            tags: ['art', 'contemporary', 'museum'],
            location: 'Taipei Fine Arts Museum, Taipei, Taiwan'
          },
          {
            id: 'elephant-mountain',
            name: 'Elephant Mountain',
            type: 'attraction',
            description: 'Not really a hike — more like walking up continuous stairs — but the 101 view is worth it. Sunset is the move.',
            rating: 4.8,
            tags: ['views', 'photography', 'sunset'],
            location: 'Elephant Mountain, Taipei, Taiwan'
          },
          {
            id: 'lao-jiang-house',
            name: 'Lao Jiang\'s House',
            type: 'restaurant',
            description: 'Breakfast: traditional spot for you tiao, soy milk, the usual. Get there early.',
            rating: 4.7,
            tags: ['breakfast', 'traditional', 'local'],
            location: 'Lao Jiang\'s House, Taipei, Taiwan'
          },
          {
            id: 'fuhang-soy-milk',
            name: 'Fuhang Soy Milk',
            type: 'restaurant',
            description: 'Breakfast: legendary you tiao and warm soy milk — the wait is long, though.',
            rating: 4.8,
            tags: ['breakfast', 'famous', 'queue'],
            location: 'Fuhang Soy Milk, Taipei, Taiwan'
          },
          {
            id: 'oolong-tea-project',
            name: 'Oolong Tea Project — dark roasted oolong',
            type: 'cafe',
            description: 'Milk tea: get the dark roasted oolong. This is the only milk tea I had in Taipei, but it was good — rich, not too sweet.',
            rating: 4.9,
            tags: ['milk-tea', 'must-try', 'taiwanese'],
            location: 'Oolong Tea Project, Taipei, Taiwan'
          },
          {
            id: 'sunny-hills',
            name: 'Sunny Hills Minsheng Store',
            type: 'shop',
            description: 'Food souvenirs: they sit you down with a free pineapple cake (and tea). Perfect stop before you fly out.',
            rating: 4.8,
            tags: ['souvenirs', 'pineapple-cake', 'free-tasting'],
            location: 'Sunny Hills Minsheng Store, Taipei, Taiwan'
          },
          {
            id: 'jia-vin-bakery',
            name: 'Jia Vin Bakery',
            type: 'shop',
            description: 'Nougat biscuits to bring home — get there early; they sell out.',
            rating: 4.7,
            tags: ['souvenirs', 'bakery', 'popular'],
            location: 'Jia Vin Bakery, Taipei, Taiwan'
          },
          {
            id: 'gyukatsu-motomura',
            name: 'Gyukatsu Motomura',
            type: 'restaurant',
            description: 'Lots of viral Japanese brands have a Taipei outpost — Gyukatsu Motomura (beef katsu, crispy outside, rare inside).',
            rating: 4.6,
            tags: ['japanese', 'katsu', 'viral'],
            location: 'Gyukatsu Motomura, Taipei, Taiwan'
          },
          {
            id: 'tsujihan',
            name: 'Tsujihan',
            type: 'restaurant',
            description: 'Same vibe: viral J-food. Kaisen-don and seafood rice bowls; fresh and customizable.',
            rating: 4.7,
            tags: ['japanese', 'seafood', 'viral'],
            location: 'Tsujihan, Taipei, Taiwan'
          },
          {
            id: 'im-donut',
            name: 'I\'m Donut',
            type: 'cafe',
            description: 'Viral Japanese donut shop — fluffy, a bit of an Instagram moment.',
            rating: 4.5,
            tags: ['dessert', 'japanese', 'viral'],
            location: 'I\'m Donut, Taipei, Taiwan'
          },
          {
            id: 'iyoshi-cola',
            name: 'Iyoshi Cola',
            type: 'cafe',
            description: 'Specialty cola bar from Japan — fun one-off if you are chasing the viral list.',
            rating: 4.4,
            tags: ['drinks', 'japanese', 'viral'],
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
            name: 'Half day in Jiufen',
            type: 'experience',
            description:
              'There isn\'t actually much to Jiufen, so I\'d do a half day since it\'s your first time — you can bus direct from Ximending or Beitou.',
            rating: 4.6,
            tags: ['day-trip', 'scenic', 'old-street'],
            location: 'Jiufen Old Street, New Taipei City, Taiwan',
          },
          {
            id: 'artist-teahouse',
            name: 'Artist Teahouse (水心月茶房)',
            type: 'cafe',
            description:
              'Nice alternative to A-Mei Tea House: mountain view instead of lanterns, and it isn\'t packed with people.',
            rating: 4.8,
            tags: ['tea', 'views', 'quieter'],
            location: 'Artist Teahouse, Jiufen, Taiwan',
          },
        ],
      },
      {
        id: 'sun-moon-lake',
        name: 'Sun Moon Lake',
        recommendations: [
          {
            id: 'sun-moon-lake-overnight',
            name: 'Stay overnight',
            type: 'experience',
            description:
              'Recommend staying overnight so you can see sunset and sunrise and explore at your own pace.',
            rating: 4.9,
            tags: ['scenic', 'overnight', 'sunrise'],
            location: 'Sun Moon Lake, Nantou County, Taiwan',
          },
          {
            id: 'ebike-lake-circuit',
            name: 'E-bike around the lake',
            type: 'experience',
            description:
              'I rented an e-bike for the whole day and biked around the entire lake. Some of it is on the actual road, but most is on bike paths. Check the weather first — you want it sunny so you can actually see the lake while you ride.',
            rating: 4.8,
            tags: ['biking', 'scenic', 'active'],
            location: 'Sun Moon Lake Bike Path, Nantou County, Taiwan',
          },
        ],
      },
      {
        id: 'taichung',
        name: 'Taichung',
        recommendations: [
          {
            id: 'taichung-alishan-stop',
            name: 'Overnight on the way',
            type: 'experience',
            description:
              'I stayed overnight here on the way from Sun Moon Lake and did a day trip to Alishan — fine if it fits, but I wouldn\'t say it\'s necessary if you are short on time.',
            rating: 4.4,
            tags: ['stopover', 'optional', 'alishan'],
            location: 'Taichung, Taiwan',
          },
          {
            id: 'minimal-gelato',
            name: 'Minimal Gelato',
            type: 'cafe',
            description: 'Worth knowing about if you are in town — we waited just under an hour, but the flavours were good.',
            rating: 4.7,
            tags: ['dessert', 'gelato', 'queue'],
            location: 'Minimal Gelato, Taichung, Taiwan',
          },
        ],
      },
      {
        id: 'hualien',
        name: 'Hualien',
        recommendations: [
          {
            id: 'taroko-gorge',
            name: 'Taroko Gorge National Park',
            type: 'attraction',
            description:
              'Trails and marble gorge — but check what has reopened after the quake. A friend went last year and a lot of it was still closed, so for them it wasn\'t worth the trip. Worth a quick look at current access before you commit.',
            rating: 4.3,
            tags: ['nature', 'hiking', 'check-first'],
            location: 'Taroko Gorge National Park, Hualien, Taiwan',
          },
        ],
      },
    ]
  },
  {
    id: 'hong-kong',
    name: 'Hong Kong',
    flag: '🇭🇰',
    cities: [
      {
        id: 'hong-kong',
        name: 'Hong Kong',
        recommendations: [
          {
            id: 'hk-peak',
            name: 'Victoria Peak (The Peak)',
            type: 'attraction',
            description: 'Iconic view over the harbour. Take the Peak Tram if you can, or go at sunset for the city lights.',
            rating: 4.8,
            tags: ['views', 'trams', 'sunset'],
            location: 'The Peak, Hong Kong'
          },
          {
            id: 'hk-curry-fishball',
            name: 'Local street food · Mong Kok & Temple Street',
            type: 'experience',
            description: 'Night market energy, curry fish balls, egg waffles, and dai pai dong vibes. Explore on foot.',
            rating: 4.6,
            tags: ['night-market', 'local', 'snacks'],
            location: 'Mong Kok, Kowloon, Hong Kong'
          }
        ]
      }
    ]
  },
  {
    id: 'south-korea',
    name: 'South Korea',
    flag: '🇰🇷',
    cities: [
      {
        id: 'seoul',
        name: 'Seoul',
        recommendations: [
          {
            id: 'gyeongbokgung',
            name: 'Gyeongbokgung Palace',
            type: 'attraction',
            description: 'Grand Joseon royal palace. Time a visit for the changing of the guard and hanbok photo spots.',
            rating: 4.7,
            tags: ['palace', 'history', 'culture'],
            location: 'Gyeongbokgung Palace, Seoul, South Korea'
          },
          {
            id: 'seoul-han-river',
            name: 'Han River parks',
            type: 'experience',
            description: 'Evening walk along the river, convenience-store picnic, and the city skyline.',
            rating: 4.5,
            tags: ['evening', 'parks', 'chill'],
            location: 'Yeouido Han River Park, Seoul, South Korea'
          }
        ]
      }
    ]
  },
  {
    id: 'vietnam',
    name: 'Vietnam',
    flag: '🇻🇳',
    cities: [
      {
        id: 'ho-chi-minh-city',
        name: 'Ho Chi Minh City',
        recommendations: [
          {
            id: 'hcmc-bui-vien',
            name: 'District 1 · Bùi Viện & Bến Thành',
            type: 'experience',
            description: 'Street food, coffee, and a busy urban centre. Mornings at Bến Thành, evenings for people-watching.',
            rating: 4.5,
            tags: ['street-food', 'central', 'markets'],
            location: 'Bến Thành Market, District 1, Ho Chi Minh City, Vietnam'
          },
          {
            id: 'hcmc-coffee',
            name: 'Cà phê sữa đá',
            type: 'cafe',
            description: 'Iced coffee with condensed milk, everywhere. Pick a local shop with plastic stools and watch traffic.',
            rating: 4.6,
            tags: ['coffee', 'local', 'break'],
            location: 'District 1, Ho Chi Minh City, Vietnam'
          }
        ]
      }
    ]
  },
  {
    id: 'united-states',
    name: 'United States',
    flag: '🇺🇸',
    cities: [
      {
        id: 'new-york',
        name: 'New York',
        recommendations: [
          {
            id: 'nyc-dumbo',
            name: 'DUMBO & Manhattan Bridge view',
            type: 'attraction',
            description: 'The classic down-the-street frame toward the bridge—add your recs here.',
            rating: 4.5,
            tags: ['views', 'photo', 'neighborhood'],
            location: 'Washington Street, DUMBO, Brooklyn, New York, NY, USA',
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