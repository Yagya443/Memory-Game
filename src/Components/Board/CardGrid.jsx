import { useContext } from "react";
import { GameContext } from "../../GameContext";
import Card from "./Card";

const CardGrid = () => {
    const { cards,handleFlip } = useContext(GameContext);

    return (
        <div className="card-grid grid grid-cols-4 gap-4 w-96 h-96 place-items-center">
            {cards.map((card, idx) => (
                <Card key={idx} 
                    card={card}
                    idx={idx}
                    onClick={()=>handleFlip(idx)}
                    />
            ))}
        </div>
    );
};

export default CardGrid;
