import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  boards: [
    {
      id: "board-1",
      name: "Sample Board",
      columns: [
        { id: "TODO", title: "To Do" },
        { id: "IN_PROGRESS", title: "In Progress" },
        { id: "DONE", title: "Done" },
      ],
      tasks: {
        "task-1": {
          id: "task-1",
          title: "Research Project",
          description: "Gather requirements and create initial documentation",
          status: "TODO",
        },
        "task-2": {
          id: "task-2",
          title: "Design System",
          description: "Create component library and design tokens",
          status: "TODO",
        },
        "task-3": {
          id: "task-3",
          title: "API Integration",
          description: "Implement REST API endpoints",
          status: "IN_PROGRESS",
        },
        "task-4": {
          id: "task-4",
          title: "Testing",
          description: "Write unit tests for core functionality",
          status: "DONE",
        },
      },
    },
  ],
  currentBoardId: "board-1",
};

const boardSlice = createSlice({
  name: "board",
  initialState,
  reducers: {
    createBoard(state, action) {
      const newBoard = action.payload;
      state.boards.push(newBoard);
      state.currentBoardId = newBoard.id;
    },
    setCurrentBoard(state, action) {
      state.currentBoardId = action.payload;
    },
    addTask(state, action) {
      const { boardId, task } = action.payload;
      const board = state.boards.find((b) => b.id === boardId);
      if (board) {
        board.tasks[task.id] = task;
      }
    },
    moveTask(state, action) {
      const { boardId, taskId, newStatus } = action.payload;
      const board = state.boards.find((b) => b.id === boardId);
      if (board && board.tasks[taskId]) {
        board.tasks[taskId].status = newStatus;
      }
    },
  },
});

export const { createBoard, setCurrentBoard, addTask, moveTask } =
  boardSlice.actions;
export default boardSlice.reducer;
