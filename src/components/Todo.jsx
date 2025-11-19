import React from "react";
import { useSelector } from "react-redux";
import TodoList from "./TodoList";

function Todo({ complete }) {
  const todos = useSelector((state) => state.todos);

  if (complete) {
    const completedTodo = todos.filter((todo) => todo.done === true);
    if (completedTodo.length > 0) {
      return (
        <ul>
          {completedTodo.map((todo) => (
            <TodoList key={todo.id} todo={todo} />
          ))}
        </ul>
      );
    } else {
      return (
        <div className="bg-red-700 py-2.5 rounded ">
          <p className="text-white text-xl text-center">
            You haven't completed any task!!!
          </p>
        </div>
      );
    }
  } else {
    return (
      <ul>
        {todos.map((todo) => (
          <TodoList key={todo.id} todo={todo} />
        ))}
      </ul>
    );
  }
}

export default Todo;
