import { customPokeAPI } from "./src/custom_poke_API.js";

const main = (port) => {
  Deno.serve({ port }, customPokeAPI);
};

main(8000);
