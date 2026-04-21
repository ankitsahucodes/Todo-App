import React from "react";

export interface TodoProps {
  todo: {
    id: number;
    text: string;
    completed: boolean;
  };
  onToggle: (id: number) => void;
}

const TodoItem: React.FC<TodoProps> = ({ todo, onToggle }) => {
  return (
    <li>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />{" "}
      {todo.text}
      {todo.completed && <span> - Done</span>}
    </li>
  );
};

export default TodoItem;
