//Não é usado props por isso a execução é ligeiramente diferente dos outros exercicios anteriores

import { useState } from "react";

export default function Counter() {
    const [contador, setContador] = useState(0)
    //Contador = valor exibido do state
    //setState = o que vai mudar o valor do contador

    const handleCount = () => {
        setContador((prev) => prev + 1)
    };

    return(
        <>
            <div style={{background: "lightblue"}}>
                <h1>Contador</h1>
                <p>{contador}</p>
                <button onClick={handleCount}>Contar</button>
            </div>
        </>
    );
}
