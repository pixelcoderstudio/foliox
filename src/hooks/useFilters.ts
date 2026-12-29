import { useSearchParams } from 'react-router';

// Keep searches shareable without adding a history entry for each keystroke.
export function useFilters() {
  const [params, setParams] = useSearchParams();
  const get = (key: string) => params.get(key) ?? '';
  function set(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true, state: { filterChange: true } });
  }
  function clear() {
    const next = new URLSearchParams();
    if (get('view') === 'list') next.set('view', 'list');
    setParams(next, { replace: true, state: { filterChange: true } });
  }
  return { get, set, clear };
}
