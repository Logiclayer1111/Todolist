import { useState } from "react";
import "./App.css";

type Todo = {
  id:number,
  title:string,
  status:boolean
}
const App = () => {
const [title, setTitle] = useState<string>("");
const [todos, setTodo] =  useState<Todo[]>([]);
const addTask = () => {
  const task:Todo = {id:Date.now(), title:title, status:false}
  setTodo((todos) => [...todos, task]);
  setTitle("");
}
const toggleTodo = (id: number) => {
    setTodo((todos) =>
      todos.map((todo) =>
        todo.id === id ? { ...todo, status: !todo.status } : todo
      )
    );
  };

  const removeTodo = (id: number) => {
    setTodo((todos) => todos.filter((todo) => todo.id !== id));
  };
  return (
    <div>
      <div className="title">To do list</div>
      <div className="todo-form">
        <div className="row">
          <input type="text" className="input" placeholder="task..." onChange={(e) => setTitle(e.target.value)} value={title}/>
          <button className="add" onClick={addTask}>Add</button>
        </div>
        <div className="todo-list">
          {todos.map((todo) => (
          <div className="todo-item">
            <input type="checkbox" checked={todo.status} className="checkbox" onChange={toggleTodo(todo.id)} />
            <span>{todo.title}</span>
            <button className="delete" onClick={removeTodo(todo.id)}>Delete</button>
          </div>
        ))}
        </div>
      </div>
    </div>
  )
}
export default App;