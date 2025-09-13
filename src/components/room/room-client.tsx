
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChatInterface } from "@/components/room/chat-interface";
import { ParticipantsList } from "@/components/room/participants-list";
import { PomodoroTimer } from "@/components/room/pomodoro-timer";
import { ResourcesBoard } from "@/components/room/resources-board";
import { SessionSummaryDialog } from "@/components/room/session-summary-dialog";
import type { Message, Resource } from "@/lib/types";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { FileText } from 'lucide-react';

const initialMessagesData: Message[] = [
  { id: '1', text: "Hey everyone, ready to start studying for the finals?", participant: { id: '1', name: 'Alex', avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar-1')?.imageUrl || '' }, timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString() },
  { id: '2', text: "Yep! I've got my coffee ready. Let's do this.", participant: { id: '2', name: 'Maria', avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar-2')?.imageUrl || '' }, timestamp: new Date(Date.now() - 1000 * 60 * 4).toISOString() },
  { id: '3', text: "I'm a bit confused about the Chapter 4 concepts. Can we go over that?", participant: { id: '3', name: 'Kenji', avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar-3')?.imageUrl || '' }, timestamp: new Date(Date.now() - 1000 * 60 * 3).toISOString() },
  { id: '4', text: "Sure, Kenji. I have some notes on that. I'll add it to the resources board.", participant: { id: '4', name: 'Sarah', avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar-4')?.imageUrl || '' }, timestamp: new Date(Date.now() - 1000 * 60 * 2).toISOString() },
];

const initialResourcesData: Resource[] = [
  { id: '1', title: "Project Brief.pdf", url: "#", addedBy: "Alex" },
  { id: '2', title: "Figma Designs", url: "#", addedBy: "Maria" },
  { id: '3', title: "API Documentation", url: "#", addedBy: "Kenji" },
];

export function RoomClient({ roomId }: { roomId: string }) {
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessagesData);
  const [resources, setResources] = useState<Resource[]>(initialResourcesData);

  return (
    <>
      <div className="container mx-auto p-4 flex-1">
        <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold font-headline">
                Study Room: <span className="text-primary">{roomId}</span>
            </h1>
            <Button onClick={() => setIsSummaryOpen(true)}>
                <FileText className="mr-2 h-4 w-4" />
                End Session & Summarize
            </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-[calc(100vh-150px)]">
          <div className="lg:col-span-1 flex flex-col gap-4">
            <PomodoroTimer />
            <ParticipantsList />
          </div>
          <div className="lg:col-span-2 h-full">
            <ChatInterface messages={messages} setMessages={setMessages} />
          </div>
          <div className="lg:col-span-1 h-full">
            <ResourcesBoard resources={resources} setResources={setResources} />
          </div>
        </div>
      </div>

      <SessionSummaryDialog
        isOpen={isSummaryOpen}
        onOpenChange={setIsSummaryOpen}
        messages={messages}
        resources={resources}
        roomName={roomId}
      />
    </>
  );
}
