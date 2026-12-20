import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState } from 'react';
import {
  calculateTeamScore,
  TEAM_CAPACITY,
  WEIGHTED_STAT,
} from '../utils/teamRules';

const TEAM_STORAGE_KEY = '@kahraman_takim_kurucu_team_v1';

const TeamContext = createContext(null);

export function TeamProvider({ children }) {
  const [team, setTeam] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Uygulama acilisinda kayitli takimi AsyncStorage'dan yukle
  useEffect(() => {
    async function loadTeam() {
      try {
        const saved = await AsyncStorage.getItem(TEAM_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            setTeam(parsed.slice(0, TEAM_CAPACITY));
          }
        }
      } catch (err) {
        console.warn('Takim verisi okunamadi:', err);
      } finally {
        setIsLoaded(true);
      }
    }

    loadTeam();
  }, []);

  // Takim degistiginde AsyncStorage'a kaydet
  useEffect(() => {
    if (!isLoaded) {
      return;
    }

    async function saveTeam() {
      try {
        await AsyncStorage.setItem(TEAM_STORAGE_KEY, JSON.stringify(team));
      } catch (err) {
        console.warn('Takim verisi kaydedilemedi:', err);
      }
    }

    saveTeam();
  }, [team, isLoaded]);

  function isInTeam(id) {
    return team.some((member) => String(member.id) === String(id));
  }

  const isTeamFull = team.length >= TEAM_CAPACITY;
  const teamScore = calculateTeamScore(team);

  function addToTeam(character) {
    if (!character) {
      return false;
    }
    if (isInTeam(character.id)) {
      return false;
    }
    if (team.length >= TEAM_CAPACITY) {
      return false;
    }

    setTeam((prev) => {
      if (
        prev.length >= TEAM_CAPACITY ||
        prev.some((member) => String(member.id) === String(character.id))
      ) {
        return prev;
      }
      return [...prev, character];
    });
    return true;
  }

  function removeFromTeam(id) {
    setTeam((prev) => prev.filter((member) => String(member.id) !== String(id)));
  }

  return (
    <TeamContext.Provider
      value={{
        team,
        isLoaded,
        isTeamFull,
        teamScore,
        teamCapacity: TEAM_CAPACITY,
        weightedStat: WEIGHTED_STAT,
        isInTeam,
        addToTeam,
        removeFromTeam,
      }}
    >
      {children}
    </TeamContext.Provider>
  );
}

export function useTeam() {
  const context = useContext(TeamContext);
  if (!context) {
    throw new Error('useTeam, TeamProvider icinde kullanilmalidir.');
  }
  return context;
}
