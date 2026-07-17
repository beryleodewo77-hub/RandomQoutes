import { useState, useEffect, useCallback, useMemo } from "react";
import { Quote as QuoteIcon, RefreshCw, Copy, Check, Heart, HeartOff, LayoutGrid } from "lucide-react";
import { quotes, categories, type Quote, type Category } from "./quotes";
import { useFavorites, type FavoriteQuote } from "./useFavorites";

type View = "generator" | "favorites";

function pickRandom(pool: Quote[], excludeText: string): Quote {
  if (pool.length <= 1) return pool[0];
  let next = pool[Math.floor(Math.random() * pool.length)];
  while (next.text === excludeText) {
    next = pool[Math.floor(Math.random() * pool.length)];
  }
  return next;
}

export default function App() {
  const [view, setView] = useState<View>("generator");
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");
  const [current, setCurrent] = useState<Quote>(() => quotes[Math.floor(Math.random() * quotes.length)]);
  const [visible, setVisible] = useState(true);
  const [spinning, setSpinning] = useState(false);
  const [copied, setCopied] = useState(false);
  const { favorites, loading, isFavorite, toggle } = useFavorites();

  const filteredQuotes = useMemo(
    () => (activeCategory === "All" ? quotes : quotes.filter((q) => q.category === activeCategory)),
    [activeCategory],
  );

  const newQuote = useCallback(() => {
    if (filteredQuotes.length === 0) return;
    setVisible(false);
    setSpinning(true);
    window.setTimeout(() => {
      setCurrent((prev) => pickRandom(filteredQuotes, prev.text));
      setVisible(true);
    }, 300);
    window.setTimeout(() => setSpinning(false), 700);
  }, [filteredQuotes]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (view !== "generator") return;
      if (e.code === "Space" || e.code === "Enter") {
        e.preventDefault();
        newQuote();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [newQuote, view]);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(`"${current.text}" — ${current.author}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Copy failed:", err);
    }
  }, [current]);

  const favorited = isFavorite(current.text, current.author);

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4 py-10">
      {/* Ambient gradient blobs */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-sky-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 right-1/4 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl" />

      <main className="relative z-10 w-full max-w-2xl">
        {/* View toggle */}
        <div className="mb-6 flex justify-center gap-2">
          <button
            onClick={() => setView("generator")}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
              view === "generator"
                ? "bg-white/10 text-white shadow-lg"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Generator
          </button>
          <button
            onClick={() => setView("favorites")}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
              view === "favorites"
                ? "bg-white/10 text-white shadow-lg"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Heart className="h-3.5 w-3.5" />
            Favorites
            {favorites.length > 0 && (
              <span className="ml-0.5 rounded-full bg-rose-500/80 px-1.5 py-0.5 text-[10px] text-white">
                {favorites.length}
              </span>
            )}
          </button>
        </div>

        {view === "generator" && (
          <>
            {/* Category filter pills */}
            <div className="mb-6 flex flex-wrap justify-center gap-2">
              {(["All", ...categories] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-300 ${
                    activeCategory === cat
                      ? "border-sky-400/50 bg-sky-400/15 text-sky-200"
                      : "border-white/10 bg-white/5 text-slate-400 hover:border-white/20 hover:text-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div
              className={`transition-all duration-300 ease-out ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
              }`}
            >
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-12">
                <div className="mb-8 flex items-center justify-center">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-slate-300">
                    <QuoteIcon className="h-3.5 w-3.5 text-sky-400" />
                    {current.category}
                  </span>
                </div>

                <blockquote className="text-center">
                  <p className="text-balance text-2xl font-medium leading-snug text-white sm:text-3xl md:text-4xl">
                    <span className="text-sky-400">“</span>
                    {current.text}
                    <span className="text-sky-400">”</span>
                  </p>
                </blockquote>

                <div className="mt-8 flex items-center justify-center gap-3">
                  <span className="h-px w-8 bg-gradient-to-r from-transparent to-slate-500" />
                  <cite className="text-base font-semibold not-italic text-slate-200 sm:text-lg">
                    {current.author}
                  </cite>
                  <span className="h-px w-8 bg-gradient-to-l from-transparent to-slate-500" />
                </div>

                {/* Action buttons */}
                <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                  <button
                    onClick={newQuote}
                    className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-emerald-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-sky-500/40 hover:brightness-110 active:scale-95"
                  >
                    <RefreshCw
                      className={`h-4 w-4 transition-transform duration-500 ${spinning ? "rotate-180" : ""}`}
                    />
                    New Quote
                  </button>

                  <button
                    onClick={handleCopy}
                    title="Copy quote"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-200 transition-all duration-300 hover:border-white/20 hover:bg-white/10 active:scale-95"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Copy
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => toggle(current)}
                    title={favorited ? "Remove from favorites" : "Add to favorites"}
                    className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition-all duration-300 active:scale-95 ${
                      favorited
                        ? "border-rose-400/40 bg-rose-500/15 text-rose-300 hover:bg-rose-500/25"
                        : "border-white/10 bg-white/5 text-slate-200 hover:border-white/20 hover:bg-white/10"
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${favorited ? "fill-rose-400" : ""}`} />
                    {favorited ? "Saved" : "Save"}
                  </button>
                </div>
              </div>
            </div>

            <p className="mt-6 text-center text-xs text-slate-500">
              Press <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 text-slate-300">Space</kbd> for a new quote
            </p>
          </>
        )}

        {view === "favorites" && (
          <FavoritesView favorites={favorites} loading={loading} onRemove={toggle} onBack={() => setView("generator")} />
        )}
      </main>
    </div>
  );
}

function FavoritesView({
  favorites,
  loading,
  onRemove,
  onBack,
}: {
  favorites: FavoriteQuote[];
  loading: boolean;
  onRemove: (q: Quote) => void;
  onBack: () => void;
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-8">
      <div className="mb-6 flex items-center gap-3">
        <Heart className="h-5 w-5 fill-rose-400 text-rose-400" />
        <h2 className="text-lg font-semibold text-white">Favorite Quotes</h2>
        <span className="ml-auto text-sm text-slate-400">{favorites.length} saved</span>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-20 animate-pulse rounded-2xl bg-white/5" />
          ))}
        </div>
      ) : favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="mb-4 rounded-full border border-white/10 bg-white/5 p-4">
            <Heart className="h-8 w-8 text-slate-500" />
          </div>
          <p className="text-base font-medium text-slate-300">No favorites yet</p>
          <p className="mt-1 max-w-xs text-sm text-slate-500">
            Save quotes you love by tapping the heart button in the generator.
          </p>
          <button
            onClick={onBack}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-emerald-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition-all duration-300 hover:brightness-110 active:scale-95"
          >
            <LayoutGrid className="h-4 w-4" />
            Browse Quotes
          </button>
        </div>
      ) : (
        <div className="max-h-[60vh] space-y-3 overflow-y-auto pr-1">
          {favorites.map((fav) => (
            <div
              key={fav.id}
              className="group rounded-2xl border border-white/10 bg-white/5 p-4 transition-all duration-300 hover:border-white/20 hover:bg-white/10"
            >
              <div className="flex items-start gap-3">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium leading-relaxed text-slate-100 sm:text-base">
                    {fav.text}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-400">— {fav.author}</span>
                    <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-2 py-0.5 text-[10px] font-medium text-sky-300">
                      {fav.category}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => onRemove(fav)}
                  title="Remove from favorites"
                  className="shrink-0 rounded-full p-2 text-slate-500 transition-all duration-300 hover:bg-rose-500/15 hover:text-rose-400"
                >
                  <HeartOff className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
