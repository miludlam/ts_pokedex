import type {State} from "./state.js";

export async function commandPokedex(state: State) {
    if (Object.keys(state.pokedex).length === 0) {
        console.log("No pokemon found.");
        return;
    }

    for (const key of Object.keys(state.pokedex)) {
        console.log(` - ${key}`)
    }
}
