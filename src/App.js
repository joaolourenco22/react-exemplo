import UserGreeting from "./components/UserGreeting";
import Soma from "./components/Soma";
import UserGreeting2 from "./components/UserGreeting2";
import CheckList from "./components/CheckList";
import Counter from "./components/Counter";
import GeradorDeNumeros from "./components/GeradorDeNumeros";
import GeradorDeNomes from "./components/GeradorDeNomes";

const user = {firstName: "Alberto", lastName: "Menezes"}
const capibara = {horario: "10:00", comida: "torta de atum"}
const user2 = {primeiro: "Alberto", ultimo: "Silva"}
const items = [
  {text: 'Tarefa 1', done: true}, 
  {text: 'Tarefa 2', done: false}]

function App() {
  return (
    <div className="App">
      <h1 style={{background: 'brown'}}>EX 1</h1>
      <UserGreeting user={user} capibara={capibara}/>
      <br/>

      <h1 style={{background: "brown"}}>EX 2</h1>
      <Soma a={1} b={2} />
      <br/>

      <h1 style={{background: "brown"}}>EX 3</h1>
      <UserGreeting2 user2={user2}/>
      <br/>

      <h1 style={{background: "brown"}}>EX 1 - Coleções</h1>
      <CheckList items={items}/>
      <br/>

      <h1 style={{background: "brown"}}>EX 4 - GeradorDeNumeros - State</h1>
      <Counter />

      <h1 style={{background: "brown"}}>EX 5 - GeradorDeNumeros - State</h1>
      <GeradorDeNumeros />

      <h1 style={{background: "brown"}}>EX 6 - GeradorDeNomes - State</h1>
      <GeradorDeNomes />

    </div>
  );
}

export default App;
