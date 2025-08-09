import "./App.css";

import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";
import DoneList from "./components/Donelist";

const App: React.FC = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h1>📝 Redux + TypeScript</h1>
      <AddTodo />
      <TodoList />
      <DoneList />
    </div>
  );
};

export default App;
