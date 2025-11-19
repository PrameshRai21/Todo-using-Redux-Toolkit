import React, { useState } from "react";
import "./App.css";
import AddTodoForm from "./components/AddTodoForm";
import Todo from "./components/Todo";

function App() {
  const [complete, setComplete] = useState(false);

  return (
    <div className="w-3xl m-20 p-8 border-2 border-amber-50 rounded-md">
      <h1 className="text-center font-bold text-3xl">Redux Toolkit Todo</h1>
      <div className="add_form_container">
        <AddTodoForm />
      </div>
      <div>
        <div className="flex gap-x-2.5">
          <input
            id="complete"
            type="checkbox"
            checked={complete}
            onChange={() => setComplete(!complete)}
          />
          <label htmlFor="complete" className="text-lg">
            Completed Task
          </label>
        </div>
      </div>
      <div className="todo_container">
        <Todo complete={complete} />
      </div>
    </div>
  );
}

export default App;
