import "./App.css";
import CardGrid from "./Components/Board/CardGrid";
import GameHeader from "./Components/Header/GameHeader";
import GameProvider from "./GameContext";

function App() {
    return (
        <GameProvider>
            <div className="flex items-center justify-center flex-col gap-8 min-h-screen bg-black">
                <GameHeader />
                <CardGrid />
            </div>
        </GameProvider>
    );
}

export default App;
