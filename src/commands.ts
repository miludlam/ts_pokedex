import {commandCatch} from "./command_catch.js";
import {commandExit} from "./command_exit.js";
import {commandExplore} from "./command_explore.js";
import {commandHelp} from "./command_help.js";
import {commandInspect} from "./command_inspect.js";
import {commandMap, commandMapBack} from "./command_map.js";
import {commandPokedex} from "./command_pokedex.js";

import type {CLICommand} from "./state.js";

export function getCommands(): Record<string, CLICommand> {
    return {
        catch: {
            name: "catch",
            description: "",
            callback: commandCatch,
        },
        exit: {
            name: "exit",
            description: "Exit the Pokedex",
            callback: commandExit,
        },
        explore: {
            name: "explore",
            description: "Lists the Pokémon in a given area",
            callback: commandExplore,
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
        inspect: {
            name: "inspect",
            description: "",
            callback: commandInspect,
        },
        map: {
            name: "map",
            description: "Get the next page of locations",
            callback: commandMap,
        },
        mapb: {
            name: "mapb",
            description: "Get the previous page of locations",
            callback: commandMapBack,
        },
        pokedex: {
            name: "pokedex",
            description: "Lists the Pokémon in the Pokedex",
            callback: commandPokedex,
        }
    };
}
