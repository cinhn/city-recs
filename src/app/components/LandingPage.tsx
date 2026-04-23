import { useMemo, useState } from "react";
import { useNavigate, Link } from "react-router";
import { Search } from "lucide-react";
import { refreshCountries, flattenCitiesWithCountry } from "../data/recommendations";
import { cn } from "./ui/utils";

export function LandingPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const countries = useMemo(() => refreshCountries(), []);

  const citiesFlat = useMemo(
    () => flattenCitiesWithCountry(countries),
    [countries],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return citiesFlat;
    return citiesFlat.filter(
      ({ city, country }) =>
        city.name.toLowerCase().includes(q) ||
        country.name.toLowerCase().includes(q),
    );
  }, [citiesFlat, query]);

  return (
    <div className="min-h-dvh flex-1 w-full bg-white text-black flex flex-col lg:flex-row">
      <aside className="shrink-0 w-full lg:w-[min(38%,420px)] lg:max-w-md border-b border-stone-200/90 lg:border-b-0 px-6 sm:px-8 lg:px-10 py-10 lg:py-16">
        <h1 className="font-landing-title font-bold text-[2rem] sm:text-4xl leading-[0.98] tracking-tight uppercase">
          <span className="block">Cindy&apos;s</span>
          <span className="block">City</span>
          <span className="block">Recs.</span>
        </h1>
        <p className="mt-6 text-sm sm:text-[15px] text-stone-600 leading-relaxed max-w-sm">
          A little site to record my favourite places to visit. And yes, some of
          the ones that are listed are countries.
        </p>
        <div className="mt-8 relative max-w-sm">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 z-[1] h-4 w-4 -translate-y-1/2 text-stone-400"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for a city/country"
            className="font-landing-search w-full rounded-full border border-stone-300/90 bg-white py-2.5 pl-10 pr-4 text-sm text-black placeholder:font-landing-search placeholder:text-stone-400 outline-none ring-black/5 transition focus:border-stone-400 focus:ring-2 focus:ring-stone-200"
            aria-label="Search cities"
          />
        </div>
        <Link
          to="/admin"
          className="mt-8 inline-block text-xs font-medium uppercase tracking-wider text-stone-400 transition hover:text-black"
        >
          Admin
        </Link>
      </aside>

      <main className="flex-1 min-w-0 min-h-0 overflow-y-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-14">
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-5 lg:mx-0 lg:max-w-xl xl:max-w-2xl">
          {filtered.length === 0 ? (
            <p className="text-sm text-stone-500">
              No cities match &ldquo;{query}&rdquo;. Try another search.
            </p>
          ) : (
            filtered.map(({ country, city }) => (
              <button
                key={`${country.id}-${city.id}`}
                type="button"
                onClick={() =>
                  navigate(`/country/${country.id}/city/${city.id}`)
                }
                className={cn(
                  "group relative w-full overflow-hidden rounded-none text-left",
                  "aspect-[20/9] sm:aspect-[2/1] min-h-[140px]",
                )}
              >
                <img
                  src={city.heroImage}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/25 to-black/10"
                  aria-hidden
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20"
                  aria-hidden
                />
                <span className="absolute inset-0 z-[1] flex items-center justify-center px-4 text-center font-landing-city text-3xl font-bold uppercase tracking-[0.12em] text-white drop-shadow-sm sm:text-4xl md:text-5xl">
                  {city.name}
                </span>
              </button>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
