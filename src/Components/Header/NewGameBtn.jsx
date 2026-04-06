import { useContext } from "react";
import { GameContext } from "../../GameContext";


const NewGameBtn = () => {

    const {resetGame}=useContext(GameContext)

    return (
        <div className="flex justify-center mt-3">
            <button 
            onClick={resetGame}
            className="border-2 my-3 px-2 rounded text-2xl cursor-pointer hover:-translate-y-1 transition-transform duration-200 active:text-[#ced2d2a0]">
                New Game
            </button>
        </div>
    );
};

export default NewGameBtn;
