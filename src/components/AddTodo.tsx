import { useState } from "react";
import type { ChangeEvent } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../redux/toDoSlice";
import type { AppDispatch } from "../redux/store";

const AddTodo: React.FC = () => {
  const [text, setText] = useState<string>("");
  const dispatch = useDispatch<AppDispatch>();

  const handleAdd = () => {
    if (text.trim()) {
      dispatch(addTodo(text));
      setText("");
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };

  return (
    <div>
      <input value={text} onChange={handleChange} placeholder="Enter a task" />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
};

export default AddTodo;
