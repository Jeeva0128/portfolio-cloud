"use client";

import { FolderKanban, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ProjectsPage() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 h-[calc(100vh-12rem)] flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Projects</h1>
          <p className="text-neutral-400 text-sm">Organize your tasks into projects.</p>
        </div>
        <Button disabled className="bg-indigo-600/50 text-white/50 border-0 cursor-not-allowed">
          <Plus className="mr-2 h-4 w-4" /> New Project
        </Button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center border border-neutral-800 border-dashed rounded-xl bg-neutral-900/20">
        <div className="h-20 w-20 rounded-full bg-neutral-900 flex items-center justify-center mb-6">
          <FolderKanban className="h-10 w-10 text-indigo-500/50" />
        </div>
        <h2 className="text-xl font-semibold text-white mb-2">Projects Coming Soon</h2>
        <p className="text-neutral-400 max-w-md text-center mb-8">
          We are currently working on bringing powerful project management capabilities to TaskFlow. Stay tuned for the upcoming release!
        </p>
        <Button variant="outline" className="border-neutral-700 text-neutral-300 hover:bg-neutral-800" disabled>
          Notify me when available
        </Button>
      </div>
    </div>
  );
}
