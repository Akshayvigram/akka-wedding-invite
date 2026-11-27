export type WishEntry = {
  id: string;
  name: string;
  message: string;
  createdAt: string;
};

const WISH_KEY = "wedding:wishes";

function read<T>(key: string): T[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
}

function write<T>(key: string, items: T[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(items));
}

// Local-storage backed data adapter. Swap internals for Supabase calls
// later without changing the component call sites.
export const dataStore = {
  listWishes(): WishEntry[] {
    return read<WishEntry>(WISH_KEY);
  },
  addWish(entry: Omit<WishEntry, "id" | "createdAt">): WishEntry {
    const full: WishEntry = {
      ...entry,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    const items = [full, ...read<WishEntry>(WISH_KEY)];
    write(WISH_KEY, items);
    return full;
  },
};
