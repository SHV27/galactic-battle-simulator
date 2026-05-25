const calculateCharacterScore = (character) => {
  const mass = parseFloat(character.mass) || 50;
  const height = parseFloat(character.height) || 170;
  const filmCount = character.films.length;
  const shipCount = character.starships.length;
  const vehicleCount = character.vehicles.length;

  const strength = Math.min(mass / 2, 100);
  const agility = Math.max(0, 100 - (height - 150) / 2);
  const experience = Math.min(filmCount * 14, 100);
  const pilotSkill = Math.min((shipCount + vehicleCount) * 15, 100);

  return (strength * 0.25) + (agility * 0.20) + (experience * 0.40) + (pilotSkill * 0.15);
};

const calculateShipScore = (ship) => {
  const mglt = parseFloat(ship.MGLT) || 30;
  const length = parseFloat(ship.length.replace(',', '')) || 100;
  const hyperdrive = parseFloat(ship.hyperdrive_rating) || 3.0;
  const crew = parseFloat(String(ship.crew).replace(/,/g, '')) || 10;
  const filmCount = ship.films.length;

  const hyperdriveScore = Math.max(0, 100 - (hyperdrive * 12));
  const speedScore = Math.min(mglt / 1.5, 100);
  const sizeScore = Math.min(Math.log(length + 1) * 15, 100);
  const crewScore = Math.min(Math.log(crew + 1) * 10, 100);
  const battleExp = Math.min(filmCount * 16, 100);

  return (speedScore * 0.35) + (hyperdriveScore * 0.25) + (sizeScore * 0.20) + (crewScore * 0.10) + (battleExp * 0.10);
};

const charAttackPhrases = [
  ['strikes with precision', 'takes'],
  ['unleashes a Force push', 'absorbs'],
  ['delivers a devastating blow', 'suffers'],
  ['executes a lightsaber flurry', 'receives'],
  ['channels the dark side', 'is hit for'],
  ['moves with blinding speed', 'takes'],
];

const shipAttackPhrases = [
  ['fires a spread of proton torpedoes', 'takes hull damage of'],
  ['executes a hyperjump feint and unloads ion cannons', 'suffers'],
  ['locks on with targeting computers', 'takes a direct hit of'],
  ['deploys evasive maneuver and fires', 'absorbs'],
  ['breaches shields with a tractor beam pull', 'takes'],
  ['launches an ion cannon burst', 'takes systems damage of'],
];

export const getCommentary = (roundData, fighter1Name, fighter2Name, mode) => {
  const { round, dmgDealtBy1, dmgDealtBy2, roundWinner } = roundData;
  const phrases = mode === 'people' ? charAttackPhrases : shipAttackPhrases;
  const [attack1, damage1] = phrases[Math.floor(Math.random() * phrases.length)];
  const [attack2, damage2] = phrases[Math.floor(Math.random() * phrases.length)];

  const roundLabel = round === 3 ? 'Final Round' : `Round ${round}`;
  const winner = roundWinner;
  const closingLine = round === 3
    ? (winner === fighter1Name ? `"${fighter1Name} stands victorious!"` : `"${fighter2Name} claims the galaxy!"`)
    : '';

  return [
    `[RND-${round}] ► ${roundLabel}: ${fighter1Name} ${attack1}! ${fighter2Name} ${damage1} ${dmgDealtBy1} damage!`,
    `[RND-${round}] ► ${fighter2Name} ${attack2}! ${fighter1Name} ${damage2} ${dmgDealtBy2} damage!`,
    closingLine ? `[RND-${round}] ► ${closingLine}` : null,
  ].filter(Boolean);
};

export const simulateBattle = (fighter1, fighter2, mode) => {
  const score1 = mode === 'people' ? calculateCharacterScore(fighter1) : calculateShipScore(fighter1);
  const score2 = mode === 'people' ? calculateCharacterScore(fighter2) : calculateShipScore(fighter2);

  let hp1 = 100, hp2 = 100;
  const rounds = [];

  for (let i = 1; i <= 3; i++) {
    const roll1 = score1 * (0.7 + Math.random() * 0.6);
    const roll2 = score2 * (0.7 + Math.random() * 0.6);

    const dmg1 = Math.round((roll1 / (roll1 + roll2)) * 45);
    const dmg2 = Math.round((roll2 / (roll1 + roll2)) * 45);

    hp1 = Math.max(0, hp1 - dmg2);
    hp2 = Math.max(0, hp2 - dmg1);

    rounds.push({
      round: i,
      hp1,
      hp2,
      dmgDealtBy1: dmg1,
      dmgDealtBy2: dmg2,
      roundWinner: dmg1 > dmg2 ? fighter1.name : fighter2.name,
    });
  }

  const overallWinner = hp1 > hp2 ? fighter1 : fighter2;
  return {
    rounds,
    hp1Final: hp1,
    hp2Final: hp2,
    winner: overallWinner,
    score1: Math.round(score1),
    score2: Math.round(score2),
  };
};

export { calculateCharacterScore, calculateShipScore };
