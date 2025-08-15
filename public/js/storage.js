const KEY = 'mini_golf_best';

export async function loadBest() {
  await new Promise(r=>setTimeout(r, 150));
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export async function saveBest(obj) {
  await new Promise(r=>setTimeout(r, 150));
  localStorage.setItem(KEY, JSON.stringify(obj));
  return true;
}
