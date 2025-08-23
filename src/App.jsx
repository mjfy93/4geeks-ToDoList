import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { List } from "./List";

function App() {
  let [text, updateText] = useState("");
  let [listItems, updateListItems] = useState([
    { name: "Tarea1" },
    { name: "Tarea2" },
    { name: "Tarea3" },
  ]);

  function change(event) {
    let newInput = event.target.value;
    updateText(newInput);
  }
  function add() {
    let item = {
      name: text,
    };
    let clone = [...listItems];

    clone.push(item);
    updateListItems(clone);
    updateText(""); //Deja vacio después de hacer click en agregar
  }
  return (
    <>
      <h1>To Do List</h1>
      <input type="text" value={text} onChange={change} />
      <button onClick={add}>Agregar</button>
      <List listItems={listItems}></List>
    </>
  );
}

export default App;
