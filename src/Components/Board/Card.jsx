import { useContext } from "react";
import { GameContext } from "../../GameContext";

const Card = ({ card, onClick, idx }) => {
    const { flipped, matched } = useContext(GameContext);

    let isVisible = flipped.includes(idx) || matched.includes(idx);

    return (
        <div
            onClick={onClick}
            className="individual-card w-20 h-20 flex items-center justify-center text-3xl border-2 rounded-lg cursor-pointer hover:scale-105 transition bg-[#0f172a] text-white"
        >
            {!isVisible ? "?" : card}
        </div>
    );
};

export default Card;
