import "./styles.css";
import { useState } from "react";
import Header from "./components/Header";
import TodoList from "./components/TodoList";
import { todos } from "./data/todosData.content";
import { TodoProps } from "./components/TodoItem";

export default function App() {
  const [todoData, setTodoData] = useState<TodoProps["todo"][]>(todos);

  const handleToggle = (id: number) => {
    setTodoData((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <div className="App">
      <Header title={"My To-Do List"} />
      <TodoList todos={todoData} onToggle={handleToggle} />
    </div>
  );
}
