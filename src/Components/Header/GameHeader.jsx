import NewGame from "../NewGame";
import NewGameBtn from "./NewGameBtn";
import Score from "./Score";

const GameHeader = () => {
    return (
        <div className=" bg-[#13305a] text-[#ced2d2] px-4 py-2 rounded-lg">
            <h1 className="text-4xl py-2 px-6 rounded-lg">
            Memory Game
        </h1>
            {/* < NewGame /> */}
            <Score />
            <NewGameBtn />
        </div>
    );
};

export default GameHeader;
