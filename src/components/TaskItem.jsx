import { useDispatch } from "react-redux";
import {
  removeTask,
  setDraggedItem,
  editTask,
} from "../../features/kanbanSlice";
import { useState } from "react";

function TaskItem({ columnId, item }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState(item.content);

  const borderColors = {
    todo: "border-l-4 border-blue-500",
    inProgress: "border-l-4 border-yellow-500",
    done: "border-l-4 border-green-500",
  };

  const handleSaveEdit = () => {
    if (editedContent.trim()) {
      dispatch(
        editTask({
          columnId,
          taskId: item.id,
          newContent: editedContent,
        })
      );
      setIsEditing(false);
    }
  };

  return (
    <div
      className={`p-4 mb-3 bg-zinc-700 text-white rounded-lg shadow-md cursor-move flex items-center justify-between transform transition-all duration-200 hover:scale-105 hover:shadow-lg ${borderColors[columnId]}`}
      draggable
      onDragStart={() => dispatch(setDraggedItem({ columnId, item }))}
    >
      {isEditing ? (
        <input
          type="text"
          value={editedContent}
          onChange={(e) => setEditedContent(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSaveEdit()}
          className="flex-grow mr-2 bg-zinc-800 text-white px-2 py-1 rounded outline-none border border-zinc-600"
          autoFocus
        />
      ) : (
        <span
          className={`mr-2 flex-grow ${
            columnId === "done" ? "line-through text-zinc-400" : ""
          }`}
        >
          {item.content}
        </span>
      )}

      <div className="flex items-center gap-2">
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="text-zinc-400 hover:text-yellow-400 transition-colors duration-200 w-6 h-6 flex items-center justify-center rounded-full hover:bg-zinc-600"
            title="Edit Task"
          >
            ✏️
          </button>
        ) : (
          <button
            onClick={handleSaveEdit}
            className="text-green-400 hover:text-green-300 transition-colors duration-200 w-6 h-6 flex items-center justify-center rounded-full hover:bg-zinc-600"
            title="Save Edit"
          >
            ✓
          </button>
        )}

        <button
          onClick={() => dispatch(removeTask({ columnId, taskId: item.id }))}
          className="text-zinc-400 hover:text-red-400 transition-colors duration-200 w-6 h-6 flex items-center justify-center rounded-full hover:bg-zinc-600"
          title="Delete Task"
        >
          ×
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
