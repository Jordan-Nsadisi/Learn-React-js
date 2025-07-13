import { useState } from "react"
import style from "./counter.module.css"

export const Counter = ({ initialCount }) => {

    const [count, setCount] = useState(initialCount)

    const increment = () => setCount(count + 1)

    const decrement = () => {
        setCount(count - 1)
    }

    const mult = () => setCount(count * count)

    const init = () => setCount(initialCount)
    // const init = () => setCount(count * 0)
    // const init = () => setCount(0)

    return (
        <div>
            <h1> Compteur : {count} </h1>

            <div className="flexCol">
                <button onClick={increment} > + </button>
                <button onClick={decrement} > - </button>
                <button onClick={mult} > x </button>
                <button onClick={init}> Réinitialiser {initialCount} </button>

            </div>
        </div>
    )
}