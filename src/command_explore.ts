import type {State} from "./state.js";

export async function commandExplore(state: State, location: string) {
    const area = await state.pokeapi.fetchLocation(location);

    console.log(`Exploring ${location}...`);
    console.log("Found Pokemon:");
    for (const encounter of area.pokemon_encounters) {
        console.log(` - ${encounter.pokemon.name}`);
    }
}
