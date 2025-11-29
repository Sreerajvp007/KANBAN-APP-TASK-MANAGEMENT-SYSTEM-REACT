import { createSlice } from "@reduxjs/toolkit";


const loadState = () => {
  try {
    const saved = localStorage.getItem("kanbanState");
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
};

const initialState =
  loadState() || {
    columns: {
      todo: { name: "To Do", items: [] },
      inProgress: { name: "In Progress", items: [] },
      done: { name: "Done", items: [] },
    },
    activeColumn: "todo",
    draggedItem: null,
  };


const saveState = (state) => {
  localStorage.setItem("kanbanState", JSON.stringify(state));
};

const kanbanSlice = createSlice({
  name: "kanban",
  initialState,
  reducers: {
    addTask: (state, action) => {
      const { content } = action.payload;
      if (!content.trim()) return;

      const newTask = { id: Date.now().toString(), content };
      state.columns[state.activeColumn].items.push(newTask);
      saveState(JSON.parse(JSON.stringify(state)));
    },
    editTask: (state, action) => {
        const { columnId, taskId, newContent } = action.payload;
        const task = state.columns[columnId].items.find((t) => t.id === taskId);
        if (task) {
            task.content = newContent;
            saveState(JSON.parse(JSON.stringify(state)));
        }
        },

    removeTask: (state, action) => {
      const { columnId, taskId } = action.payload;
      state.columns[columnId].items = state.columns[columnId].items.filter(
        (item) => item.id !== taskId
      );
      saveState(JSON.parse(JSON.stringify(state)));
    },

    setActiveColumn: (state, action) => {
      state.activeColumn = action.payload;
      saveState(JSON.parse(JSON.stringify(state)));
    },

    setDraggedItem: (state, action) => {
      state.draggedItem = action.payload; 
    },

    moveTask: (state, action) => {
      const { targetColumnId, targetIndex } = action.payload;
      const dragged = state.draggedItem;
      if (!dragged) return;

      const { columnId: sourceColumnId, item } = dragged;
      const sourceItems = state.columns[sourceColumnId].items;
      const targetItems = state.columns[targetColumnId].items;

      
      const sourceIndex = sourceItems.findIndex((t) => t.id === item.id);
      if (sourceIndex !== -1) sourceItems.splice(sourceIndex, 1);

     
      if (sourceColumnId === targetColumnId) {
        const insertIndex =
          targetIndex !== undefined ? targetIndex : sourceIndex;
        targetItems.splice(insertIndex, 0, item);
      } else {
        targetItems.push(item);
      }

      state.draggedItem = null;
      saveState(JSON.parse(JSON.stringify(state)));
    },
  },
});

export const {
  addTask,
  editTask,
  removeTask,
  setActiveColumn,
  setDraggedItem,
  moveTask,
} = kanbanSlice.actions;

export default kanbanSlice.reducer;
