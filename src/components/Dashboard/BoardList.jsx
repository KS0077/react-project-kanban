import React from "react";
import { useNavigate } from "react-router-dom";

export default function BoardList({ boards }) {
  const navigate = useNavigate();

  return (
    <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
      {boards.map((board) => (
        <div
          key={board.id}
          onClick={() => navigate(`/board/${board.id}`)}
          className="cursor-pointer p-4 border rounded hover:shadow-md transition"
        >
          <h2 className="text-xl font-semibold">{board.name}</h2>
          <p>{board.columns.length} columns</p>
        </div>
      ))}
    </div>
  );
}
