import { useState } from "react";

function TodoInput({ addTodo }) {
  const [text, setText] = useState("");
  const [category, setCategory] = useState("Study");

  const submit = () => {
    if (!text.trim()) return;
    addTodo(text, category);
    setText("");
  };

  return (
    <div className="input-box">
      <input
        placeholder="Enter your task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option>Study</option>
        <option>Work</option>
        <option>Personal</option>
      </select>

      <button onClick={submit}>Add</button>
    </div>
  );
}

export default TodoInput;

