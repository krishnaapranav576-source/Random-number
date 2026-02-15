import React, { useState } from "react";
import "./random-number.css";

function RandomNumber() {
    const [number, setNumber] = useState(null)
    const generateNumber = () => {
        const random = Math.floor(Math.random() * 100) + 1
        setNumber(random)
    }

    return (
        <div className="random-container">
            <h1>Random Number Generator</h1>
            {number === null ? (
                <p className="message">No number generated yet</p>
            ) : (
                <h2 className="number">{number}</h2>
            )}

            <button onClick={generateNumber}>
                Generate Random Number
            </button>
        </div>
    )
}

export default RandomNumber