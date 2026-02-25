"use client";

import { useState } from "react";
import {
  ChevronDownIcon,
  ChevronUpIcon,
  ClockIcon,
  BookOpenIcon,
  HeartPulseIcon,
  StethoscopeIcon,
  BrainCircuitIcon,
  FileTextIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Milestone, MilestoneCategory } from "@/lib/types";

type CategoryConfig = {
  label: string;
  dotClass: string;
  badgeClass: string;
  dateClass: string;
  Icon: React.ElementType;
};

const categoryConfig: Record<MilestoneCategory, CategoryConfig> = {
  education: {
    label: "Education",
    dotClass: "bg-blue-600",
    badgeClass: "bg-blue-50 text-blue-700 border border-blue-200",
    dateClass: "text-blue-600",
    Icon: BookOpenIcon,
  },
  clinical: {
    label: "Clinical",
    dotClass: "bg-emerald-600",
    badgeClass: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    dateClass: "text-emerald-600",
    Icon: HeartPulseIcon,
  },
  shadowing: {
    label: "Shadowing",
    dotClass: "bg-violet-600",
    badgeClass: "bg-violet-50 text-violet-700 border border-violet-200",
    dateClass: "text-violet-600",
    Icon: StethoscopeIcon,
  },
  exam: {
    label: "Exam Prep",
    dotClass: "bg-amber-500",
    badgeClass: "bg-amber-50 text-amber-700 border border-amber-200",
    dateClass: "text-amber-600",
    Icon: BrainCircuitIcon,
  },
  application: {
    label: "Application",
    dotClass: "bg-rose-600",
    badgeClass: "bg-rose-50 text-rose-700 border border-rose-200",
    dateClass: "text-rose-600",
    Icon: FileTextIcon,
  },
};

function MilestoneCard({
  milestone,
  isExpanded,
  onToggle,
}: {
  milestone: Milestone;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const config = categoryConfig[milestone.category];
  const { Icon } = config;

  return (
    <Card
      onClick={onToggle}
      className={cn(
        "cursor-pointer border border-slate-200 bg-white shadow-sm",
        "transition-all duration-200 hover:shadow-md hover:border-slate-300",
        isExpanded && "border-slate-300 shadow-md"
      )}
    >
      <CardContent className="p-4">
        {/* Date + Category Badge */}
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-1.5">
            {milestone.isOngoing && (
              <ClockIcon className="h-3 w-3 text-slate-400" />
            )}
            <span
              className={cn(
                "text-[11px] font-bold uppercase tracking-widest",
                config.dateClass
              )}
            >
              {milestone.date}
            </span>
          </div>
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
              config.badgeClass
            )}
          >
            <Icon className="h-2.5 w-2.5" />
            {config.label}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-sm font-semibold text-slate-800 leading-snug mb-1.5">
          {milestone.title}
        </h3>

        {/* Description */}
        <p className="text-xs text-slate-500 leading-relaxed">
          {milestone.description}
        </p>

        {/* Expand toggle */}
        <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-slate-100">
          <span className="text-[11px] text-slate-400 font-medium">
            {isExpanded ? "Collapse details" : "View action items"}
          </span>
          {isExpanded ? (
            <ChevronUpIcon className="h-4 w-4 text-slate-400" />
          ) : (
            <ChevronDownIcon className="h-4 w-4 text-slate-400" />
          )}
        </div>

        {/* Expanded detail list */}
        {isExpanded && (
          <ul className="mt-3 space-y-2">
            {milestone.details.map((detail, i) => (
              <li key={i} className="flex items-start gap-2.5 text-xs text-slate-600 leading-relaxed">
                <span
                  className={cn(
                    "mt-[5px] h-1.5 w-1.5 rounded-full shrink-0",
                    config.dotClass
                  )}
                />
                {detail}
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}

interface TimelineDisplayProps {
  milestones: Milestone[];
}

export function TimelineDisplay({ milestones }: TimelineDisplayProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  function handleToggle(id: string) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  if (milestones.length === 0) return null;

  return (
    <div className="relative">
      {/* Vertical center line — desktop */}
      <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-slate-200" />

      {/* Vertical left line — mobile */}
      <div className="md:hidden absolute left-6 top-0 bottom-0 w-px bg-slate-200" />

      <div className="space-y-8 py-2">
        {milestones.map((milestone, index) => {
          const isLeft = index % 2 === 0;
          const config = categoryConfig[milestone.category];
          const isExpanded = expandedId === milestone.id;

          return (
            <div key={milestone.id} className="relative">
              {/* Timeline dot */}
              <div
                className={cn(
                  "absolute z-10 rounded-full border-[3px] border-white shadow-md",
                  // Mobile: on left line
                  "left-6 top-5 -translate-x-1/2 h-4 w-4",
                  // Desktop: on center line
                  "md:left-1/2 md:top-5 md:h-4 md:w-4",
                  config.dotClass
                )}
              />

              {/* Mobile layout — all cards on right of left line */}
              <div className="md:hidden pl-14 pr-2">
                <MilestoneCard
                  milestone={milestone}
                  isExpanded={isExpanded}
                  onToggle={() => handleToggle(milestone.id)}
                />
              </div>

              {/* Desktop layout — two-column grid */}
              <div className="hidden md:grid md:grid-cols-2">
                {/* Left column */}
                <div className="pr-10">
                  {isLeft && (
                    <MilestoneCard
                      milestone={milestone}
                      isExpanded={isExpanded}
                      onToggle={() => handleToggle(milestone.id)}
                    />
                  )}
                </div>

                {/* Right column */}
                <div className="pl-10">
                  {!isLeft && (
                    <MilestoneCard
                      milestone={milestone}
                      isExpanded={isExpanded}
                      onToggle={() => handleToggle(milestone.id)}
                    />
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
