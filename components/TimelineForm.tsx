"use client";

import { useState } from "react";
import { CalendarDaysIcon, ArrowRightIcon } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TimelineConfig } from "@/lib/types";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const POST_BACC_YEARS = ["2024", "2025", "2026", "2027"];
const TARGET_YEARS = ["2027", "2028", "2029"];

interface TimelineFormProps {
  onGenerate: (config: TimelineConfig) => void;
}

export function TimelineForm({ onGenerate }: TimelineFormProps) {
  const [targetYear, setTargetYear] = useState("2028");
  const [postBaccMonth, setPostBaccMonth] = useState("May");
  const [postBaccYear, setPostBaccYear] = useState("2026");

  function handleGenerate() {
    onGenerate({ targetYear, postBaccMonth, postBaccYear });
  }

  return (
    <Card className="w-full shadow-sm border-slate-200 bg-white">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600">
            <CalendarDaysIcon className="h-5 w-5 text-white" />
          </div>
          <div>
            <CardTitle className="text-base font-semibold text-slate-800">
              Build Your Pre-Med Timeline
            </CardTitle>
            <CardDescription className="text-xs text-slate-500 mt-0.5">
              Enter your constraints and generate a personalized roadmap.
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {/* Target Year */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Target Med School Year
            </label>
            <Select value={targetYear} onValueChange={setTargetYear}>
              <SelectTrigger className="w-full h-10 text-sm border-slate-200 bg-white text-slate-800">
                <SelectValue placeholder="Select year" />
              </SelectTrigger>
              <SelectContent>
                {TARGET_YEARS.map((y) => (
                  <SelectItem key={y} value={y}>
                    {y}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Post-Bacc Month */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Post-Bacc Start Month
            </label>
            <Select value={postBaccMonth} onValueChange={setPostBaccMonth}>
              <SelectTrigger className="w-full h-10 text-sm border-slate-200 bg-white text-slate-800">
                <SelectValue placeholder="Select month" />
              </SelectTrigger>
              <SelectContent>
                {MONTHS.map((m) => (
                  <SelectItem key={m} value={m}>
                    {m}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Post-Bacc Year */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Post-Bacc Start Year
            </label>
            <Select value={postBaccYear} onValueChange={setPostBaccYear}>
              <SelectTrigger className="w-full h-10 text-sm border-slate-200 bg-white text-slate-800">
                <SelectValue placeholder="Select year" />
              </SelectTrigger>
              <SelectContent>
                {POST_BACC_YEARS.map((y) => (
                  <SelectItem key={y} value={y}>
                    {y}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button
          onClick={handleGenerate}
          className="mt-5 w-full h-10 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm"
        >
          Generate My Timeline
          <ArrowRightIcon className="ml-2 h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  );
}
