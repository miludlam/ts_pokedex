import {createInterface, type Interface} from "readline";
import {getCommands} from "./commands.js";
import {PokeAPI, Pokemon} from "./pokeapi.js";

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
    readline: Interface;
    pokeapi: PokeAPI;
    pokedex: Record<string, Pokemon>;
    nextLocationsURL: string | null;
    prevLocationsURL: string | null;
    commands: Record<string, CLICommand>;
};

export function initState() {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "pokedex > ",
    });

    return {
        readline: rl,
        pokeapi: new PokeAPI(10000),
        pokedex: {},
        nextLocationsURL: null,
        prevLocationsURL: null,
        commands: getCommands(),
    };
}
