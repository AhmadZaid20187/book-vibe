const READ_KEY = "readBooks";
const WISHLIST_KEY = "wishlistBooks";

function getList(key) {
  if (typeof window === "undefined") return [];
  try {
    const list = JSON.parse(localStorage.getItem(key));
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function saveList(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch {
    // storage blocked or full: ignore
  }
}

export function getReadIds() {
  return getList(READ_KEY);
}

export function getWishlistIds() {
  return getList(WISHLIST_KEY);
}

// Returns "added" or "already-read"
export function addToRead(id) {
  const readIds = getReadIds();
  if (readIds.includes(id)) return "already-read";

  saveList(READ_KEY, [...readIds, id]);

  // A book that is now read no longer belongs in the wishlist
  saveList(
    WISHLIST_KEY,
    getWishlistIds().filter((wishId) => wishId !== id),
  );
  return "added";
}

// Returns "added", "already-wishlist" or "already-read"
export function addToWishlist(id) {
  if (getReadIds().includes(id)) return "already-read";

  const wishlistIds = getWishlistIds();
  if (wishlistIds.includes(id)) return "already-wishlist";

  saveList(WISHLIST_KEY, [...wishlistIds, id]);
  return "added";
}