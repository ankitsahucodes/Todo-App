import React from "react";
import TodoItem from "./TodoItem";
import { TodoProps } from "./TodoItem";

interface TodoListProps {
  todos: TodoProps["todo"][];
  onToggle: (id: number) => void;
}

const TodoList: React.FC<TodoListProps> = ({ todos, onToggle }) => {
  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} />
      ))}
    </ul>
  );
};

export default TodoList;
