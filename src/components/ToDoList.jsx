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

  const handleDelete = (indexToDelete) => {
    setItems(items.filter((_, index) => index !== indexToDelete));
  };

  return (
    <div className="todo-container">
      <h1 className="title">Todo</h1>
      <form onSubmit={handlesubmit}>
        <div className="todo-input-container">
        <input
          type="text"
          placeholder="Add a new task"
          value={value}
          className="todo-Input"
          onChange={(e) => setValue(e.target.value)}
        />
          
        <button type="submit" className="todo-btn">
          Add Task
        </button>
        </div>
      </form>
      <div className="todo-list">
        {items.map((item, index) => (
          <div className="todo-list-div" key={index}>
            <p>{item}</p>
            <button className="delete-btn" onClick={() => handleDelete(index)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ToDoList;
