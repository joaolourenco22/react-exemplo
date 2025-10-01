export default function UserGreeting (props) {
    return (
        // é utilizado fragmento "<>" pq JSX só aceita uma TAG; dentro do return é escrito o HTML
        <div style={{background: "lightblue" }}>
            <h1>Nome: {props.user.firstName}</h1>
            <h1>Apelido: {props.user.lastName}</h1>

            <h1>Horario: {props.capibara.horario}</h1>
            <h1>Comida: {props.capibara.comida}</h1>
        </div>
    )
}