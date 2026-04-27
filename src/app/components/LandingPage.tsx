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
    <div className="min-h-dvh flex-1 w-full bg-white text-black antialiased flex flex-col lg:flex-row">
      <aside
        className={cn(
          "shrink-0 w-full border-b border-black/[0.08] bg-white",
          "px-6 pt-12 pb-10 sm:px-8 sm:pt-16 sm:pb-12",
          "lg:flex lg:min-h-dvh lg:w-[min(38%,26rem)] lg:max-w-none lg:flex-col lg:border-b-0",
          "lg:px-10 lg:pt-16 lg:pb-10 xl:px-12",
          "lg:sticky lg:top-0 lg:self-start",
        )}
      >
        <div className="flex min-h-0 flex-1 flex-col">
          <h1 className="font-landing-title text-[1.75rem] !font-normal leading-[0.95] tracking-[-0.02em] sm:text-4xl sm:leading-[0.96]">
            <span className="block uppercase">Cindy&apos;s</span>
            <span className="mt-0.5 block uppercase">City</span>
            <span className="mt-0.5 block uppercase">Recs.</span>
          </h1>
          <p className="mt-7 max-w-[16.5rem] text-[13px] font-normal leading-[1.55] text-black sm:max-w-[20rem] sm:text-sm sm:leading-relaxed lg:max-w-[22rem]">
            A little site to record my favourite places to visit.
          </p>
          <div className="mt-8 max-w-[16.5rem] sm:max-w-[20rem] lg:max-w-[22rem]">
            <label className="sr-only" htmlFor="city-search">
              Search for a city
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 z-[1] h-[15px] w-[15px] -translate-y-1/2 text-black/30"
                strokeWidth={1.75}
                aria-hidden
              />
              <input
                id="city-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for a city/country"
                className={cn(
                  "font-landing-search w-full rounded-full border border-black/15",
                  "bg-white py-2.5 pl-10 pr-4",
                  "text-sm text-black placeholder:text-black/35",
                  "outline-none transition",
                  "focus:border-black/25 focus:ring-0",
                )}
                autoComplete="off"
              />
            </div>
          </div>
          <Link
            to="/admin"
            className="mt-10 text-[11px] font-medium uppercase tracking-[0.14em] text-black/35 transition hover:text-black lg:mt-auto lg:pt-6"
          >
            Admin
          </Link>
        </div>
      </aside>

      <main
        className={cn(
          "flex-1 min-h-0 min-w-0 overflow-y-auto",
          "px-5 py-8 sm:px-8",
          "lg:py-10 lg:pl-12 lg:pr-8 xl:pl-16 xl:pr-10",
        )}
      >
        <div className="mx-auto flex w-full max-w-[min(100%,64rem)] flex-col gap-[1.08rem] sm:gap-[1.26rem] lg:mx-0 lg:ml-auto lg:mr-0 lg:max-w-[612px]">
          {filtered.length === 0 ? (
            <p className="text-sm text-black/50">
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
                  "group font-landing-city relative h-[172.8px] w-full max-w-[612px] cursor-pointer overflow-hidden rounded-none text-left",
                  "ring-0 transition-transform duration-200 ease-out hover:opacity-95",
                )}
              >
                <img
                  src={city.heroImage}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/40"
                  aria-hidden
                />
                <span
                  className={cn(
                    "absolute inset-0 z-[1] flex items-center justify-center",
                    "px-[0.72rem] text-center",
                    "font-landing-city text-[34.56px] font-normal leading-none uppercase",
                    "text-white",
                  )}
                >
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
