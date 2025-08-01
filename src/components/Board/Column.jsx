import React from "react";
import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import TaskCard from "./TaskCard";

export default function Column({
  column,
  tasks,
  onAddTask,
  newTaskTitle,
  setNewTaskTitle,
}) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  const bgClass = isOver ? "bg-blue-800" : "bg-neutral-800";

  return (
    <div
      ref={setNodeRef}
      className={`flex w-80 flex-col rounded-lg p-4 ${bgClass} transition-colors`}
    >
      <h2 className="mb-4 font-semibold text-neutral-100">{column.title}</h2>

      <SortableContext
        items={tasks.map((task) => task.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="flex flex-1 flex-col gap-4 overflow-auto max-h-[60vh]">
          {tasks.map((task) => (
            <TaskCard key={task.id} id={task.id} task={task} />
          ))}
        </div>
      </SortableContext>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onAddTask();
        }}
        className="mt-4 flex gap-2"
      >
        <input
          type="text"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          placeholder="New task"
          className="w-full rounded border border-neutral-600 bg-neutral-700 p-2 text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="rounded bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
        >
          +
        </button>
      </form>
    </div>
  );
}
