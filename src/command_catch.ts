import type {State} from "./state.js";

const SMALL = 100;
const MEDIUM = 150;
const SMALL_CHANCE = .70;
const MEDIUM_CHANCE = .45;
const LARGE_CHANCE = .20;

export async function commandCatch(state: State, name: string) {
    console.log(`Throwing a Pokeball at ${name}...`);
    const pokemon = await state.pokeapi.catchPokemon(name);

    const roll = Math.random()
    let success;

    if (pokemon.base_experience < SMALL) {
        success = roll >= 1 - SMALL_CHANCE;
    } else if (pokemon.base_experience < MEDIUM) {
        success = roll >= 1 - MEDIUM_CHANCE;
    } else {
        success = roll >= 1 - LARGE_CHANCE;
    }

    if (success) {
        state.pokedex[pokemon.name] = pokemon;
        console.log(`${name} was caught!`);
    } else {
        console.log(`${name} escaped!`);
    }
}
