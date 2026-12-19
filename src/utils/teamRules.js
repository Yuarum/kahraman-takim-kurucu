// Ogrenci numarasi 24100011029 -> son hane 9 (8-9 grubu)
export const STUDENT_NUMBER = '24100011029';
export const TEAM_CAPACITY = 4;
export const WEIGHTED_STAT = 'power';

export const STAT_KEYS = ['power', 'defense', 'magic', 'speed'];

export const STAT_LABELS = {
  power: 'Power',
  defense: 'Defense',
  magic: 'Magic',
  speed: 'Speed',
};

export function getCharacterStats(character) {
  const source = character?.stats || character || {};
  return {
    power: Number(source.power) || 0,
    defense: Number(source.defense) || 0,
    magic: Number(source.magic) || 0,
    speed: Number(source.speed) || 0,
  };
}

export function calculateTeamScore(team) {
  if (!Array.isArray(team) || team.length === 0) {
    return 0;
  }

  let totalAllStats = 0;
  let totalWeightedStat = 0;

  for (const member of team) {
    const stats = getCharacterStats(member);
    totalAllStats += stats.power + stats.defense + stats.magic + stats.speed;
    totalWeightedStat += stats[WEIGHTED_STAT] || 0;
  }

  return totalAllStats + totalWeightedStat;
}
