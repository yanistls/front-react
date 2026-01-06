import { useState, useEffect } from 'react';
import './App.css'
import { type ITrainer} from './types/trainer.type';
import TrainerList from './components/componenttrainer';
import BasicPokemonList from './components/pokemonlist';

function App() {
  // On initialise les dresseurs sans starter (ID 0)
  const initialTrainers: ITrainer[] = [
    { name: 'Sacha', starter: 0 },
    { name: 'Pierre', starter: 0 },
    { name: 'Ondine', starter: 0 },
  ];

  // L'état des dresseurs pour pouvoir modifier leurs starters
  const [trainers, setTrainers] = useState<ITrainer[]>(initialTrainers);
  // L'état pour savoir quel dresseur est en train de choisir son starter
  const [activeTrainer, setActiveTrainer] = useState<ITrainer | null>(null);

  // Fonction pour gérer la sélection d'un starter pour le dresseur actif
  const handleSelectStarter = (pokemonId: number) => {
    if (!activeTrainer) return; // Sécurité, ne rien faire si aucun dresseur n'est actif

    // On met à jour la liste des dresseurs
    setTrainers(currentTrainers =>
      currentTrainers.map(trainer =>
        trainer.name === activeTrainer.name
          ? { ...trainer, starter: pokemonId } // On met à jour le starter du bon dresseur
          : trainer
      )
    );

    // On désactive le mode sélection
    setActiveTrainer(null);
  };

  // Affiche un résumé des choix
  const summary = trainers
    .filter(t => t.starter !== 0)
    .map(t => `${t.name} a choisi le starter #${t.starter}`)
    .join(' | ');

  return (
    <>
      <h1>Choix du Dresseur et du Starter</h1>

      <TrainerList
        trainers={initialTrainers}
        onSelectTrainer={setActiveTrainer}
        activeTrainer={activeTrainer}
      />

      <p style={{ fontWeight: 'bold', minHeight: '1.5em', fontStyle: 'italic', color: '#c7283d' }}>
        {activeTrainer
          ? `Choisissez un starter pour ${activeTrainer.name}...`
          : 'Sélectionnez un dresseur pour lui assigner un starter.'}
      </p>

      <BasicPokemonList
        activeTrainer={activeTrainer}
        onSelectStarter={handleSelectStarter}
      />

      <hr />
      <h2>Récapitulatif</h2>
      <p>{summary || 'Aucun starter n\'a encore été choisi.'}</p>
    </>
  )
}

export default App;
