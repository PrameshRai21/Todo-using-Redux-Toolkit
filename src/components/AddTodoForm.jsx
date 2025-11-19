import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todoSlice";

function AddTodoForm() {
  const [todoText, setTodoText] = useState("");
  const dispatch = useDispatch();

  const handleAddTodo = (e) => {
    e.preventDefault();
    dispatch(addTodo(todoText));
    setTodoText("");
  };
  return (
    <div>
      <form onSubmit={handleAddTodo} className="flex mt-2.5">
        <input
          type="text"
          value={todoText}
          onChange={(e) => setTodoText(e.target.value)}
          placeholder="Add Todo..."
          className="bg-gray-800 w-80 rounded-l-xl border border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-900 text-base outline-none text-gray-100 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
        />
        <button
          className="text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded-r-xl font-semibold text-lg"
          type="submit"
        >
          Add Todo
        </button>
      </form>
    </div>
  );
}

export default AddTodoForm;
