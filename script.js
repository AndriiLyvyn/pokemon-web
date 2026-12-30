import { getPokemon, getPokemonDetails } from "./PokemonAPI.js";

// HTML elements
const pokemonList = document.getElementById("pokemonList");

const pagination = document.getElementById("pagination");

const searchInput = document.getElementById("pokemonFilter");

const searchButton = document.getElementById("btnFilter");

const noResults = document.getElementById("noResults");

let allPokemon = [];

let filteredPokemon = [];

let currentPage = 1;

const pokemonPerPage = 18;

// Create Pokémon card
function pokemonCard(pokemon) {
  const list = document.createElement("li");

  // Pokémon image
  const img = document.createElement("img");

  img.src = pokemon.sprites.front_default;

  img.alt = pokemon.name;

  // Pokémon name
  const name = document.createElement("h3");

  name.textContent = pokemon.name;

  list.appendChild(img);

  list.appendChild(name);

  pokemonList.appendChild(list);
}

function displayPokemon() {
  pokemonList.innerHTML = "";

  const start = (currentPage - 1) * pokemonPerPage;

  const end = start + pokemonPerPage;

  const currentPokemon = filteredPokemon.slice(start, end);

  currentPokemon.forEach(pokemonCard);

  createPagination();
}

function createPagination() {
  pagination.innerHTML = "";

  const totalPages = Math.ceil(filteredPokemon.length / pokemonPerPage);

  const previous = document.createElement("button");

  previous.textContent = "Previous";

  previous.disabled = currentPage === 1 || totalPages === 0;

  previous.addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage--;

      displayPokemon();
    }
  });

  pagination.appendChild(previous);

  // Page number buttons
  for (let i = 1; i <= totalPages; i++) {
    const button = document.createElement("button");

    button.textContent = i;
    if (i === currentPage) {
      button.classList.add("active");
    }

    button.addEventListener("click", () => {
      currentPage = i;

      displayPokemon();
    });

    pagination.appendChild(button);
  }
  const next = document.createElement("button");

  next.textContent = "Next";

  next.disabled = currentPage === totalPages || totalPages === 0;

  next.addEventListener("click", () => {
    if (currentPage < totalPages) {
      currentPage++;
      displayPokemon();
    }
  });

  pagination.appendChild(next);
}

// Search Pokémon
function filterPokemon() {
  const searchValue = searchInput.value.toLowerCase().trim();
  filteredPokemon = allPokemon.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(searchValue),
  );
  if (filteredPokemon.length === 0) {
    noResults.textContent = "Sorry! No Pokémon found. Please try another name.";
  } else {
    noResults.textContent = "";
  }
  currentPage = 1;

  displayPokemon();
}

searchButton.addEventListener("click", filterPokemon);

searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    filterPokemon();
  }
});

// Fetch Pokémon from API
async function init() {
  const pokemon = await getPokemon();

  const details = await Promise.all(
    pokemon.map((poke) => getPokemonDetails(poke.url)),
  );

  allPokemon = details.filter(Boolean);

  filteredPokemon = [...allPokemon];

  displayPokemon();
}

init();
