import { Metadata } from "next";
import { TaskflowProviders } from "@/components/taskflow/Providers";

export const metadata: Metadata = {
  title: "TaskFlow | Modern Task Management",
  description: "A premium SaaS productivity product for task management.",
};

export default function TaskflowLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50 selection:bg-indigo-500/30">
      <TaskflowProviders>
        {children}
      </TaskflowProviders>
    </div>
  );
}
