import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { DndContext, closestCenter } from "@dnd-kit/core";
import { moveTask, addTask } from "../features/board/boardSlice";
import Column from "../components/Board/Column";

export default function Board() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const board = useSelector((state) =>
    state.board.boards.find((b) => b.id === id)
  );
  const [newTaskTitle, setNewTaskTitle] = useState("");

  if (!board) return <div className="p-6">Board Not Found</div>;

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;

    if (active.id === over.id) return;

    const taskId = active.id;
    const newStatus = over.id;

    dispatch(moveTask({ boardId: board.id, taskId, newStatus }));
  };

  const handleAddTask = (columnId) => {
    if (!newTaskTitle.trim()) return;

    const newTask = {
      id: "task-" + Date.now(),
      title: newTaskTitle.trim(),
      description: "",
      status: columnId,
    };

    dispatch(addTask({ boardId: board.id, task: newTask }));
    setNewTaskTitle("");
  };

  return (
    <div className="p-6 max-w-7xl mx-auto min-h-screen">
      <h1 className="text-2xl font-bold mb-6">{board.name}</h1>

      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <div className="flex gap-6 overflow-x-auto max-h-[70vh]">
          {board.columns.map((column) => {
            const tasksInColumn = Object.values(board.tasks).filter(
              (t) => t.status === column.id
            );
            return (
              <Column
                key={column.id}
                column={column}
                tasks={tasksInColumn}
                onAddTask={() => handleAddTask(column.id)}
                newTaskTitle={newTaskTitle}
                setNewTaskTitle={setNewTaskTitle}
              />
            );
          })}
        </div>
      </DndContext>
    </div>
  );
}
