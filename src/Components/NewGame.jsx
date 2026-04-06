import { useEffect, useState } from "react";

const NewGame = () => {
    const [exit, setExit] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setExit(true);
        }, 1500);

        return () => clearTimeout(timer);
    }, []);

    return (
        <div
            className={`fixed inset-0 bg-blue-900 flex justify-center items-center
            transition-transform duration-700 ease-in-out
            ${exit ? "-translate-y-full" : "translate-y-0"}`}
        >
            <h1 className="text-9xl text-white font-semibold">New Game</h1>
        </div>
    );
};

export default NewGame;
