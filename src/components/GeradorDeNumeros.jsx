import { useState } from "react";

export default function GeradorDeNumeros() {
    const [randomNumber, setRandomNumber] = useState(0)

    const handleRandom = () => {
        const numeroAleatorio = Math.floor(Math.random() * 100) + 1;
        setRandomNumber(numeroAleatorio);
    }

    return (
        <>
            <div style={{background: "lightblue"}}>
                <h1>Gerador De Números</h1>
                <p>{randomNumber == 0 ? "Clique em Gerar" : randomNumber}</p>
                <button onClick={handleRandom}>Gerar</button>
            </div>
        </>
    )
}