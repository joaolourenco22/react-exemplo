//EX1 - Criar um componente React UserGreeting2 que recebe uma prop chamada user que é um objeto com duas propriedades: primeiro e ultimo.
//          Se não for passado um utilizador, deve aparecer: <h1>Olá, Anónimo</h1>
export default function UserGreeting2 (props) {
    if (props.user2.primeiro) {
        return (
            <div style={{background: "lightblue"}}>
                <h1>Olá, {props.user2.primeiro} {props.user2.ultimo}</h1>
            </div>
        )
    } else {
        return (
            <>
                <h1>Olá, Anónimo</h1>
            </>
        )
    }
}