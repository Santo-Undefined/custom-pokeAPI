import { describe, it } from "@std/testing/bdd";
import { assertEquals } from "@std/assert";
import {
  customPokeApiHandler,
  parseRequestBodyBasedOnType,
} from "./custom_poke_API.js";

describe("requestParser to get the pokemone info", () => {
  it("parseRequestIntoJson", async () => {
    const request = new Request("https://localhost", {
      method: "POST",
      body: JSON.stringify({ pokeName: "ditto" }),
      headers: {
        "Content-Type": "application/json",
      },
    });

    const pokeInfo = await parseRequestBodyBasedOnType(request);
    assertEquals(pokeInfo, { pokeName: "ditto" });
  });
});

describe("customPokeApiHandler", () => {
  it("retuns the custom details", async () => {
    const request = new Request("https://localhost", {
      method: "POST",
      body: JSON.stringify({ pokeName: "ditto" }),
      headers: {
        "Content-Type": "application/json",
      },
    });

    const response = await customPokeApiHandler(request);

    assertEquals(response.headers.get("Content-Type"), "application/json");
    assertEquals(response.status, 200);
  });
});
