export function readLocal<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(`foliox.${key}`);
    if (item !== null) return JSON.parse(item) ?? fallback;
  } catch {
    /* Private browsing and invalid JSON fall back to defaults. */
  }
  return fallback;
}

export function saveLocal<T>(key: string, value: T) {
  try {
    localStorage.setItem(`foliox.${key}`, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
