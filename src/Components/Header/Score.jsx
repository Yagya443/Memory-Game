import { useContext, useEffect } from "react";
import { GameContext } from "../../GameContext";
import NewGame from "../NewGame";

const Score = () => {
    const { moves, score, resetGame } = useContext(GameContext);


    useEffect(() => {
        if (score === 8) {
            setTimeout(() => {
                resetGame();
            }, 1500);
        }
    }, [score]);

    return (
        <>
            <div className="flex gap-8 justify-center">
                <div className="flex gap-2 items-center">
                    <span>Score:</span>
                    <span className="text-blue-500 font-semibold text-xl">
                        {score}
                    </span>
                </div>
                <div className="flex gap-2 items-center">
                    <span>Moves:</span>
                    <span className="text-blue-500 font-semibold text-xl">
                        {Math.floor(moves/2)}
                    </span>
                </div>
            </div>
        </>
    );
};

export default Score;
