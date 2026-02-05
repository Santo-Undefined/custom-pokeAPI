const getPokeTypes = (types) => {
  const pokeTypes = [];
  types.forEach((type) => {
    pokeTypes.push(type.type.name);
  });
  return pokeTypes;
};

const getPokeAbilities = (abilities) => {
  const pokeAbilities = [];
  abilities.forEach((ability) => {
    pokeAbilities.push(ability.ability.name);
  });
  return pokeAbilities;
};

const getPokeMoves = (moves) => {
  const pokeMoves = [];
  moves.forEach((move) => {
    pokeMoves.push(move.move.name);
  });
  return pokeMoves;
};

const getPokeStats = (stats) => {
  const pokeStats = [];
  stats.forEach((stat) => {
    pokeStats.push(`${stat.stat.name}:${stat.base_stat}`);
  });
  return pokeStats;
};

export const extractPokeInfo = (pokeDataJSON) => {
  const pokeData = pokeDataJSON;
  const pokeInfo = {};
  pokeInfo.id = pokeData.id;
  pokeInfo.name = pokeData.name;
  pokeInfo.image = pokeData.sprites.other["official-artwork"].front_default;
  pokeInfo.types = getPokeTypes(pokeData.types);
  pokeInfo.abilities = getPokeAbilities(pokeData.abilities);
  pokeInfo.moves = getPokeMoves(pokeData.moves);
  pokeInfo.stats = getPokeStats(pokeData.stats);
  pokeInfo.height = `${pokeData.height} mtr(s)`;
  pokeInfo.weight = `${pokeData.weight} KG(s)`;
  // console.log(pokeInfo);
  return pokeInfo;
};
