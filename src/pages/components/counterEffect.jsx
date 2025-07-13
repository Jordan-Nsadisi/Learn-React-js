import { useEffect, useState } from "react"
import style from "./counterEffect.module.css"


export const CounterEffect = () => {

    const [count, setCount] = useState(0)

    const [isRunning, setIsRunning] = useState(false)
    console.log("isRunning :", isRunning);


    // useEffect(() => {
    //     console.log("Le composant est monté");

    //     return () => {
    //         console.log("Le composant à été démonter")
    //     }
    // }, [count])

    useEffect(() => {
        let interval;

        if (isRunning) {
            //Démare (Montage) l'incrementation à chaque seconde (1000 ms)
            interval = setInterval(() => {
                // console.log("time")

                setCount((prevCount) => prevCount + 1)
            }, 1000)
            console.log("Minuteur démarré");
        }

        // demontage
        return () => {
            //Arrête l'interval (Démontage)
            clearInterval(interval)
            console.log("Minuteur démonté");
        }

    }, [isRunning])

    const toggleCounter = () => {
        setIsRunning(!isRunning)
    }

    const reset = () => {
        setCount(0)
        setIsRunning(false)
    }

    //fonction de formatage du temps en MM:SS
    const formatTime = () => {
        // Calcule le nombre de minutes entières dans le compteur
        const minutes = Math.floor(count / 60);

        // Calcule le nombre de secondes restantes après avoir retiré les minutes
        const remainingSeconds = count % 60;

        // const remainingMiliSeconds = count / 3600;

        // Retourne une chaîne formatée "MM:SS" avec deux chiffres pour chaque partie
        return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`; // Transforme le nombre en chaîne et ajoute un zéro devant si besoin pour garantir deux chiffres (ex : 5 devient 05)
    };

    return (
        <div className={style.counterContainer} >
            <div className={`${style.status} ${isRunning ? style.buttonColorGreen : style.buttonColorRed} `}>
                {isRunning ? "Actif" : "Inactif"}
            </div>
            <h1 className={style.title}>Minuteur</h1>
            {/* <button onClick={() => setCount(count + 1)}> Incrementer </button> */}

            <div className={style.display}>
                <span className={`${style.count} ${isRunning ? style.ColorGreen : style.ColorRed}`}>
                    {formatTime(count)}
                </span>
            </div>
            <div className={style.buttonContainer}>
                <button
                    className={`${style.button} ${isRunning ? style.countColorRed : style.countColorGreen}`}
                    onClick={() => toggleCounter()}
                >
                    {isRunning ? "Arrêter" : "Démarrer"}
                </button>

                <button className={`${style.button} ${style.buttonColorReset}`} onClick={reset}>
                    Reset
                </button>
            </div>
        </div>
    )
}