async function getPokemon() {
    try {
        const response = await fetch(
            'https://pokeapi.co/api/v2/pokemon?limit=151&offset=0'
        );

        if (!response.ok) {
            throw new Error('Could not fetch Pokémon');
        }

        const data = await response.json();

        return data.results;

    } catch (error) {
        console.error(error);
        return [];
    }
}

async function getPokemonDetails(url) {
    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error('Could not fetch Pokémon details');
        }

        const data = await response.json();

        return data;

    } catch (error) {
        console.error(error);
        return null;
    }
}

export { getPokemon, getPokemonDetails };