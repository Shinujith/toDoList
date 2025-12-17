import React from "react";
import { useState } from "react";
import "./Todolist.css"
const ToDoList = () => {
  const [value, setValue] = useState("");
  const [items, setItems] = useState([]);

  const handlesubmit = (e) => {
    e.preventDefault();
    if (value.trim() !== "") {
      setItems([...items, value]);
      setValue("");
    }
  };

  return (
    <div className="todo-container">
      <form onSubmit={handlesubmit}>
        <div>
        <input
          type="text"
          placeholder="Add a new task"
          value={value}
          name="todo-Input"
          onChange={(e) => setValue(e.target.value)}
        />
          
        <button type="submit" name="todo-btn">
          Add Task
        </button>
        </div>
      </form>
      <div className="todo-list">
        {items.map((items, index) => (
          <p key={index}>{items}</p>
        ))}
      </div>
    </div>
  );
};

export default ToDoList;
