import { ReactNode } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen">
      {/* Left section - Branding & Testimonial */}
      <div className="hidden lg:flex w-1/2 bg-neutral-900 border-r border-neutral-800 p-12 flex-col justify-between relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
        </div>
        
        <div className="relative z-10">
          <Link href="/taskflow-mini-project" className="flex items-center gap-2">
            <div className="h-8 w-8 bg-indigo-500 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">TaskFlow</span>
          </Link>
          
          <div className="mt-32">
            <h1 className="text-4xl font-bold text-white leading-tight">
              Manage your tasks with <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                unparalleled clarity.
              </span>
            </h1>
            <p className="mt-4 text-lg text-neutral-400 max-w-md">
              A premium productivity suite designed for modern teams who demand excellence in their workflow.
            </p>
          </div>
        </div>

        <div className="relative z-10 mt-auto">
          <div className="bg-neutral-950/50 backdrop-blur-xl border border-neutral-800/50 p-6 rounded-2xl inline-block max-w-lg">
            <p className="text-neutral-300 italic">
              "TaskFlow completely transformed how our engineering team operates. The interface is gorgeous, and the performance is unmatched."
            </p>
            <div className="mt-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-neutral-800 flex items-center justify-center text-sm font-medium">JD</div>
              <div>
                <p className="text-sm font-medium text-white">Jane Doe</p>
                <p className="text-xs text-neutral-500">VP of Engineering, TechCorp</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right section - Form */}
      <div className="flex-1 flex flex-col justify-center items-center p-8 bg-neutral-950 relative">
        <div className="w-full max-w-md relative z-10">
          {children}
        </div>
      </div>
    </div>
  );
}
