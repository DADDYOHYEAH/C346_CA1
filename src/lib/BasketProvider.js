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
  // Keep the latest changes available immediately, even before React renders again.
  const latestBasket = useRef(emptyBasket);
  const pendingSave = useRef(Promise.resolve());

  useEffect(() => {
    let active = true;

    async function restore() {
      try {
        const json = await AsyncStorage.getItem(storageKey);
        const saved = json ? JSON.parse(json) : emptyBasket;
        if (!Array.isArray(saved?.games)) throw new Error('Invalid basket');
        if (!active) return;
        latestBasket.current = saved;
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
    pendingSave.current = pendingSave.current.then(async () => {
      try {
        await AsyncStorage.setItem(storageKey, JSON.stringify(snapshot));
        setError('');
      } catch {
        setError('Could not save your changes on this device.');
      }
    });
  }

  function updateBasket(nextBasket) {
    latestBasket.current = nextBasket;
    setBasket(nextBasket);
    save(nextBasket);
  }

  function addGame(game) {
    const currentBasket = latestBasket.current;
    if (!ready || currentBasket.games.some(item => item.id === game.id)) return;

    const savedGame = { ...game, priority: 'Must Buy', note: '' };
    updateBasket({ ...currentBasket, games: [...currentBasket.games, savedGame] });
  }

  function editGame(id, priority, note) {
    if (!ready) return;

    const currentBasket = latestBasket.current;
    const games = currentBasket.games.map(game => {
      if (game.id === id) return { ...game, priority, note };
      return game;
    });
    updateBasket({ ...currentBasket, games });
  }

  function removeGame(id) {
    if (!ready) return;

    const currentBasket = latestBasket.current;
    const games = currentBasket.games.filter(game => game.id !== id);
    updateBasket({ ...currentBasket, games });
  }

  function setBudget(budgetCents) {
    const currentBasket = latestBasket.current;
    if (!ready || currentBasket.budgetCents === budgetCents) return;

    updateBasket({ ...currentBasket, budgetCents });
  }

  function retrySave() {
    save(latestBasket.current);
  }

  return (
    <BasketContext.Provider value={{ ...basket, ready, error, addGame, editGame, removeGame, setBudget, retrySave }}>
      {children}
    </BasketContext.Provider>
  );
}

export function useBasket() {
  return useContext(BasketContext);
}
