import type { IPokemonData } from "../types/pokemon.type";

const API_URL = "https://tyradex.vercel.app/api/v1/pokemon";

export const fetchPokemonList = async (): Promise<IPokemonData[]> => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`Erreur HTTP : ${response.status}`);
    }
    const data: IPokemonData[] = await response.json();
    return data.filter((p) => p.pokedex_id !== 0); // Filtre les formes alternatives
  } catch (error) {
    console.error("Erreur dans fetchPokemonList:", error);
    throw error; // On relance l'erreur pour que le composant qui appelle puisse la gérer
  }
};