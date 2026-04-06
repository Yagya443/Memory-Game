import { createContext, useState } from "react";

export const GameContext = createContext();


const shuffleArray = (array) => {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
};


const GameProvider = ({ children }) => {
    const cardVal = [
        "🍇",
        "🍈",
        "🍉",
        "🍅",
        "🥕",
        "🍆",
        "🍌",
        "🍒",
        "🍇",
        "🍈",
        "🍉",
        "🍅",
        "🥕",
        "🍆",
        "🍌",
        "🍒",
    ];

    const [score, setScore] = useState(0);
    const [flipped, setFlipped] = useState([]);
    const [matched, setMatched] = useState([]);
    const [moves, setMoves] = useState(0);
    const [cards, setCards] = useState(() => shuffleArray(cardVal));

    const resetGame = () => {
        setScore(0);
        setMoves(0);
        setCards(shuffleArray(cardVal));
        setFlipped([]);
        setMatched([]);
    };

    const handleFlip = (idx) => {

        if (flipped.includes(idx)) {
            setFlipped(flipped.filter((i) => i !== idx));
            return;
        }

        let updatedFlipped = [...flipped, idx];

        if (updatedFlipped.length === 2) {
            const [first, second] = updatedFlipped;
            if (cards[first] === cards[second]) {
                setMatched([...matched, first, second]);
                setScore(score + 1);
            } else {
                setTimeout(() => {
                    setFlipped([]);
                }, 800);
            }
        }

        if (updatedFlipped.length > 2) {
            updatedFlipped = [idx];
        }

        setFlipped(updatedFlipped);
        setMoves(moves + 1);
    };

    return (
        <GameContext.Provider
            value={{
                score,
                moves,
                cards,
                setCards,
                resetGame,
                cardVal,
                flipped,
                setFlipped,
                handleFlip,
                matched,
            }}
        >
            {children}
        </GameContext.Provider>
    );
};

export default GameProvider;
