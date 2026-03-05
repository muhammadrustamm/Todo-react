import { useState } from "react";

export default function Todo() {
  const [input, setInput] = useState("");
  const [todo, setTodo] = useState([]);
  const [index, setIndex] = useState();

  function AddTodo() {
    if (!input) return; 
    const cloneTodo = [...todo];
    cloneTodo.push(input);
    setTodo(cloneTodo);
    setInput("");
    setIndex(undefined);
  }

  function updateTodo() {
    if (!input) return;
    const cloneTodo = [...todo];
    cloneTodo[index] = input;
    setTodo(cloneTodo);
    setInput("");
    setIndex(undefined);
  }

  function editTodo(idx) {
    setInput(todo[idx]);
    setIndex(idx);
  }

  function deleteTodo(idx) {
    const cloneTodo = [...todo];
    cloneTodo.splice(idx, 1);
    setTodo(cloneTodo);
  }

  function OnTyping(e) {
    setInput(e.target.value);
  }

  return (
    <div className="container">
      <h1>Todo List</h1>
      <div className="todo-input">
        <input 
          value={input} 
          onChange={OnTyping} 
          type="text" 
          
        />
        <button onClick={index !== undefined ? updateTodo : AddTodo}>
          {index !== undefined ? "Update" : "Add"}
        </button>
      </div>
      <ul className="todo-list">
        {todo.map((v, idx) => (
          <li key={idx}>
            <span>{v}</span>
            <div className="btn-group">
              <button className="edit" onClick={() => editTodo(idx)}>Edit</button>
              <button className="delete" onClick={() => deleteTodo(idx)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}