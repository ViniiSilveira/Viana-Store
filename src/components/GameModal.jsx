import "./GameModal.css";
import { X, Trophy, Users, Clock } from "lucide-react";

export function GameModal({ game, onClose}) {
    if (!game) return null;

    return(
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}>
                    <X />
                </button>

                <img src={game.Image} alt={game.title} className="modal-banner" />
                <p className={game.filter}>
                    {game.tittle}
                </p>

                <div className="modal-body">
                    <span className="modal-category">{game.category}</span>
                    
                    <div className="game-stats">
                        <div className="stat">
                            <span>Preço: R${game.preco}</span>
                        </div>
                    </div>

                    <button className="start-game-btn">Comprar</button>
                </div>
            </div>
        </div>
    );
}