import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";

const DoneList: React.FC = () => {
  const todos = useSelector((state: RootState) => state.todos);
  const doneTodos = todos.filter((todo) => todo.done);

  return (
    <div>
      <h2>✅ Done Todos</h2>
      <ul>
        {doneTodos.map((todo) => (
          <li key={todo.id}>{todo.text}</li>
        ))}
      </ul>
    </div>
  );
};

export default DoneList;
