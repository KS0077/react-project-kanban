import React, { useState } from "react";

export default function CreateBoardModal({ onClose, onCreate }) {
  const [boardName, setBoardName] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    if (boardName.trim() === "") return;
    onCreate(boardName.trim());
    setBoardName("");
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow w-96">
        <h3 className="text-lg font-semibold mb-4">Create New Board</h3>
        <form onSubmit={onSubmit}>
          <input
            type="text"
            placeholder="Board name"
            value={boardName}
            onChange={(e) => setBoardName(e.target.value)}
            className="w-full p-2 border rounded mb-4"
          />
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
