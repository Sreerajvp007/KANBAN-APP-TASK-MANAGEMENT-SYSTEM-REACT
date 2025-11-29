import TaskInput from "./components/TaskInput";
import Column from "./components/Column";
import { useSelector } from "react-redux";

function App() {
  const columns = useSelector((state) => state.kanban.columns);

  return (
    <div className="p-6 w-full min-h-screen bg-gradient-to-b from-zinc-900 to-zinc-800 flex items-center justify-center">
      <div className="flex items-center justify-center flex-col gap-4 w-full max-w-6xl">
        <h1 className="text-6xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-amber-500 to-rose-400">
          React Kanban Board
        </h1>

        <TaskInput />

        <div className="flex gap-6 overflow-x-auto pb-6 w-full">
          {Object.keys(columns).map((columnId) => (
            <Column key={columnId} columnId={columnId} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
