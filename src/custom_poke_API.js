import { extractPokeInfo } from "./extractPokemonInfo.js";

export const parseRequestBodyBasedOnType = async (request) => {
  const contentType = request.headers.get("Content-Type");
  const requestBody = await request.text();

  if (contentType === "application/json") {
    return JSON.parse(requestBody);
  }
};

const getPokemonInfo = async (pokemonInfo) => {
  const url =`https://pokeapi.co/api/v2/pokemon/${pokemonInfo.pokeName}`;
  const entirePokemonData = await fetch(url).then((content) => content.json());
  return entirePokemonData;
}

const composePokemonCustomInfo = async (pokemonInfo) => {
  const pokemonData = await getPokemonInfo(pokemonInfo);
  const extractedPokemonInfo = extractPokeInfo(pokemonData);
  return extractedPokemonInfo;
};

export const customPokeApiHandler = async (request) => {
  const requestedPokemonInfo = await parseRequestBodyBasedOnType(request);

  const pokemonInfo = await composePokemonCustomInfo(requestedPokemonInfo);
  
  const responesBody = JSON.stringify(pokemonInfo)
  return new Response(responesBody, {
    headers: {
      "Content-Type": "application/json",
    },
  });
};
