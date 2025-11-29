import { useDispatch, useSelector } from "react-redux";
import { moveTask } from "../../features/kanbanSlice";
import TaskItem from "./TaskItem";

const columnStyles = {
  todo: {
    header: "bg-gradient-to-r from-blue-600 to-blue-400",
    border: "border-blue-400",
  },
  inProgress: {
    header: "bg-gradient-to-r from-yellow-600 to-yellow-400",
    border: "border-yellow-400",
  },
  done: {
    header: "bg-gradient-to-r from-green-600 to-green-400",
    border: "border-green-400",
  },
};

function Column({ columnId }) {
  const dispatch = useDispatch();
  const column = useSelector((state) => state.kanban.columns[columnId]);

  const handleDrop = (e) => {
    e.preventDefault();
    dispatch(moveTask({ targetColumnId: columnId }));
  };

  return (
    <div
      className={`flex-shrink-0 w-80 bg-zinc-800 rounded-lg shadow-xl border-t-4 ${columnStyles[columnId].border}`}
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
    >
      <div
        className={`p-4 text-white font-bold text-xl rounded-t-md ${columnStyles[columnId].header}`}
      >
        {column.name}
        <span className="ml-2 px-2 py-1 bg-zinc-800 bg-opacity-30 rounded-full text-sm">
          {column.items.length}
        </span>
      </div>

      <div className="p-3 min-h-64">
        {column.items.length === 0 ? (
          <div className="text-center py-10 text-zinc-500 italic text-sm">
            Drop tasks here
          </div>
        ) : (
          column.items.map((item) => (
            <TaskItem key={item.id} columnId={columnId} item={item} />
          ))
        )}
      </div>
    </div>
  );
}

export default Column;
