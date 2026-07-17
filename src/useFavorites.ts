import { useState, useEffect, useCallback } from "react";
import { supabase } from "./supabaseClient";
import type { Quote } from "./quotes";

export interface FavoriteQuote extends Quote {
  id: string;
  created_at: string;
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<FavoriteQuote[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("favorites")
      .select("id, quote_text, author, category, created_at")
      .order("created_at", { ascending: false });
    if (error) {
      console.error("Failed to load favorites:", error.message);
      setFavorites([]);
    } else {
      setFavorites(
        (data ?? []).map((row) => ({
          id: row.id,
          text: row.quote_text,
          author: row.author,
          category: row.category,
          created_at: row.created_at,
        })),
      );
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const isFavorite = useCallback(
    (text: string, author: string) =>
      favorites.some((f) => f.text === text && f.author === author),
    [favorites],
  );

  const toggle = useCallback(
    async (quote: Quote) => {
      const existing = favorites.find(
        (f) => f.text === quote.text && f.author === quote.author,
      );
      if (existing) {
        const { error } = await supabase.from("favorites").delete().eq("id", existing.id);
        if (error) {
          console.error("Failed to remove favorite:", error.message);
          return;
        }
        setFavorites((prev) => prev.filter((f) => f.id !== existing.id));
      } else {
        const { data, error } = await supabase
          .from("favorites")
          .insert({
            quote_text: quote.text,
            author: quote.author,
            category: quote.category,
          })
          .select("id, quote_text, author, category, created_at")
          .maybeSingle();
        if (error || !data) {
          console.error("Failed to add favorite:", error?.message ?? "No data returned");
          return;
        }
        setFavorites((prev) => [
          {
            id: data.id,
            text: data.quote_text,
            author: data.author,
            category: data.category,
            created_at: data.created_at,
          },
          ...prev,
        ]);
      }
    },
    [favorites],
  );

  return { favorites, loading, isFavorite, toggle, reload: load };
}
