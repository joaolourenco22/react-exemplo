import { useState } from "react";

export default function GeradorDeNomes() {
    const [nome, setNome] = useState("Clique em Gerar")

    const nomes = ["Beatriz", "Leandro", "Paulo", "João", "Emi"]
    const adjetivos = ["responsável", "maluco", "doido"]

    const gerarNomes = () => {
        const nomeAleatorio = nomes[Math.floor(Math.random() * nomes.length)]
        const adjAleatorio = adjetivos[Math.floor(Math.random() * adjetivos.length)]
        setNome(`${nomeAleatorio} ${adjAleatorio}`);
    }

    return (
        <>
            <div style={{background: "lightblue"}}>
                <h1>Gerador De Números</h1>
                <p>{nome}</p>
                <button onClick={gerarNomes}>Gerar</button>
            </div>
        </>
    )
}