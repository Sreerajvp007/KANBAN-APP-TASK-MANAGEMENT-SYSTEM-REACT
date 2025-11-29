import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask, setActiveColumn } from "../../features/kanbanSlice";

function TaskInput() {
  const dispatch = useDispatch();
  const columns = useSelector((state) => state.kanban.columns);
  const activeColumn = useSelector((state) => state.kanban.activeColumn);
  const [newTask, setNewTask] = useState("");

  const handleAdd = () => {
    dispatch(addTask({ content: newTask }));
    setNewTask("");
  };

  return (
    <div className="mb-8 flex w-full max-w-lg shadow-lg rounded-lg overflow-hidden">
      <input
        type="text"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="Add a new task..."
        className="flex-grow p-3 bg-zinc-700 text-white"
        onKeyDown={(e) => e.key === "Enter" && handleAdd()}
      />

      <select
        value={activeColumn}
        onChange={(e) => dispatch(setActiveColumn(e.target.value))}
        className="p-3 bg-zinc-700 text-white border-0 border-l-4 border-zinc-600 rounded-md"
      >
        {Object.keys(columns).map((columnId) => (
          <option value={columnId} key={columnId}>
            {columns[columnId].name}
          </option>
        ))}
      </select>

      <button
        onClick={handleAdd}
        className="px-6 bg-gradient-to-r from-yellow-600 to-amber-500 text-white font-medium hover:from-yellow-500 hover:to-amber-500 transition-all duration-200 cursor-pointer"
      >
        Add
      </button>
    </div>
  );
}

export default TaskInput;
