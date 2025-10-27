import { Checkbox } from "@/components/ui/checkbox";
import { tasks } from "@/lib/data";
import type { TaskStatus } from "@/lib/types";
import { format, isPast, isToday } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

function TaskItem({ task }: { task: (typeof tasks)[0] }) {
  const dueDate = new Date(task.dueDate);
  const isOverdue = isPast(dueDate) && !isToday(dueDate);

  return (
    <div className="flex items-start gap-3 rounded-lg border bg-card p-3 shadow-sm">
      <Checkbox id={`task-${task.id}`} className="mt-1" checked={task.status === "Completed"} />
      <div className="grid gap-1">
        <label htmlFor={`task-${task.id}`} className="font-medium cursor-pointer">{task.title}</label>
        <div className="text-sm text-muted-foreground">
          For <Link href={`/dashboard/leads/${task.leadId}`} className="text-primary hover:underline">{task.leadName}</Link>
          <time className={`ml-2 ${isOverdue ? 'text-destructive' : ''}`}>
            {format(dueDate, "MMM d")}
          </time>
        </div>
      </div>
    </div>
  );
}

export default function TasksPage() {
  const tasksByStatus: Record<TaskStatus, (typeof tasks)> = {
    'Pending': tasks.filter(t => t.status === 'Pending'),
    'In Progress': tasks.filter(t => t.status === 'In Progress'),
    'Completed': tasks.filter(t => t.status === 'Completed'),
  };

  return (
    <div className="flex flex-col gap-6">
        <div className="flex items-center">
            <div>
                <h1 className="font-headline text-3xl font-bold tracking-tight">
                    Tasks
                </h1>
                <p className="text-muted-foreground">Manage your sales tasks and activities.</p>
            </div>
            <div className="ml-auto flex items-center gap-2">
                <Button>
                    <PlusCircle className="h-4 w-4 mr-2"/>
                    Add Task
                </Button>
            </div>
        </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {(Object.keys(tasksByStatus) as TaskStatus[]).map(status => (
          <Card key={status}>
            <CardHeader>
              <CardTitle className="font-headline">{status}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {tasksByStatus[status].length > 0 ? (
                tasksByStatus[status].map(task => <TaskItem key={task.id} task={task} />)
              ) : (
                <p className="text-muted-foreground text-sm">No tasks in this category.</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
