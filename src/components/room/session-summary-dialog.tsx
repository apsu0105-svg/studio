
"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { summarizeSession, SummarizeSessionOutput } from "@/ai/flows/ai-session-summary";
import type { Message, Resource } from "@/lib/types";
import { ScrollArea } from "../ui/scroll-area";
import { Skeleton } from "../ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { AlertCircle, Check, FileText, Lightbulb, ListTodo } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface SessionSummaryDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  messages: Message[];
  resources: Resource[];
  roomName: string;
}

const LoadingSkeleton = () => (
  <div className="space-y-6">
    <div className="space-y-2">
      <Skeleton className="h-6 w-1/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
    </div>
    <div className="space-y-2">
      <Skeleton className="h-6 w-1/3" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-2/3" />
    </div>
    <div className="space-y-2">
      <Skeleton className="h-6 w-1/2" />
      <Skeleton className="h-4 w-full" />
    </div>
  </div>
);

export function SessionSummaryDialog({ isOpen, onOpenChange, messages, resources, roomName }: SessionSummaryDialogProps) {
  const [summary, setSummary] = useState<SummarizeSessionOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleGenerateSummary = async () => {
    setIsLoading(true);
    setError(null);
    setSummary(null);

    const transcript = messages.map(msg => `${msg.participant.name}: ${msg.text}`).join('\n');
    const resourceList = resources.map(res => `- ${res.title}: ${res.url}`);

    try {
      const result = await summarizeSession({ transcript, resources: resourceList });
      setSummary(result);
    } catch (e) {
      console.error(e);
      const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
      setError(errorMessage);
      toast({
        variant: "destructive",
        title: "Error Generating Summary",
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenChange = (open: boolean) => {
    onOpenChange(open);
    if(open) {
      handleGenerateSummary();
    } else {
      setSummary(null);
      setError(null);
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="text-2xl font-headline">Session Summary: <span className="text-primary">{roomName}</span></DialogTitle>
          <DialogDescription>
            An AI-generated summary of your study session.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="flex-1 pr-6 -mr-6">
          <div className="py-4 space-y-6">
            {isLoading && <LoadingSkeleton />}
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {summary && (
              <div className="space-y-6">
                <div className="prose prose-sm dark:prose-invert max-w-none">
                  <h3 className="flex items-center gap-2 font-headline text-lg"><FileText className="h-5 w-5 text-primary" />Key Discussion Points</h3>
                  <div dangerouslySetInnerHTML={{ __html: summary.summary.replace(/\*/g, '•').replace(/\n/g, '<br />') }} />
                  
                  <h3 className="flex items-center gap-2 font-headline text-lg mt-6"><ListTodo className="h-5 w-5 text-primary" />Next Steps</h3>
                  <div dangerouslySetInnerHTML={{ __html: summary.nextSteps.replace(/\*/g, '•').replace(/\n/g, '<br />') }} />

                  <h3 className="flex items-center gap-2 font-headline text-lg mt-6"><Lightbulb className="h-5 w-5 text-primary" />Unanswered Questions</h3>
                  {summary.unansweredQuestions && summary.unansweredQuestions.toLowerCase() !== "none" ? (
                    <div dangerouslySetInnerHTML={{ __html: summary.unansweredQuestions.replace(/\*/g, '•').replace(/\n/g, '<br />') }} />
                  ) : (
                    <p className="text-muted-foreground italic">No unanswered questions were detected.</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
        <DialogFooter>
          <Button onClick={() => onOpenChange(false)}>
            <Check className="mr-2 h-4 w-4" /> Done
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
