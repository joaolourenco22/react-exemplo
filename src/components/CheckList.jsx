export default function CheckList(props) {
    return (
        <div style={{background: "lightblue"}}>
            {props.items.map((item) => (
                <li key={item}>
                    <label className={item.done && "line-through"}>
                        {item.text}
                    </label>
                </li>
            ))}
        </div>
    )
}