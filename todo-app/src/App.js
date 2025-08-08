import React, { useEffect, useState } from "react";
import {
  getTodos,
  createTodo,
  deleteTodo,
  updateTodo,
} from "./api";

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodoText, setNewTodoText] = useState("");

  useEffect(() => {
    getTodos().then(res => setTodos(res.data));
  }, []);

  const addTodo = async () => {
    await createTodo({ text: newTodoText });
    const res = await getTodos();
    setTodos(res.data);
    setNewTodoText("");
  };

  const handleDelete = async (id) => {
    await deleteTodo(id);
    const res = await getTodos();
    setTodos(res.data);
  };

  return (
    <div>
      <h1>My Todos</h1>
      <input
        value={newTodoText}
        onChange={(e) => setNewTodoText(e.target.value)}
      />
      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            {todo.text}{" "}
            <button onClick={() => handleDelete(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
