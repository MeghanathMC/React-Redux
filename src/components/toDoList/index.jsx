import { useState } from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import {
  addItem,
  removeItem,
  clearAllItems,
  updateItem,
} from "../../store/slice/toDoSlice";
function ToDoList() {
  const [currentTodo, setCurrentTodo] = useState("");
  const [currentEditId, setCurrentEditId] = useState(null);

  const dispatch = useDispatch();

  const { toDoList } = useSelector((store) => store.todo);

  const handleSetTask = () => {
    if (currentTodo.trim() == "") return;
    dispatch(addItem(currentTodo));
    setCurrentTodo("");
  };

  const handleRemoveTask = (id) => {
    dispatch(removeItem(id));
  };

  const handleClearAll = () => {
    dispatch(clearAllItems());
  };

  const handleUpdateTask = ({ id, title }) => {
    setCurrentTodo(title);
    setCurrentEditId(id);
  };
  const handleSaveTask = () => {
    dispatch(updateItem({ id: currentEditId, updatedTitle: currentTodo }));
    setCurrentTodo("");
    setCurrentEditId(null);
  };

  return (
    <div>
      <input
        type="text"
        name="todo"
        placeholder="enter your task?"
        value={currentTodo}
        onChange={(e) => {
          return setCurrentTodo(e.target.value);
        }}
      />
      {currentEditId ? (
        <button onClick={() => handleSaveTask()}>Save</button>
      ) : (
        <button onClick={() => handleSetTask()}>Add</button>
      )}
      <button onClick={() => handleClearAll()}>Clear All</button>
      <h2>{toDoList.length}</h2>
      <ul>
        {toDoList && toDoList.length > 0 ? (
          toDoList.map((todo) => (
            <li key={todo.id}>
              {todo.title}
              <button onClick={() => handleRemoveTask(todo.id)}>Remove</button>
              <button onClick={() => handleUpdateTask(todo)}>Update</button>
            </li>
          ))
        ) : (
          <p>No tasks Yet!!</p>
        )}
      </ul>
    </div>
  );
}

export default ToDoList;
