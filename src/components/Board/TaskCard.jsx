import React from "react";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";

export default function TaskCard({ id, task }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useDraggable({ id });

  const style = {
    transform: transform ? CSS.Translate.toString(transform) : undefined,
    transition,
    opacity: isDragging ? 0.8 : 1,
    cursor: "grab",
    zIndex: isDragging ? 1000 : "auto",
    position: isDragging ? "relative" : "static",
    userSelect: "none",
  };

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      style={style}
      className="rounded-lg bg-neutral-700 p-4 shadow-sm hover:shadow-md text-neutral-100"
    >
      <h3 className="font-medium">{task.title}</h3>
      {task.description && (
        <p className="mt-2 text-sm text-neutral-400">{task.description}</p>
      )}
    </div>
  );
}
