"use client";

import { useEffect, useState } from "react";
import {
  ClipboardList,
  Plus,
  Loader2,
  X,
  CheckCircle,
  Clock,
  Circle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGrcAuth } from "@/lib/grc/auth-context";
import { GrcPageHeader } from "@/components/grc/GrcPageHeader";
import { DemoBanner } from "@/components/grc/DemoBanner";
import { getTasks, addTask, updateTask, deleteTask } from "@/lib/grc/demo-store";
import type { Task, TaskStatus, TaskPriority } from "@/lib/grc/types";

const PRIORITY_COLOURS: Record<TaskPriority, string> = {
  low: "bg-muted text-muted-foreground",
  medium: "bg-blue/10 text-blue",
  high: "bg-amber/10 text-amber",
  critical: "bg-red/10 text-red",
};

const STATUS_ICONS: Record<TaskStatus, typeof Circle> = {
  todo: Circle,
  in_progress: Clock,
  done: CheckCircle,
};

const STATUS_LABELS: Record<TaskStatus, string> = {
  todo: "To Do",
  in_progress: "In Progress",
  done: "Done",
};

export default function TasksPage() {
  const { isLoading, isDemo, org } = useGrcAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showForm, setShowForm] = useState(false);

  // Form
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("medium");
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    if (!isLoading) setTasks(getTasks());
  }, [isLoading]);

  function handleAdd() {
    if (!org || !title) return;
    addTask({
      org_id: org.id,
      title,
      description,
      priority,
      status: "todo",
      assignee_id: null,
      due_date: dueDate || null,
      linked_control_id: null,
      linked_risk_id: null,
      effort_estimate: null,
      created_by: null,
    });
    setTasks(getTasks());
    setTitle("");
    setDescription("");
    setPriority("medium");
    setDueDate("");
    setShowForm(false);
  }

  function handleStatusChange(id: string, status: TaskStatus) {
    updateTask(id, { status });
    setTasks(getTasks());
  }

  function handleDeleteTask(id: string) {
    deleteTask(id);
    setTasks(getTasks());
  }

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue" />
      </div>
    );
  }

  const columns: TaskStatus[] = ["todo", "in_progress", "done"];

  return (
    <div>
      {isDemo && <DemoBanner />}

      <GrcPageHeader
        title="Tasks"
        description="Track remediation tasks and action items."
        action={
          <Button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue hover:bg-blue/90"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Task
          </Button>
        }
      />

      {/* Add Task Form */}
      {showForm && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-base">New Task</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="task-title">Title *</Label>
              <Input
                id="task-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Enable MFA on all admin accounts"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="task-desc">Description</Label>
              <Textarea
                id="task-desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Details about what needs to be done..."
                rows={2}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Priority</Label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as TaskPriority)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label>Due Date</Label>
                <Input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button onClick={handleAdd} disabled={!title} className="bg-blue hover:bg-blue/90">
                Create Task
              </Button>
              <Button variant="outline" onClick={() => setShowForm(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Task Board */}
      {tasks.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <ClipboardList className="h-12 w-12 text-muted-foreground/30 mb-4" />
            <h3 className="text-lg font-semibold text-navy mb-2">
              No Tasks Yet
            </h3>
            <p className="text-sm text-muted-foreground mb-4 max-w-md">
              Create tasks to track your remediation efforts and compliance
              action items.
            </p>
            <Button
              onClick={() => setShowForm(true)}
              className="bg-blue hover:bg-blue/90"
            >
              <Plus className="mr-2 h-4 w-4" />
              Create Your First Task
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-3">
          {columns.map((col) => {
            const Icon = STATUS_ICONS[col];
            const colTasks = tasks.filter((t) => t.status === col);
            return (
              <div key={col}>
                <div className="flex items-center gap-2 mb-3">
                  <Icon className="h-4 w-4 text-muted-foreground" />
                  <h3 className="text-sm font-semibold text-navy">
                    {STATUS_LABELS[col]}
                  </h3>
                  <Badge variant="secondary" className="ml-auto">
                    {colTasks.length}
                  </Badge>
                </div>
                <div className="space-y-2">
                  {colTasks.map((task) => (
                    <Card key={task.id}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="text-sm font-medium text-navy">
                              {task.title}
                            </p>
                            {task.description && (
                              <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                                {task.description}
                              </p>
                            )}
                            <div className="mt-2 flex items-center gap-2">
                              <Badge
                                variant="secondary"
                                className={PRIORITY_COLOURS[task.priority]}
                              >
                                {task.priority}
                              </Badge>
                              {task.due_date && (
                                <span className="text-xs text-muted-foreground">
                                  Due{" "}
                                  {new Date(task.due_date).toLocaleDateString()}
                                </span>
                              )}
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteTask(task.id)}
                            className="h-7 w-7 shrink-0 text-muted-foreground hover:text-red"
                          >
                            <X className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                        <div className="mt-3 flex gap-1">
                          {columns
                            .filter((s) => s !== task.status)
                            .map((s) => (
                              <button
                                key={s}
                                onClick={() =>
                                  handleStatusChange(task.id, s)
                                }
                                className="rounded px-2 py-1 text-xs text-muted-foreground hover:bg-muted transition-colors"
                              >
                                Move to {STATUS_LABELS[s]}
                              </button>
                            ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
