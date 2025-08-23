import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { List } from "./List";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrashCan } from "@fortawesome/free-solid-svg-icons";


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
    if (text === "") {
      return;
    }

    let item = {
      name: text,
    };
    let clone = [...listItems];

    clone.push(item);
    updateListItems(clone);
    updateText(""); //Deja vacío después de hacer click en agregar
  }

  function erase(itemToDelete) {
    for (let index = 0; index < listItems.length; index++) {
        if (listItems[index].name === itemToDelete) {
          let clone = [...listItems];
          clone.splice(index, 1);
          updateListItems(clone);
        }
      }
    }
  
  return (
    <>
      <h1>To Do List</h1>
      <input type="text" value={text} onChange={change} />
      <button onClick={add}>Agregar</button>
      <ul>
        {listItems.map((item) => {
          return (
            <div>
              <li>
                {item.name}
                <button onClick={() => erase(item.name)}>
                  {" "}
                  <FontAwesomeIcon icon={faTrashCan} />
                </button>
              </li>
            </div>
          );
        })}
      </ul>
    </>
  );
}

export default App;
