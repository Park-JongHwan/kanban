"use client";

import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Column, Task } from "@/types/kanban";
import KanbanTaskCard from "./kanban-task-card";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  column: Column;
  tasks: Task[];
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: string) => Promise<void>;
}

export default function KanbanColumn({ column, tasks, onEditTask, onDeleteTask }: Props) {
  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: column.id,
    data: {
      type: "Column",
      column,
    },
  });

  const style = {
    transition,
    transform: CSS.Translate.toString(transform),
  };

  if (isDragging) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="bg-slate-100/50 opacity-40 border-2 border-dashed border-slate-300 w-[350px] h-full min-h-[500px] rounded-xl flex flex-col"
      />
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-slate-100/40 w-[350px] h-full min-h-[500px] rounded-xl flex flex-col border border-slate-200/60 shadow-sm"
    >
      {/* Column Header */}
      <div
        {...attributes}
        {...listeners}
        className="p-4 flex items-center justify-between cursor-grab active:cursor-grabbing"
      >
        <div className="flex items-center gap-2">
          <h2 className="font-semibold text-slate-700">{column.title}</h2>
          <Badge variant="secondary" className="bg-slate-200/50 text-slate-600 hover:bg-slate-200/80">
            {tasks.length}
          </Badge>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
          <MoreHorizontal className="w-4 h-4" />
        </Button>
      </div>

      {/* Tasks Container */}
      <div className="flex flex-col gap-3 p-3 flex-grow overflow-y-auto scrollbar-hide">
        <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <KanbanTaskCard
              key={task.id}
              task={task}
              onEdit={() => onEditTask(task)}
              onDelete={async () => await onDeleteTask(task.id)}
            />
          ))}
        </SortableContext>
      </div>
    </div>
  );
}
