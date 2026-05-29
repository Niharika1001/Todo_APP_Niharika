import { useState, useEffect } from "react";

import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

import "./App.css";

function App() {

  const [todos, setTodos] = useState(() => {

    const savedTodos =
      localStorage.getItem("todos");

    return savedTodos
      ? JSON.parse(savedTodos)
      : [];
  });

  useEffect(() => {

    localStorage.setItem(
      "todos",
      JSON.stringify(todos)
    );

  }, [todos]);

  function addTodo(todoText) {

    const newTodo = {

      id: Date.now(),

      text: todoText,

      completed: false
    };

    setTodos([
      ...todos,
      newTodo
    ]);
  }

  function toggleTodo(id) {

    const updatedTodos =
      todos.map((todo) =>

        todo.id === id
          ? {
              ...todo,
              completed:
              !todo.completed
            }
          : todo
      );

    setTodos(updatedTodos);
  }

  function deleteTodo(id) {

    const confirmDelete =
      window.confirm(
        "Delete this todo?"
      );

    if(!confirmDelete) return;

    const updatedTodos =
      todos.filter(
        (todo) =>
        todo.id !== id
      );

    setTodos(updatedTodos);
  }

  return (

    <div className="app">

      <h1>Todo Application</h1>

      <div className="badge">
        Total Todos: {todos.length}
      </div>

      <TodoForm
        addTodo={addTodo}
      />

      {
        todos.length === 0
        ? (
          <h2>
            No Todos Available
          </h2>
        )
        : (
          <TodoList
            todos={todos}
            toggleTodo={toggleTodo}
            deleteTodo={deleteTodo}
          />
        )
      }

    </div>
  );
}

export default App;