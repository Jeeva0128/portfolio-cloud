"use client";

import { useQuery } from "@tanstack/react-query";
import { 
  CheckCircle2, 
  Clock, 
  ListTodo,
  TrendingUp,
  AlertCircle
} from "lucide-react";
import { taskflowApi } from "@/lib/taskflow-api";
import { useTaskflowAuth } from "@/store/taskflow-auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardPage() {
  const { user } = useTaskflowAuth();

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['task-stats'],
    queryFn: () => taskflowApi.tasks.getStats(),
  });

  const { data: tasksData, isLoading: tasksLoading } = useQuery({
    queryKey: ['tasks', 'recent'],
    queryFn: () => taskflowApi.tasks.getAll(),
  });

  // Handle various possible response formats gracefully
  const tasks = tasksData?.tasks || tasksData?.data || tasksData || [];
  const recentTasks = Array.isArray(tasks) ? tasks.slice(0, 5) : [];
  
  // Calculate stats from tasks if the /stats endpoint fails or returns unexpected format
  const parsedStats = stats?.data || stats || {};
  const totalTasks = parsedStats.total || tasks.length || 0;
  const completedTasks = parsedStats.completed || tasks.filter((t: any) => t.status === 'completed').length || 0;
  const pendingTasks = parsedStats.pending || tasks.filter((t: any) => t.status === 'pending').length || 0;
  const inProgressTasks = parsedStats.inProgress || tasks.filter((t: any) => t.status === 'in-progress').length || 0;
  const overdueTasks = parsedStats.overdue || 0; // Often calculated on backend

  const progressPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-white">
          {getGreeting()}, {user?.name?.split(' ')[0] || 'User'}
        </h1>
        <p className="text-neutral-400">
          Here is what's happening with your projects today.
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-neutral-900 border-neutral-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-neutral-300">Total Tasks</CardTitle>
            <ListTodo className="h-4 w-4 text-neutral-500" />
          </CardHeader>
          <CardContent>
            {statsLoading || tasksLoading ? (
              <Skeleton className="h-8 w-20 bg-neutral-800" />
            ) : (
              <div className="text-2xl font-bold text-white">{totalTasks}</div>
            )}
          </CardContent>
        </Card>
        
        <Card className="bg-neutral-900 border-neutral-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-neutral-300">Completed</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            {statsLoading || tasksLoading ? (
              <Skeleton className="h-8 w-20 bg-neutral-800" />
            ) : (
              <div className="text-2xl font-bold text-white">{completedTasks}</div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-neutral-900 border-neutral-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-neutral-300">In Progress</CardTitle>
            <Clock className="h-4 w-4 text-indigo-500" />
          </CardHeader>
          <CardContent>
            {statsLoading || tasksLoading ? (
              <Skeleton className="h-8 w-20 bg-neutral-800" />
            ) : (
              <div className="text-2xl font-bold text-white">{inProgressTasks}</div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-neutral-900 border-neutral-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-neutral-300">Overdue</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            {statsLoading || tasksLoading ? (
              <Skeleton className="h-8 w-20 bg-neutral-800" />
            ) : (
              <div className="text-2xl font-bold text-white">{overdueTasks}</div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Main Content Area */}
      <div className="grid gap-6 md:grid-cols-7">
        <Card className="md:col-span-4 bg-neutral-900 border-neutral-800">
          <CardHeader>
            <CardTitle className="text-white">Productivity Overview</CardTitle>
            <CardDescription className="text-neutral-400">Your task completion rate</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="flex items-center justify-center py-8">
              <div className="relative h-40 w-40">
                <svg className="h-full w-full" viewBox="0 0 100 100">
                  {/* Background Circle */}
                  <circle
                    className="text-neutral-800 stroke-current"
                    strokeWidth="10"
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                  ></circle>
                  {/* Progress Circle */}
                  <circle
                    className="text-indigo-500 stroke-current transition-all duration-1000 ease-in-out"
                    strokeWidth="10"
                    strokeLinecap="round"
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                    strokeDasharray={`${progressPercentage * 2.51} 251.2`}
                    transform="rotate(-90 50 50)"
                  ></circle>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold text-white">{progressPercentage}%</span>
                  <span className="text-xs text-neutral-400">Completed</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-3 bg-neutral-900 border-neutral-800">
          <CardHeader>
            <CardTitle className="text-white">Recent Tasks</CardTitle>
            <CardDescription className="text-neutral-400">Your latest activities</CardDescription>
          </CardHeader>
          <CardContent>
            {tasksLoading ? (
              <div className="space-y-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex items-center gap-4">
                    <Skeleton className="h-4 w-4 rounded-full bg-neutral-800" />
                    <div className="space-y-2 flex-1">
                      <Skeleton className="h-4 w-3/4 bg-neutral-800" />
                      <Skeleton className="h-3 w-1/2 bg-neutral-800" />
                    </div>
                  </div>
                ))}
              </div>
            ) : recentTasks.length > 0 ? (
              <div className="space-y-6">
                {recentTasks.map((task: any) => (
                  <div key={task._id} className="flex items-start gap-4">
                    <div className="mt-1">
                      {task.status === 'completed' ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      ) : task.status === 'in-progress' ? (
                        <Clock className="h-4 w-4 text-indigo-500" />
                      ) : (
                        <div className="h-4 w-4 rounded-full border-2 border-neutral-600" />
                      )}
                    </div>
                    <div className="space-y-1">
                      <p className={`text-sm font-medium leading-none ${task.status === 'completed' ? 'text-neutral-500 line-through' : 'text-neutral-200'}`}>
                        {task.title}
                      </p>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          task.priority === 'high' ? 'bg-red-500/10 text-red-400' :
                          task.priority === 'medium' ? 'bg-yellow-500/10 text-yellow-400' :
                          'bg-emerald-500/10 text-emerald-400'
                        }`}>
                          {task.priority || 'medium'}
                        </span>
                        {task.dueDate && (
                          <span className="text-xs text-neutral-500">
                            Due {new Date(task.dueDate).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <div className="h-12 w-12 rounded-full bg-neutral-800/50 flex items-center justify-center mb-3">
                  <CheckCircle2 className="h-6 w-6 text-neutral-500" />
                </div>
                <p className="text-sm font-medium text-neutral-300">No tasks yet</p>
                <p className="text-xs text-neutral-500 mt-1 max-w-[200px]">
                  You're all caught up! Create a new task to get started.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
