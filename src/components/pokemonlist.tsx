import { useEffect, useState } from "react";
import type { IPokemonData } from "../types/pokemon.type";
import type { ITrainer } from "../types/trainer.type";
import { fetchPokemonList } from "./pokemon.service";

interface PokemonListProps {
  activeTrainer: ITrainer | null;
  onSelectStarter: (pokemonId: number) => void;
}

// Pour rendre les cartes plus jolies, on associe une couleur à chaque type de Pokémon.
const typeColors: { [key: string]: string } = {
  Normal: '#A8A878',
  Feu: '#F08030',
  Eau: '#6890F0',
  Plante: '#78C850',
  Électrik: '#F8D030',
  Glace: '#98D8D8',
  Combat: '#C03028',
  Poison: '#A040A0',
  Sol: '#E0C068',
  Vol: '#A890F0',
  Psy: '#F85888',
  Insecte: '#A8B820',
  Roche: '#B8A038',
  Spectre: '#705898',
  Dragon: '#7038F8',
  Acier: '#B8B8D0',
  Ténèbres: '#705848',
  Fée: '#F7B5C2',
};

// Composant "squelette" pour une meilleure expérience de chargement (UX)
// Il imite la forme de la carte Pokémon finale.
const PokemonCardSkeleton = () => {
  const cardStyle: React.CSSProperties = {
    background: 'linear-gradient(110deg, #ececec 8%, #f5f5f5 18%, #ececec 33%)',
    borderRadius: '15px',
    width: '160px',
    height: '221px', // Hauteur approximative de la carte finale
    backgroundSize: '200% 100%',
    // L'animation 'shine' est définie plus bas dans le composant principal
    animation: '1.5s shine linear infinite',
  };
  return <div style={cardStyle} />;
};

export default function BasicPokemonList({ activeTrainer, onSelectStarter }: PokemonListProps) {
  const [data, setData] = useState<IPokemonData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const pokemonData = await fetchPokemonList();
        setData(pokemonData);
      } catch (err) {
        if (err instanceof Error) {
          setError(`Impossible de charger les Pokémon : ${err.message}`);
        } else {
          setError("Une erreur inattendue est survenue.");
        }
      } finally {
        setIsLoading(false);
      }
    })();
  }, []); // Le tableau vide est correct, on ne veut charger les données qu'une seule fois.

  if (isLoading) {
    return (
      <div>
        {/* On injecte l'animation directement dans le DOM pour qu'elle soit disponible pour les squelettes. */}
        <style>{`
          @keyframes shine {
            to {
              background-position-x: -200%;
            }
          }`}</style>
        <h1>Liste des Pokémon (1ère Génération)</h1>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', justifyContent: 'center', padding: '1rem' }}>
          {Array.from({ length: 12 }).map((_, index) => (
            <PokemonCardSkeleton key={index} />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return <div style={{ color: 'red', fontWeight: 'bold' }}>{error}</div>;
  }

  return (
    <div>
      <h1>Liste des Pokémon (1ère Génération)</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', justifyContent: 'center', padding: '1rem' }}>
        {data.slice(0, 151).map((pokemon) => {
          // La carte est mise en évidence si c'est le starter du dresseur actif
          const isStarter = pokemon.pokedex_id === activeTrainer?.starter;
          const isDracolosse = pokemon.pokedex_id === 149; // ID de Dracolosse

          const spriteUrl = (isDracolosse && pokemon.sprites.shiny) ? pokemon.sprites.shiny : pokemon.sprites.regular;
          
          const primaryType = pokemon.types[0]?.name;
          const secondaryType = pokemon.types[1]?.name;
          const color1 = primaryType ? typeColors[primaryType] : '#A8A878';
          const color2 = secondaryType ? typeColors[secondaryType] : color1;

          const cardStyle: React.CSSProperties = {
            background: `linear-gradient(145deg, ${color1}, ${color2})`,
            color: 'white',
            borderRadius: '15px',
            padding: '1.5rem 1rem',
            textAlign: 'center' as const,
            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            transform: 'scale(1)',
            border: '3px solid transparent',
            width: '160px',
            cursor: activeTrainer ? 'pointer' : 'default', // Change le curseur en mode sélection
          };

          // Style créatif spécial pour Dracolosse
          if (isDracolosse) {
            cardStyle.background = 'linear-gradient(145deg, #78C850, #A890F0)'; // Dégradé spécial shiny (vert/violet)
            cardStyle.boxShadow = '0 0 25px #78C850'; // Aura verdâtre
          }

          // Le style du starter s'applique par-dessus et a la priorité
          if (isStarter) {
            cardStyle.transform = 'scale(1.08)';
            cardStyle.border = '3px solid white';
          }

          return (
            <div
              key={pokemon.pokedex_id}
              style={cardStyle}
              onClick={() => activeTrainer && onSelectStarter(pokemon.pokedex_id)}
            >
              {spriteUrl && (
                <img src={spriteUrl} alt={pokemon.name.fr} style={{ width: '120px', height: '120px', marginTop: '-40px' }} />
              )}
              <p style={{ margin: 0, color: 'rgba(255, 255, 255, 0.7)', fontWeight: 'bold' }}>
                #{String(pokemon.pokedex_id).padStart(3, '0')}
              </p>
              <h3 style={{ margin: '0.25rem 0 0.5rem 0', textTransform: 'capitalize', textShadow: '1px 1px 3px rgba(0,0,0,0.4)' }}>
                {pokemon.name.fr} {isStarter ? '⭐' : ''}
              </h3>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '5px' }}>
                {pokemon.types.map((type) => (
                  <span key={type.name} style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                    padding: '3px 10px',
                    borderRadius: '12px',
                    fontSize: '0.8em',
                    fontWeight: 'bold',
                  }}>
                    {type.name}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}