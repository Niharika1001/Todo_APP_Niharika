function TodoItem(props) {

  const { todo } = props;

  return (

    <div className="todo-item">

      <span

        className={
          todo.completed
          ? "completed"
          : ""
        }

      >
        {todo.text}
      </span>

      <div>

        <button
          onClick={() =>
            props.toggleTodo(
              todo.id
            )
          }
        >
          {
            todo.completed
            ? "Undo"
            : "Complete"
          }
        </button>

        <button
          onClick={() =>
            props.deleteTodo(
              todo.id
            )
          }
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default TodoItem;