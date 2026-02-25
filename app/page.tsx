"use client";

import { useState } from "react";
import { StethoscopeIcon } from "lucide-react";
import { TimelineForm } from "@/components/TimelineForm";
import { TimelineDisplay } from "@/components/TimelineDisplay";
import { DEFAULT_MILESTONES, generateMilestones } from "@/lib/milestones";
import { Milestone, TimelineConfig } from "@/lib/types";

export default function Home() {
  const [milestones, setMilestones] = useState<Milestone[]>(DEFAULT_MILESTONES);
  const [hasGenerated, setHasGenerated] = useState(false);

  function handleGenerate(config: TimelineConfig) {
    setMilestones(generateMilestones(config));
    setHasGenerated(true);
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600">
              <StethoscopeIcon className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-900">
                Non-Traditional Pre-Med Timeline
              </h1>
              <p className="text-xs text-slate-500">
                A roadmap for career-changers on the path to medicine
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Form */}
        <TimelineForm onGenerate={handleGenerate} />

        {/* Timeline section */}
        <section className="mt-10">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-800">
                {hasGenerated ? "Your Custom Timeline" : "Default Career-Changer Path"}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {hasGenerated
                  ? "Click any milestone to expand its action items."
                  : "A realistic sample path shown below. Fill out the form above and click Generate to personalize it."}
              </p>
            </div>
            <span className="hidden sm:inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 border border-blue-200">
              {milestones.length} milestones
            </span>
          </div>

          <TimelineDisplay milestones={milestones} />
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs text-slate-400">
            Timelines are illustrative and based on typical pre-med trajectories.
            Always consult a pre-health advisor for personalized guidance.
          </p>
        </div>
      </footer>
    </div>
  );
}
