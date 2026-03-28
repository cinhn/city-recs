import { useParams, useNavigate } from "react-router";
import { refreshCountries } from "../data/recommendations";
import { 
  Star,
  MapPin,
  Bookmark,
  Heart,
  ExternalLink,
  Home,
  Plus
} from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "motion/react";

export function FileExplorer() {
  const { countryId, cityId } = useParams();
  const navigate = useNavigate();
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);
  
  // Refresh countries data to include custom recommendations
  const [countries, setCountries] = useState(() => refreshCountries());

  // Reload data when component mounts or when returning from admin
  useEffect(() => {
    setCountries(refreshCountries());
  }, [countryId, cityId]);

  // Determine current view
  const currentCountry = countryId ? countries.find(c => c.id === countryId) : countries[0];
  const currentCity = currentCountry && cityId 
    ? currentCountry.cities.find(c => c.id === cityId) 
    : currentCountry?.cities[0];

  const activeCountryId = currentCountry?.id || countries[0].id;
  const activeCityId = currentCity?.id || currentCountry?.cities[0].id;

  const openGoogleMaps = (location: string) => {
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;
    window.open(mapsUrl, '_blank');
  };

  const getTypeColor = (type: string) => {
    switch(type) {
      case 'restaurant': return 'text-red-600';
      case 'hotel': return 'text-purple-600';
      case 'attraction': return 'text-blue-600';
      case 'cafe': return 'text-amber-700';
      case 'shop': return 'text-pink-600';
      case 'experience': return 'text-emerald-600';
      default: return 'text-gray-600';
    }
  };

  const getTypeEmoji = (type: string) => {
    switch(type) {
      case 'restaurant': return '🍽️';
      case 'hotel': return '🏨';
      case 'attraction': return '🎭';
      case 'cafe': return '☕';
      case 'shop': return '🛍️';
      case 'experience': return '✨';
      default: return '📝';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 500 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="size-full bg-gradient-to-br from-stone-100 via-stone-50 to-white flex items-center justify-center p-4 md:p-8"
    >
      <div className="w-full max-w-6xl h-full max-h-[900px] relative flex">
        {/* Country Tabs - Side tabs like a notebook */}
        <div className="flex flex-col gap-1 mr-2 z-10">
          {/* Home button */}
          <button
            onClick={() => navigate('/')}
            className="mb-2 py-3 px-3 rounded-l-lg bg-stone-300/70 hover:bg-stone-300 transition-all duration-200 flex items-center justify-center"
            title="Back to Cover"
          >
            <Home className="w-5 h-5 text-black" />
          </button>
          
          {/* Admin button */}
          <button
            onClick={() => navigate('/admin')}
            className="mb-2 py-3 px-3 rounded-l-lg bg-stone-300/70 hover:bg-stone-300 transition-all duration-200 flex items-center justify-center"
            title="Add Recommendation"
          >
            <Plus className="w-5 h-5 text-black" />
          </button>
          
          {countries.map((country, index) => {
            const isActive = country.id === activeCountryId;
            return (
              <button
                key={country.id}
                onClick={() => navigate(`/country/${country.id}`)}
                onMouseEnter={() => setHoveredTab(country.id)}
                onMouseLeave={() => setHoveredTab(null)}
                className={`
                  relative py-4 px-3 transition-all duration-200
                  ${isActive 
                    ? 'bg-white shadow-lg' 
                    : 'bg-stone-200/70 hover:bg-stone-200'
                  }
                `}
                style={{
                  writingMode: 'vertical-rl',
                  textOrientation: 'mixed',
                  borderTopLeftRadius: '0.5rem',
                  borderBottomLeftRadius: '0.5rem',
                  borderTopRightRadius: '0',
                  borderBottomRightRadius: '0',
                  marginRight: isActive ? '-1px' : '0',
                  paddingRight: isActive ? '1rem' : '0.75rem',
                }}
              >
                <span className="font-handwriting text-lg whitespace-nowrap text-black">
                  {country.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main Diary Pages */}
        <div className="flex-1 bg-gradient-to-b from-stone-50 to-white rounded-lg shadow-2xl border-4 border-stone-300/30 overflow-hidden flex flex-col relative">
          {/* Diary binding decoration */}
          <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-stone-900/5 to-transparent pointer-events-none z-20" />
          <div className="absolute left-6 top-0 bottom-0 w-px bg-stone-300/40 z-20" />
          <div className="absolute left-8 top-0 bottom-0 w-px bg-stone-300/40 z-20" />
          
          {/* City Bookmarks - Like ribbon bookmarks in a book */}
          {currentCountry && (
            <div className="relative flex gap-0 px-4 pt-0 bg-white">
              {currentCountry.cities.map((city) => {
                const isActive = city.id === activeCityId;
                return (
                  <button
                    key={city.id}
                    onClick={() => navigate(`/country/${currentCountry.id}/city/${city.id}`)}
                    className={`
                      relative px-6 py-3 transition-all duration-200 font-handwriting text-base
                      ${isActive 
                        ? 'bg-white text-black border-b-2 border-stone-900/20' 
                        : 'bg-stone-100/80 hover:bg-stone-100 text-black'
                      }
                    `}
                    style={{
                      borderTopLeftRadius: '0',
                      borderTopRightRadius: '0',
                      borderBottomLeftRadius: '0',
                      borderBottomRightRadius: '0',
                    }}
                  >
                    <Bookmark className={`w-4 h-4 inline mr-2 ${isActive ? 'fill-stone-400 text-stone-500' : 'text-stone-700'}`} />
                    {city.name}
                  </button>
                );
              })}
            </div>
          )}

          {/* Diary Content - Handwritten entries */}
          <div className="flex-1 overflow-auto p-8 md:p-12 bg-white/40 notebook-lines relative">
            
            {/* Diary header */}
            <div className="mb-8 pb-6 border-b-2 border-dashed border-stone-900/20">
              <h1 className="font-handwriting text-4xl md:text-5xl text-black">
                {currentCity?.name}
              </h1>
            </div>

            {/* Diary entries for recommendations */}
            <div className="space-y-8">
              {currentCity?.recommendations.map((rec, index) => (
                <div
                  key={rec.id}
                  className="relative"
                >
                  <div className="space-y-3">
                    {/* Title with Google Maps link */}
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-handwriting text-2xl md:text-3xl text-black">
                        {rec.name}
                      </h3>
                      <button
                        onClick={() => openGoogleMaps(rec.location)}
                        className="inline-flex items-center gap-1 px-2 py-1 text-xs bg-stone-200 hover:bg-stone-300 text-black rounded transition-colors shadow-sm font-body flex-shrink-0"
                      >
                        <MapPin className="w-3 h-3" />
                        <span>Maps</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </button>
                    </div>

                    {/* Description in handwriting style */}
                    <p className="font-body text-base md:text-lg leading-relaxed text-black">
                      {rec.description}
                    </p>

                    {/* Decorative underline */}
                    <div className="mt-4 pt-4 border-b border-dotted border-stone-900/20" />
                  </div>
                </div>
              ))}
            </div>

            {/* Decorative elements */}
            <div className="mt-12 flex items-center justify-center gap-2 text-stone-300">
              <Heart className="w-6 h-6 fill-current" />
              <span className="font-handwriting text-lg">•</span>
              <Heart className="w-6 h-6 fill-current" />
            </div>
          </div>

          {/* Page corner fold effect */}
          <div className="absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-tl from-stone-200 to-transparent pointer-events-none" />
        </div>
      </div>
    </motion.div>
  );
}