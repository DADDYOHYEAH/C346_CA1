import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useRef, useState } from 'react';

const storageKey = 'gamebasket.v1';
const BasketContext = createContext(null);

/** @type {{ games: import('./basket').SavedGame[], budgetCents: number | null }} */
const emptyBasket = { games: [], budgetCents: null };

export function BasketProvider({ children }) {
  const [basket, setBasket] = useState(emptyBasket);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');
  const current = useRef(emptyBasket);
  const pending = useRef(Promise.resolve());

  useEffect(() => {
    let active = true;

    async function restore() {
      try {
        const json = await AsyncStorage.getItem(storageKey);
        const saved = json ? JSON.parse(json) : emptyBasket;
        if (!Array.isArray(saved?.games)) throw new Error('Invalid basket');
        if (!active) return;
        current.current = saved;
        setBasket(saved);
        setReady(true);
      } catch {
        if (active) setError('Could not load the basket. Close and reopen the app to retry.');
      }
    }

    restore();
    return () => { active = false; };
  }, []);

  function save(snapshot) {
    // Finish each storage write before starting the next one.
    pending.current = pending.current.then(async () => {
      try {
        await AsyncStorage.setItem(storageKey, JSON.stringify(snapshot));
        setError('');
      } catch {
        setError('Could not save your changes on this device.');
      }
    });
  }

  function change(update) {
    if (!ready) return;
    const next = update(current.current);
    if (next === current.current) return;
    current.current = next;
    setBasket(next);
    save(next);
  }

  function addGame(game) {
    change(basket => {
      if (basket.games.some(item => item.id === game.id)) return basket;
      return { ...basket, games: [...basket.games, { ...game, priority: 'Must Buy', note: '' }] };
    });
  }

  function editGame(id, priority, note) {
    change(basket => ({ ...basket, games: basket.games.map(game => game.id === id ? { ...game, priority, note } : game) }));
  }

  function removeGame(id) {
    change(basket => ({ ...basket, games: basket.games.filter(game => game.id !== id) }));
  }

  function setBudget(budgetCents) {
    change(basket => basket.budgetCents === budgetCents ? basket : { ...basket, budgetCents });
  }

  return (
    <BasketContext.Provider value={{ ...basket, ready, error, addGame, editGame, removeGame, setBudget, retrySave: () => save(current.current) }}>
      {children}
    </BasketContext.Provider>
  );
}

export function useBasket() {
  return useContext(BasketContext);
}
