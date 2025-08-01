import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import BoardList from "../components/Dashboard/BoardList";
import CreateBoardModal from "../components/Board/CreateBoardModal";
import { createBoard, setCurrentBoard } from "../features/board/boardSlice";
import { Link } from "react-router-dom";
export default function Dashboard() {
  const user = useSelector((state) => state.auth.user);
  const boards = useSelector((state) => state.board.boards);
  const dispatch = useDispatch();

  const [modalOpen, setModalOpen] = useState(false);

  const onCreateBoard = (boardName) => {
    const newBoard = {
      id: `board-${Date.now()}`,
      name: boardName,
      columns: [
        { id: "col-1", name: "To Do", taskIds: [] },
        { id: "col-2", name: "In Progress", taskIds: [] },
        { id: "col-3", name: "Done", taskIds: [] },
      ],
      tasks: {},
    };
    dispatch(createBoard(newBoard));
    dispatch(setCurrentBoard(newBoard.id));
    setModalOpen(false);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <nav className="bg-gray-100 flex justify-end p-4 space-x-4">
        <Link to="/profile" className="font-medium hover:underline">
          Profile
        </Link>
      </nav>
      <h1 className="text-3xl font-bold mb-6">Welcome, {user?.username}!</h1>
      <button
        onClick={() => setModalOpen(true)}
        className="mb-6 bg-blue-600 px-4 py-2 rounded text-white hover:bg-blue-700 transition"
      >
        Create New Board
      </button>

      <BoardList boards={boards} />

      {modalOpen && (
        <CreateBoardModal
          onClose={() => setModalOpen(false)}
          onCreate={onCreateBoard}
        />
      )}
    </div>
  );
}
