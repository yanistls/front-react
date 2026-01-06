import React from 'react';
import { type ITrainer } from '../types/trainer.type';

interface TrainerListProps {
    trainers: ITrainer[];
    onSelectTrainer: (trainer: ITrainer) => void;
    activeTrainer: ITrainer | null;
}

const TrainerList: React.FC<TrainerListProps> = ({ trainers, onSelectTrainer, activeTrainer }) => {
    return (
        <div className="card">
            <h3>Choisissez un dresseur</h3>
            {trainers.map((trainer) => {
                const isActive = activeTrainer?.name === trainer.name;
                const buttonStyle = {
                    backgroundColor: isActive ? '#c7283d' : '',
                    color: isActive ? 'white' : '',
                    border: isActive ? '2px solid white' : '',
                };

                return (
                    <button key={trainer.name} onClick={() => onSelectTrainer(trainer)} style={buttonStyle}>
                        {trainer.name} {trainer.starter !== 0 ? `(Starter: #${trainer.starter})` : ''}
                    </button>
                );
            })}
        </div>
    );
};

export default TrainerList;