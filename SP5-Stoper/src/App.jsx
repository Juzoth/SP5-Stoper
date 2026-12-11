import { useState, useEffect, useRef } from 'react';
import 'bootstrap/dist/css/bootstrap.css';

function App() {

    const savedData = JSON.parse(
        localStorage.getItem('stopwatch') || 'null'
    );

    const [seconds, setSeconds] = useState(
        savedData?.seconds ?? 0
    );

    const [running, setRunning] = useState(false);

    const [laps, setLaps] = useState(
        savedData?.laps ?? []
    );

    const intervalRef = useRef(null);

    useEffect(() => {
        if (savedData !== null) {
            console.log(
                `Przywrócono: ${savedData.seconds} s, okrążeń: ${savedData.laps.length}`
            );
        }
    }, []);

    useEffect(() => {
        if (running) {
            intervalRef.current = setInterval(() => {
                setSeconds(prev => prev + 1);
            }, 1000);
        }

        return () => {
            clearInterval(intervalRef.current);
        };
    }, [running]);

    const saveData = (newSeconds, newLaps) => {
        const data = {
            seconds: newSeconds,
            laps: newLaps
        };

        localStorage.setItem(
            'stopwatch',
            JSON.stringify(data)
        );
    };

    const handleStart = () => {
        setRunning(true);
    };

    const handleStop = () => {
        setRunning(false);
        saveData(seconds, laps);
    };

    const handleReset = () => {
        setRunning(false);
        setSeconds(0);
        setLaps([]);
        saveData(0, []);
    };

    const handleLap = () => {
        const newLaps = [...laps, seconds];

        setLaps(newLaps);
        saveData(seconds, newLaps);

        console.log(newLaps);
    };

    const handleClearMemory = () => {
        localStorage.removeItem('stopwatch');

        setRunning(false);
        setSeconds(0);
        setLaps([]);

        console.log('Pamięć wyczyszczona');
    };

    return (
        <div className="container mt-5 text-center">
            <h2>Stoper</h2>

            <h1 className="display-1 my-4">
                {seconds} s
            </h1>

            <div
                className="btn-group mb-3"
                role="group"
            >
                <button
                    type="button"
                    className="btn btn-success"
                    onClick={handleStart}
                    disabled={running}
                >
                    Start
                </button>

                <button
                    type="button"
                    className="btn btn-danger"
                    onClick={handleStop}
                    disabled={!running}
                >
                    Stop
                </button>

                <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleReset}
                >
                    Reset
                </button>

                <button
                    type="button"
                    className="btn btn-info"
                    onClick={handleLap}
                    disabled={!running}
                >
                    Okrążenie
                </button>
            </div>

            <div>
                <ol className="list-group list-group-numbered mt-3">
                    {laps.map((lap, index) => (
                        <li
                            key={index}
                            className="list-group-item"
                        >
                            {lap} s
                        </li>
                    ))}
                </ol>
            </div>

            <button
                type="button"
                className="btn btn-outline-danger mt-3"
                onClick={handleClearMemory}
            >
                Wyczyść pamięć
            </button>
        </div>
    );
}

export default App;
