import { useState } from "react"
import { Counter } from "./counter"
import '../../App.css'

export const Parent = () => {

    const [initialCount, setInitialCount] = useState(0)

    const handleChangeInitialCount = () => {
        const newInitialCount = Math.floor(Math.random() * 100) //gènère aleatoirement un chiffre entre 0 à 99
        setInitialCount(newInitialCount)
    }

    return (
        <div>
            <Counter initialCount={initialCount} />
            <button
                className="buttonInit"
                onClick={handleChangeInitialCount}
            >
                Changer la valeur initial
            </button>

            <Counter initialCount={999} />
        </div>
    )
}