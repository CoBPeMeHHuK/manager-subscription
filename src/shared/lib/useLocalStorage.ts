export function saveLS<T>(key: string, data: T) {
  localStorage.setItem(key, JSON.stringify(data));
}

export function loadLS<T>(key: string, fallback: T): T {
  const raw = localStorage.getItem(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}
