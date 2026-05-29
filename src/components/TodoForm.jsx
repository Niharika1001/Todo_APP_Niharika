import { useState, useRef, useEffect } from "react";

function TodoForm(props) {

  const [input, setInput] =
  useState("");

  const inputRef =
  useRef(null);

  useEffect(() => {

    inputRef.current.focus();

  }, []);

  function handleSubmit(e) {

    e.preventDefault();

    if(input.trim() === "")
    return;

    props.addTodo(input);

    setInput("");

    inputRef.current.focus();
  }

  return (

    <form
      onSubmit={handleSubmit}
    >

      <input
        ref={inputRef}

        type="text"

        placeholder="Enter Todo"

        value={input}

        onChange={(e) =>
          setInput(
            e.target.value
          )
        }
      />

      <button>
        Add Todo
      </button>

    </form>
  );
}

export default TodoForm;