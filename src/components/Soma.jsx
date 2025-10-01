export default function Soma (props) {
 
    const result = props.a + props.b
    return (
    <div style={{background: "lightblue" }}>
        <p>Soma: {result}</p>
        <p>outra resolução em uma só linha</p>
        <p>Soma: {props.a + props.b}</p>
    </div>
        
    )
}