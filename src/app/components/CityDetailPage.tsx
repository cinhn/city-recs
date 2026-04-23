import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import {
  refreshCountries,
  type Recommendation,
  type TabCategory,
  TAB_LABELS,
  recommendationMatchesTab,
  shortLocationLine,
} from "../data/recommendations";
import { cn } from "./ui/utils";

const TABS: TabCategory[] = ["restaurants", "hotels", "sights"];

const TAB_IDLE: Record<TabCategory, string> = {
  restaurants: "bg-stone-100/90 text-black",
  hotels: "bg-[#e3edc8] text-black",
  sights: "bg-[#e5dff5] text-black",
};

function thumbnailForRec(rec: Recommendation): string {
  if (rec.image) return rec.image;
  return `https://picsum.photos/seed/${encodeURIComponent(rec.id)}/280/224`;
}

export function CityDetailPage() {
  const { countryId, cityId } = useParams();
  const navigate = useNavigate();
  const [countries, setCountries] = useState(() => refreshCountries());
  const [tab, setTab] = useState<TabCategory>("restaurants");

  useEffect(() => {
    setCountries(refreshCountries());
  }, [countryId, cityId]);

  const currentCountry = countryId
    ? countries.find((c) => c.id === countryId)
    : countries[0];
  const currentCity =
    currentCountry && cityId
      ? currentCountry.cities.find((c) => c.id === cityId)
      : currentCountry?.cities[0];

  useEffect(() => {
    if (!currentCity) return;
    const recs = currentCity.recommendations;
    const firstWith = TABS.find((t) =>
      recs.some((r) => recommendationMatchesTab(r, t)),
    );
    setTab(firstWith ?? "restaurants");
  }, [currentCity?.id]);

  const filteredRecs = useMemo(() => {
    if (!currentCity) return [];
    return currentCity.recommendations.filter((r) =>
      recommendationMatchesTab(r, tab),
    );
  }, [currentCity, tab]);

  const openMaps = (location: string) => {
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;
    window.open(mapsUrl, "_blank", "noopener,noreferrer");
  };

  if (!currentCountry || !currentCity) {
    return (
      <div className="flex min-h-dvh flex-1 flex-col items-center justify-center bg-white px-6 text-center">
        <p className="text-stone-600">City not found.</p>
        <Link to="/" className="mt-4 text-sm font-medium text-black underline">
          Back to home
        </Link>
      </div>
    );
  }

  const titleWords = currentCity.name.toUpperCase().split(/\s+/).filter(Boolean);

  return (
    <div className="flex min-h-dvh flex-1 flex-col bg-white text-black">
      <header className="flex shrink-0 items-center justify-between gap-4 border-b border-stone-100 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="text-sm font-medium text-stone-600 transition hover:text-black"
        >
          ← Home
        </button>
        <Link
          to="/admin"
          className="text-xs font-medium uppercase tracking-wider text-stone-400 transition hover:text-black"
        >
          Admin
        </Link>
      </header>

      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <div className="shrink-0 px-4 pt-4 pb-2 lg:hidden">
          <h1 className="font-sans text-3xl font-bold uppercase leading-none tracking-tight">
            {currentCity.name}
          </h1>
        </div>

        <aside className="hidden shrink-0 flex-col items-start gap-0.5 py-8 pl-6 pr-2 lg:flex lg:w-[4.5rem] xl:w-32">
          {titleWords.map((w, i) => (
            <span
              key={`${w}-${i}`}
              className="font-sans text-[1.35rem] font-bold uppercase leading-[0.92] tracking-tight xl:text-4xl"
            >
              {w}
            </span>
          ))}
        </aside>

        <div className="flex min-h-0 min-w-0 flex-1 flex-col px-3 pb-4 sm:px-5 lg:flex-row lg:gap-0 lg:px-6 lg:pb-8">
          <div className="shrink-0 lg:hidden">
            <div className="flex gap-2 overflow-x-auto pb-3 pt-1 [-webkit-overflow-scrolling:touch]">
              {TABS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className={cn(
                    "shrink-0 rounded-full px-4 py-2 text-[11px] font-mono-ui uppercase tracking-[0.08em] transition touch-manipulation",
                    tab === t
                      ? "bg-black text-white"
                      : "bg-stone-200 text-black active:bg-stone-300",
                  )}
                >
                  {TAB_LABELS[t]}
                </button>
              ))}
            </div>
          </div>

          <main className="min-h-0 min-w-0 flex-1 overflow-y-auto rounded-2xl border border-stone-200/70 bg-[#F9F9F7] p-4 sm:p-6 lg:rounded-3xl lg:p-8">
            <div className="mx-auto flex max-w-xl flex-col gap-4">
              {filteredRecs.length === 0 ? (
                <p className="text-sm text-stone-500">
                  No recommendations in this category yet.
                </p>
              ) : (
                filteredRecs.map((rec) => (
                  <article
                    key={rec.id}
                    className="rounded-2xl border border-stone-200/90 bg-white p-4 shadow-[0_1px_0_rgba(0,0,0,0.04)] sm:p-5"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">
                      <div className="relative h-36 w-full shrink-0 overflow-hidden rounded-xl sm:h-24 sm:w-28">
                        <img
                          src={thumbnailForRec(rec)}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                          <div className="min-w-0">
                            <h2 className="font-mono-ui text-[15px] font-semibold leading-snug text-black sm:text-base">
                              {rec.name}
                            </h2>
                            <p className="mt-1 font-sans text-xs text-stone-500">
                              {shortLocationLine(rec.location)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => openMaps(rec.location)}
                            className="inline-flex shrink-0 items-center justify-center self-start rounded-full bg-black px-4 py-2 font-sans text-[11px] font-medium uppercase tracking-wide text-white transition hover:bg-stone-800 active:bg-stone-800 touch-manipulation"
                          >
                            View in Maps
                          </button>
                        </div>
                        <p className="mt-4 font-sans text-sm leading-relaxed text-stone-800">
                          {rec.description}
                        </p>
                      </div>
                    </div>
                  </article>
                ))
              )}
            </div>
          </main>

          <aside className="mt-4 hidden w-16 shrink-0 flex-col gap-0 self-stretch py-6 pl-2 lg:mt-0 lg:flex xl:w-[4.5rem]">
            {TABS.map((t) => {
              const active = tab === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className={cn(
                    "flex min-h-[5.5rem] flex-1 items-center justify-center rounded-r-xl border py-4 transition touch-manipulation",
                    active
                      ? "z-[1] border-stone-200 bg-white shadow-sm"
                      : cn(
                          "border-transparent",
                          TAB_IDLE[t],
                          "hover:brightness-[0.98]",
                        ),
                  )}
                  style={{
                    writingMode: "vertical-rl",
                    textOrientation: "mixed",
                  }}
                >
                  <span className="font-mono-ui text-[11px] font-medium uppercase tracking-[0.14em]">
                    {TAB_LABELS[t]}
                  </span>
                </button>
              );
            })}
          </aside>
        </div>
      </div>
    </div>
  );
}
