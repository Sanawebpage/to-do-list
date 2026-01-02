import { Trash2 } from "lucide-react";

function TodoItem({ todo, toggleTodo, deleteTodo }) {
  return (
    <div className={`todo-item ${todo.category.toLowerCase()}`}>
      <div onClick={() => toggleTodo(todo.id)}>
        <h3 className={todo.completed ? "done" : ""}>{todo.text}</h3>
        <small>{todo.createdAt}</small>
      </div>

      <Trash2 onClick={() => deleteTodo(todo.id)} />
    </div>
  );
}

export default TodoItem;
