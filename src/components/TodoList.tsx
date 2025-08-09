import { useSelector, useDispatch } from "react-redux";
import { deleteTodo, toggleDone } from "../redux/toDoSlice";
import type { RootState, AppDispatch } from "../redux/store";

const TodoList: React.FC = () => {
  const todos = useSelector((state: RootState) => state.todos);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div>
      <h2>Todo List</h2>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span
              style={{
                textDecoration: todo.done ? "line-through" : "none",
              }}
            >
              {todo.text}
            </span>
            <button onClick={() => dispatch(deleteTodo(todo.id))}>❌</button>
            <button onClick={() => dispatch(toggleDone(todo.id))}>
              {todo.done ? "Undo" : "Done"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
