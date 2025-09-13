
"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Play, Pause, RefreshCw, Coffee, BookOpen } from "lucide-react";

type Mode = "work" | "shortBreak" | "longBreak";

const times: Record<Mode, number> = {
  work: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
};

export function PomodoroTimer() {
  const [mode, setMode] = useState<Mode>("work");
  const [time, setTime] = useState(times[mode]);
  const [isActive, setIsActive] = useState(false);
  const [cycles, setCycles] = useState(0);

  const switchMode = useCallback((newMode: Mode) => {
    setIsActive(false);
    setMode(newMode);
    setTime(times[newMode]);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive && time > 0) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime - 1);
      }, 1000);
    } else if (time === 0) {
      if (mode === "work") {
        const newCycles = cycles + 1;
        setCycles(newCycles);
        if (newCycles % 4 === 0) {
          switchMode("longBreak");
        } else {
          switchMode("shortBreak");
        }
      } else {
        switchMode("work");
      }
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, time, mode, cycles, switchMode]);

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => setTime(times[mode]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const progress = ((times[mode] - time) / times[mode]) * 100;

  const modeText = {
    work: "Time to Focus!",
    shortBreak: "Short Break",
    longBreak: "Long Break",
  };

  const ModeIcon = mode === 'work' ? BookOpen : Coffee;

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Pomodoro Timer</span>
          <ModeIcon className="h-5 w-5 text-muted-foreground" />
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center space-y-4">
        <div className="flex space-x-2">
          <Button variant={mode === 'work' ? 'default' : 'secondary'} size="sm" onClick={() => switchMode("work")}>Focus</Button>
          <Button variant={mode === 'shortBreak' ? 'default' : 'secondary'} size="sm" onClick={() => switchMode("shortBreak")}>Short Break</Button>
          <Button variant={mode === 'longBreak' ? 'default' : 'secondary'} size="sm" onClick={() => switchMode("longBreak")}>Long Break</Button>
        </div>
        
        <div className="relative h-48 w-48">
          <Progress value={progress} className="absolute h-full w-full rounded-full" />
          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-full bg-background m-2">
            <span className="text-4xl font-bold font-mono tracking-tighter">
              {formatTime(time)}
            </span>
            <p className="text-sm text-muted-foreground">{modeText[mode]}</p>
          </div>
        </div>

        <div className="flex space-x-4">
          <Button onClick={toggleTimer} size="lg">
            {isActive ? <Pause className="mr-2 h-5 w-5" /> : <Play className="mr-2 h-5 w-5" />}
            {isActive ? "Pause" : "Start"}
          </Button>
          <Button onClick={resetTimer} variant="outline" size="lg">
            <RefreshCw className="mr-2 h-5 w-5" />
            Reset
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
