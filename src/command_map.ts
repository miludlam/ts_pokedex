import type {State} from "./state.js";

export async function commandMap(state: State) {
    const response = await state.pokeapi.fetchLocations(state.nextLocationsURL ?? undefined);
    state.nextLocationsURL = response.next;
    state.prevLocationsURL = response.previous;
    for (const result of response.results) {
        console.log(result.name);
    }
}

export async function commandMapBack(state: State) {
    if (state.prevLocationsURL == null) {
        console.log("you're on the first page");
        return;
    }
    const response = await state.pokeapi.fetchLocations(state.prevLocationsURL);
    state.nextLocationsURL = response.next;
    state.prevLocationsURL = response.previous;
    for (const result of response.results) {
        console.log(result.name);
    }
}
