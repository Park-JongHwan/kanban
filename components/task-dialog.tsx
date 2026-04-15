"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Task, Priority } from "@/types/kanban";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: { title: string; content: string; priority: Priority }) => Promise<void>;
  task?: Task;
}

function TaskForm({ 
  task, 
  onSubmit, 
  onCancel 
}: { 
  task?: Task; 
  onSubmit: (data: { title: string; content: string; priority: Priority }) => void;
  onCancel: () => void;
}) {
  const [title, setTitle] = useState(task?.title || "");
  const [content, setContent] = useState(task?.content || "");
  const [priority, setPriority] = useState<Priority>(task?.priority || "medium");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit({ title, content, priority });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 py-4">
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700">Title</label>
        <Input
          placeholder="Task title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border-slate-200 focus:ring-slate-900"
          required
        />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700">Description</label>
        <Textarea
          placeholder="What needs to be done?"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="min-h-[100px] border-slate-200 focus:ring-slate-900"
        />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700">Priority</label>
        <Select value={priority} onValueChange={(value: Priority | null) => value && setPriority(value)}>
          <SelectTrigger className="border-slate-200">
            <SelectValue placeholder="Select priority" />
          </SelectTrigger>
          <SelectContent className="bg-white">
            <SelectItem value="low">Low</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="high">High</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <DialogFooter className="pt-4">
        <Button
          type="button"
          variant="ghost"
          onClick={onCancel}
          className="text-slate-500 hover:text-slate-700"
        >
          Cancel
        </Button>
        <Button type="submit" className="bg-slate-900 hover:bg-slate-800 text-white">
          {task ? "Save Changes" : "Create Task"}
        </Button>
      </DialogFooter>
    </form>
  );
}

export default function TaskDialog({ open, onOpenChange, onSubmit, task }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] bg-white rounded-xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-slate-900">
            {task ? "Edit Task" : "Create New Task"}
          </DialogTitle>
        </DialogHeader>
        {/* Use key to reset form state when task changes or dialog opens */}
        <TaskForm 
          key={task?.id || (open ? "new" : "closed")} 
          task={task} 
          onSubmit={async (data) => {
            await onSubmit(data);
            onOpenChange(false);
          }} 
          onCancel={() => onOpenChange(false)} 
        />
      </DialogContent>
    </Dialog>
  );
}
