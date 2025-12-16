import { useState } from "react";
import "./App.css";

type Todo = {
  id: number;
  title: string;
  complete: boolean;
};

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, settitle] = useState("");

  const addTodo = () => {
    const value = title.trim(); // remove whitespace
    if (!value) return;
    const newTodo: Todo = { id: Date.now(), title: value, complete: false };
    setTodos((todos) => [newTodo, ...todos]); // spread operator to add new todo at the beginning
    settitle("");
  };

  const toggleTodo = (id: number) => {
    setTodos((todos) =>
      todos.map((todo) =>
        todo.id === id ? { ...todo, complete: !todo.complete } : todo
      )
    );
  };

  const removeTodo = (id: number) => {
    setTodos((todos) => todos.filter((todo) => todo.id !== id));
  };

  return (
    <div
      className="app"
      style={{ maxWidth: 640, margin: "40px auto", padding: 20 }}
    >
      <h1>Todo List</h1>

      <div>
        <input
          value={title}
          onChange={(e) => settitle(e.target.value)}
          placeholder="Add todo..."
          style={{ flex: 1, padding: "8px 10px" }}
        />
        <button onClick={addTodo} style={{ padding: "8px 12px" }}>
          Add
        </button>
      </div>

      <div style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 0",
              borderBottom: "1px solid rgba(0,0,0,0.06)",
            }}
          >
            <input
              type="checkbox"
              checked={todo.complete}
              onChange={() => toggleTodo(todo.id)}
            />
            <span
              style={{
                flex: 1,
              }}
            >
              {todo.title}
            </span>
            <button onClick={() => removeTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </div>
    </div>
  );
}

export default App;
