import { useCallback, useEffect, useState } from 'react';
import { getProducts } from '../services/productsApi.js';

export function useProducts(source) {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState({ source, attempt: 0, status: 'loading', products: [], error: '' });
  const reload = useCallback(() => setAttempt(n => n + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    setState({ source, attempt, status: 'loading', products: [], error: '' });
    async function load() {
      try {
        const products = await getProducts(source, controller.signal);
        if (active) setState({ source, attempt, status: 'success', products, error: '' });
      } catch (error) {
        if (!active || controller.signal.aborted) return;
        const message = error.response?.status ? `La fuente respondió con HTTP ${error.response.status}.` : error.code === 'ECONNABORTED' ? 'La solicitud superó el tiempo de espera.' : 'No fue posible cargar los productos. Verifica la conexión o la fuente de datos.';
        setState({ source, attempt, status: 'error', products: [], error: message });
      }
    }
    load();
    return () => { active = false; controller.abort(); };
  }, [source, attempt]);

  const current = state.source === source && state.attempt === attempt ? state : { status: 'loading', products: [], error: '' };
  return { ...current, reload };
}
