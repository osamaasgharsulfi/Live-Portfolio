import { useEffect, useState } from 'react';

// Profile JSON never changes while the page is open, so each URL is fetched
// once and shared by every component (and every revisit of a page).
const cache = new Map();
const pending = new Map();

const load = (url) => {
  if (!pending.has(url)) {
    pending.set(url, fetch(url)
      .then((res) => res.json())
      .then((json) => {
        cache.set(url, json);
        return json;
      })
      .catch((err) => {
        pending.delete(url);
        throw err;
      }));
  }
  return pending.get(url);
};

export default function useFetch(url) {
  const [data, setData] = useState(() => cache.get(url) ?? null);

  useEffect(() => {
    if (cache.has(url)) {
      setData(cache.get(url));
      return undefined;
    }
    let active = true;
    load(url)
      .then((json) => { if (active) setData(json); })
      .catch(() => {});
    return () => { active = false; };
  }, [url]);

  return data;
}
