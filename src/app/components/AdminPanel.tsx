import { useState } from "react";
import { useNavigate } from "react-router";
import { X, Plus, Trash2, Lock } from "lucide-react";
import { countries, type Recommendation, type Country } from "../data/recommendations";

const ADMIN_PASSWORD = "travel2026"; // Change this to your preferred password
const STORAGE_KEY = "custom_recommendations";

interface CustomRecommendation extends Recommendation {
  countryId: string;
  cityId: string;
}

export function AdminPanel() {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  
  // Form state
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    description: "",
    type: "restaurant" as Recommendation["type"],
    countryId: "",
    cityId: "",
  });

  // Load custom recommendations
  const [customRecs, setCustomRecs] = useState<CustomRecommendation[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setError("");
    } else {
      setError("Incorrect password");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.location || !formData.description || !formData.countryId || !formData.cityId) {
      setError("Please fill in all fields");
      return;
    }

    const newRec: CustomRecommendation = {
      id: `custom-${Date.now()}`,
      name: formData.name,
      location: formData.location,
      description: formData.description,
      type: formData.type,
      rating: 4.5,
      tags: [],
      countryId: formData.countryId,
      cityId: formData.cityId,
    };

    const updated = [...customRecs, newRec];
    setCustomRecs(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

    // Reset form
    setFormData({
      name: "",
      location: "",
      description: "",
      type: "restaurant",
      countryId: "",
      cityId: "",
    });
    setError("");
  };

  const handleDelete = (id: string) => {
    const updated = customRecs.filter(rec => rec.id !== id);
    setCustomRecs(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const selectedCountry = countries.find(c => c.id === formData.countryId);

  if (!isAuthenticated) {
    return (
      <div className="min-h-dvh flex-1 w-full bg-gradient-to-br from-stone-100 via-stone-50 to-white flex items-center justify-center p-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="w-full max-w-md bg-white rounded-lg shadow-2xl border-2 sm:border-4 border-stone-300/30 p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Lock className="w-6 h-6 text-stone-700" />
              <h2 className="font-sans font-semibold text-3xl text-black">Admin Access</h2>
            </div>
            <button
              onClick={() => navigate('/')}
              className="p-2 hover:bg-stone-100 rounded transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="font-body text-sm text-black block mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-stone-300 rounded focus:outline-none focus:ring-2 focus:ring-stone-400 font-body"
                placeholder="Enter admin password"
              />
            </div>
            
            {error && (
              <p className="text-red-600 text-sm font-body">{error}</p>
            )}
            
            <button
              type="submit"
              className="w-full bg-black text-white py-2 rounded hover:bg-stone-800 transition-colors font-body"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh flex-1 w-full bg-gradient-to-br from-stone-100 via-stone-50 to-white overflow-auto p-4 sm:p-6 md:p-8 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <div className="max-w-4xl mx-auto w-full">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6 sm:mb-8">
          <h1 className="font-sans font-semibold text-3xl sm:text-4xl text-black">Add Recommendation</h1>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="shrink-0 px-4 py-2.5 bg-stone-200 hover:bg-stone-300 active:bg-stone-300 rounded transition-colors font-body text-black flex items-center justify-center gap-2 touch-manipulation self-start sm:self-auto"
          >
            <X className="w-4 h-4" />
            Close
          </button>
        </div>

        {/* Add Form */}
        <div className="bg-white rounded-lg shadow-lg border-2 border-stone-300/30 p-4 sm:p-6 mb-6 sm:mb-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="font-body text-sm text-black block mb-2">
                  Place Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-stone-300 rounded focus:outline-none focus:ring-2 focus:ring-stone-400 font-body"
                  placeholder="e.g., Ichiran Ramen"
                />
              </div>

              <div>
                <label className="font-body text-sm text-black block mb-2">
                  Type *
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as Recommendation["type"] })}
                  className="w-full px-4 py-2 border border-stone-300 rounded focus:outline-none focus:ring-2 focus:ring-stone-400 font-body"
                >
                  <option value="restaurant">Restaurant</option>
                  <option value="hotel">Hotel</option>
                  <option value="attraction">Attraction</option>
                  <option value="cafe">Cafe</option>
                  <option value="shop">Shop</option>
                  <option value="experience">Experience</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="font-body text-sm text-black block mb-2">
                  Country *
                </label>
                <select
                  value={formData.countryId}
                  onChange={(e) => setFormData({ ...formData, countryId: e.target.value, cityId: "" })}
                  className="w-full px-4 py-2 border border-stone-300 rounded focus:outline-none focus:ring-2 focus:ring-stone-400 font-body"
                >
                  <option value="">Select a country</option>
                  {countries.map(country => (
                    <option key={country.id} value={country.id}>
                      {country.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-body text-sm text-black block mb-2">
                  City *
                </label>
                <select
                  value={formData.cityId}
                  onChange={(e) => setFormData({ ...formData, cityId: e.target.value })}
                  className="w-full px-4 py-2 border border-stone-300 rounded focus:outline-none focus:ring-2 focus:ring-stone-400 font-body"
                  disabled={!selectedCountry}
                >
                  <option value="">Select a city</option>
                  {selectedCountry?.cities.map(city => (
                    <option key={city.id} value={city.id}>
                      {city.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="font-body text-sm text-black block mb-2">
                Google Maps Location *
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-4 py-2 border border-stone-300 rounded focus:outline-none focus:ring-2 focus:ring-stone-400 font-body"
                placeholder="e.g., Ichiran Ramen Shibuya, Tokyo, Japan"
              />
            </div>

            <div>
              <label className="font-body text-sm text-black block mb-2">
                Description *
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                className="w-full px-4 py-2 border border-stone-300 rounded focus:outline-none focus:ring-2 focus:ring-stone-400 font-body resize-none"
                placeholder="Write your personal notes and recommendations..."
              />
            </div>

            {error && (
              <p className="text-red-600 text-sm font-body">{error}</p>
            )}

            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded hover:bg-stone-800 transition-colors font-body flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Recommendation
            </button>
          </form>
        </div>

        {/* List of Custom Recommendations */}
        {customRecs.length > 0 && (
          <div className="bg-white rounded-lg shadow-lg border-2 border-stone-300/30 p-6">
            <h2 className="font-sans font-semibold text-3xl text-black mb-4">
              Your Recommendations ({customRecs.length})
            </h2>
            <div className="space-y-3">
              {customRecs.map((rec) => {
                const country = countries.find(c => c.id === rec.countryId);
                const city = country?.cities.find(c => c.id === rec.cityId);
                
                return (
                  <div
                    key={rec.id}
                    className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between p-4 border border-stone-200 rounded hover:bg-stone-50 transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <h3 className="font-sans font-semibold text-xl text-black break-words">
                        {rec.name}
                      </h3>
                      <p className="font-body text-sm text-stone-600 mb-1">
                        {city?.name}, {country?.name} • {rec.type}
                      </p>
                      <p className="font-body text-sm text-black sm:line-clamp-2">
                        {rec.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDelete(rec.id)}
                      className="self-end sm:self-start sm:ml-4 p-2.5 text-red-600 hover:bg-red-50 active:bg-red-50 rounded transition-colors touch-manipulation shrink-0"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}