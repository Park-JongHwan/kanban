"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { createPortal } from "react-dom";
import { Column, Task } from "@/types/kanban";
import { INITIAL_COLUMNS, INITIAL_TASKS } from "@/lib/kanban-data";
import { kanbanApi } from "@/lib/api-client";
import KanbanColumn from "./kanban-column";
import KanbanTaskCard from "./kanban-task-card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import TaskDialog from "./task-dialog";
import { LogOut } from "lucide-react";

export default function KanbanBoard({ onLogout, username }: { onLogout: () => void; username: string }) {
  const [columns, setColumns] = useState<Column[]>(INITIAL_COLUMNS);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);

  // Load initial tasks
  useEffect(() => {
    const loadTasks = async () => {
      try {
        const tasks = await kanbanApi.getAllTasks();
        setTasks(tasks);
      } catch (error) {
        console.error("Failed to load tasks:", error);
      }
    };
    loadTasks();
  }, []);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );

  const onDragStart = (event: DragStartEvent) => {
    if (event.active.data.current?.type === "Task") {
      setActiveTask(event.active.data.current.task);
    }
  };

  const onDragEnd = (event: DragEndEvent) => {
    setActiveTask(null);
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const isActiveAColumn = active.data.current?.type === "Column";
    if (!isActiveAColumn) return;

    setColumns((columns) => {
      const activeColumnIndex = columns.findIndex((col) => col.id === activeId);
      const overColumnIndex = columns.findIndex((col) => col.id === overId);

      return arrayMove(columns, activeColumnIndex, overColumnIndex);
    });
  };

  const onDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const isActiveATask = active.data.current?.type === "Task";
    const isOverATask = over.data.current?.type === "Task";

    if (!isActiveATask) return;

    if (isActiveATask && isOverATask) {
      const activeTask = tasks.find((t) => t.id === activeId);
      const overTask = tasks.find((t) => t.id === overId);
      
      if (activeTask && overTask && activeTask.columnId !== overTask.columnId) {
        setTasks((tasks) =>
          tasks.map((task) =>
            task.id === activeId ? { ...task, columnId: overTask.columnId } : task
          )
        );
        kanbanApi.moveTask(activeId as string, overTask.columnId).catch((error) => {
          console.error("Failed to move task:", error);
          // Optionally rollback the local state
        });
      }
    }

    const isOverAColumn = over.data.current?.type === "Column";
    if (isActiveATask && isOverAColumn) {
      const activeTask = tasks.find((t) => t.id === activeId);
      const newColumnId = overId as string;
      
      if (activeTask && activeTask.columnId !== newColumnId) {
        setTasks((tasks) =>
          tasks.map((task) =>
            task.id === activeId ? { ...task, columnId: newColumnId } : task
          )
        );
        kanbanApi.moveTask(activeId as string, newColumnId).catch((error) => {
          console.error("Failed to move task:", error);
        });
      }
    }
  };

  const createTask = async (task: Omit<Task, "id" | "createdAt">) => {
    try {
      const newTask = await kanbanApi.createTask(task);
      setTasks((prev) => [...prev, newTask]);
    } catch (error) {
      console.error("Failed to create task:", error);
    }
  };

  const updateTask = async (updatedTask: Task) => {
    try {
      const result = await kanbanApi.updateTask(updatedTask.id, updatedTask);
      setTasks((prev) => prev.map((t) => (t.id === updatedTask.id ? result : t)));
    } catch (error) {
      console.error("Failed to update task:", error);
    }
  };

  const deleteTask = async (id: string) => {
    try {
      await kanbanApi.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (error) {
      console.error("Failed to delete task:", error);
    }
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsDialogOpen(true);
  };

  return (
    <div className="flex flex-col h-full w-full overflow-hidden bg-slate-50/50 p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Kanban Flow</h1>
          <p className="text-slate-500 mt-1">Manage your tasks with ease and precision.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 px-4 py-2 bg-white rounded-xl border border-slate-100 shadow-sm">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center overflow-hidden relative">
              <span className="text-xs font-bold text-slate-500">{username.charAt(0).toUpperCase()}</span>
            </div>
            <span className="text-sm font-medium text-slate-700 hidden sm:block">{username}</span>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onLogout}
              className="h-8 w-8 text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
          <Button 
            onClick={() => {
              setEditingTask(undefined);
              setIsDialogOpen(true);
            }}
            className="bg-slate-900 hover:bg-slate-800 text-white shadow-lg shadow-slate-200 transition-all active:scale-95"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Task
          </Button>
        </div>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={onDragStart}
        onDragOver={onDragOver}
        onDragEnd={onDragEnd}
      >
        <div className="flex gap-6 h-full overflow-x-auto pb-4">
          <SortableContext items={columns.map((col) => col.id)}>
            {columns.map((col) => (
              <KanbanColumn
                key={col.id}
                column={col}
                tasks={tasks.filter((t) => t.columnId === col.id)}
                onEditTask={handleEditTask}
                onDeleteTask={deleteTask}
              />
            ))}
          </SortableContext>
        </div>

        {typeof document !== "undefined" &&
          createPortal(
            <DragOverlay>
              {activeTask && (
                <KanbanTaskCard
                  task={activeTask}
                  onEdit={() => {}}
                  onDelete={async () => {}}
                  isOverlay
                />
              )}
            </DragOverlay>,
            document.body
          )}
      </DndContext>

      <TaskDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onSubmit={async (data) => {
          if (editingTask) {
            await updateTask({ ...editingTask, ...data });
          } else {
            await createTask({ ...data, columnId: "todo" });
          }
        }}
        task={editingTask}
      />
    </div>
  );
}
