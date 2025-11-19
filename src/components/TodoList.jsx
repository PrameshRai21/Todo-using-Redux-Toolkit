import React, { useState } from "react";
import { editTodo, deleteTodo, toggleDone } from "../features/todo/todoSlice";
import { useDispatch } from "react-redux";

function TodoList({ todo }) {
  const [newText, setNewText] = useState(todo.text);
  const [isEditable, setIsEditable] = useState(false);
  const [completed, setCompleted] = useState(todo.done);
  const dispatch = useDispatch();

  //functions to handle edit click
  const handleEditClick = () => {
    setIsEditable(!isEditable);
    if (isEditable) {
      dispatch(editTodo({ id: todo.id, text: newText }));
      setIsEditable(!isEditable);
    } else {
      setNewText(todo.text);
    }
  };

  //function to handle toggleDone
  const handleToggleDone = () => {
    dispatch(toggleDone({ id: todo.id }));
    setCompleted(!completed);
  };

  return (
    <li
      className={`flex justify-between my-1.5 p-2 rounded bg-gray-900 text-white
        ${completed ? "bg-yellow-800" : ""}
    `}
    >
      <div className="flex gap-2 w-[70%]">
        <input
          className="cursor-pointer "
          type="checkbox"
          checked={todo.done}
          onChange={handleToggleDone}
        />
        <input
          type="text"
          value={isEditable ? newText : todo.text}
          onChange={(e) => setNewText(e.target.value)}
          readOnly={!isEditable}
          className={`text-white bg-inherit font-semibold text-lg w-[80%] 
                ${completed ? "line-through" : ""}
            `}
        />
      </div>
      <div className="flex gap-x-2.5">
        <button
          onClick={handleEditClick}
          className={`text-white ${
            isEditable ? "bg-blue-500" : "bg-green-500"
          } border-0 py-1 px-4 focus:outline-none ${
            isEditable ? "hover:bg-blue-600" : "hover: bg-green-600"
          }  rounded text-md`}
        >
          {isEditable ? "Save" : "Edit"}
        </button>
        <button
          onClick={(e) => dispatch(deleteTodo(todo.id))}
          className="text-white bg-red-500 border-0 py-1 px-4 focus:outline-none hover:bg-red-600 rounded text-md"
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default TodoList;
