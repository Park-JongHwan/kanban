"use client";

import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Task } from "@/types/kanban";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Trash2, Edit2 } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

interface Props {
  task: Task;
  onEdit: () => void;
  onDelete: () => Promise<void>;
  isOverlay?: boolean;
}

export default function KanbanTaskCard({ task, onEdit, onDelete, isOverlay }: Props) {
  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    data: {
      type: "Task",
      task,
    },
    disabled: isOverlay,
  });

  const style = {
    transition,
    transform: CSS.Translate.toString(transform),
  };

  const priorityColors = {
    low: "bg-blue-50 text-blue-600 border-blue-100",
    medium: "bg-amber-50 text-amber-600 border-amber-100",
    high: "bg-rose-50 text-rose-600 border-rose-100",
  };

  if (isDragging) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="opacity-30 bg-slate-200 border-2 border-dashed border-slate-300 h-[120px] min-h-[120px] rounded-lg"
      />
    );
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={cn(
        "group relative bg-white border border-slate-200 rounded-lg shadow-sm hover:shadow-md transition-all cursor-grab active:cursor-grabbing",
        isOverlay && "shadow-xl ring-2 ring-slate-900/5 rotate-2"
      )}
    >
      <Card className="border-0 shadow-none bg-transparent">
        <CardContent className="p-4 flex flex-col gap-3">
          <div className="flex items-start justify-between gap-2">
            <Badge 
              variant="outline" 
              className={cn("text-[10px] uppercase tracking-wider font-bold px-1.5 py-0", priorityColors[task.priority])}
            >
              {task.priority}
            </Badge>
            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit();
                }}
                className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-slate-600 transition-colors"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={async (e) => {
                  e.stopPropagation();
                  await onDelete();
                }}
                className="p-1 hover:bg-rose-50 rounded text-slate-400 hover:text-rose-600 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-slate-800 text-sm leading-tight mb-1">{task.title}</h3>
            <p className="text-slate-500 text-xs line-clamp-2 leading-relaxed">{task.content}</p>
          </div>

          <div className="flex items-center gap-2 mt-1">
            <Calendar className="w-3 h-3 text-slate-400" />
            <span className="text-[10px] font-medium text-slate-400">
              {format(new Date(task.createdAt), "MMM d, yyyy")}
            </span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
