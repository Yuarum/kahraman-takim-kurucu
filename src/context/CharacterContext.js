import { createContext, useContext, useEffect, useState } from 'react';
import { API_URL } from '../constants/api';

const CharacterContext = createContext(null);

export function CharacterProvider({ children }) {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function fetchCharacters() {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`Sunucu hatasi: ${response.status}`);
      }

      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error('Beklenmeyen veri formati alindi.');
      }

      setCharacters(data);
    } catch (err) {
      setError(err.message || 'Karakter verileri yuklenemedi.');
    } finally {
      setLoading(false);
    }
  }

  // Veri uygulama acilisinda yalnizca bir kez cekilir
  useEffect(() => {
    fetchCharacters();
  }, []);

  function getCharacterById(id) {
    return characters.find((item) => String(item.id) === String(id)) || null;
  }

  return (
    <CharacterContext.Provider
      value={{
        characters,
        loading,
        error,
        reloadCharacters: fetchCharacters,
        getCharacterById,
      }}
    >
      {children}
    </CharacterContext.Provider>
  );
}

export function useCharacters() {
  const context = useContext(CharacterContext);
  if (!context) {
    throw new Error('useCharacters, CharacterProvider icinde kullanilmalidir.');
  }
  return context;
}
