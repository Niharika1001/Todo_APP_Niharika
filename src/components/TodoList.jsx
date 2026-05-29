import TodoItem from "./TodoItem";

function TodoList(props) {

  return (

    <div>

      {
        props.todos.map((todo) => (

          <TodoItem
            key={todo.id}

            todo={todo}

            toggleTodo={
              props.toggleTodo
            }

            deleteTodo={
              props.deleteTodo
            }
          />

        ))
      }

    </div>
  );
}

export default TodoList;