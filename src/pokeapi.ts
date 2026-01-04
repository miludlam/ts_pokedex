import {Cache} from "./pokecache.js";

export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";
    #cache: Cache;

    constructor(interval: number) {
        this.#cache = new Cache(interval);
    }

    async catchPokemon(pokemon: string) {
        const url = `${PokeAPI.baseURL}/pokemon/${pokemon}`;

        const response = await fetch(url);
        return (await response.json()) as Pokemon;
    }

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        const url = pageURL ?? `${PokeAPI.baseURL}/location-area`;

        // Check cache and return if cached
        const cached = this.#cache.get<ShallowLocations>(url);
        if (cached) {
            return cached;
        }

        // Fetch response from API and parse
        const response = await fetch(url);
        const data = (await response.json()) as ShallowLocations;

        // Add new data to cache
        this.#cache.add(url, data);

        return data;
    }

    async fetchLocation(locationName: string): Promise<Location> {
        const url = `${PokeAPI.baseURL}/location-area/${locationName}`;

        // Check cache and return if cached
        const cached = this.#cache.get<Location>(url);
        if (cached) {
            return cached;
        }

        // Fetch response from API and parse
        const response = await fetch(url);

        // Handle invalid location
        if (response.status !== 200) {
            throw new Error(`Could not fetch location ${locationName}`);
        }

        const data = (await response.json()) as Location;
        // Add new data to cache
        this.#cache.add(url, data);

        return data;
    }
}

export type ShallowLocations = {
    count: number;
    next: string | null;
    previous: string | null;
    results: { name: string, url: string }[];
};

export type Location = {
    name: string;
    id: number;
    pokemon_encounters: {
        pokemon: { name: string }
    }[];
};

export type Pokemon = {
    name: string;
    id: number;
    base_experience: number;
    height: number;
    weight: number;
    stats: {
        base_stat: number;
        stat: {
            name: string;
        }
    }[];
    types: {
        type: {
            name: string;
        }
    }[];
}
