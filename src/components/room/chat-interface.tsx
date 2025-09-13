
"use client";

import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { Message, Participant } from "@/lib/types";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { MessageCircle, Send } from "lucide-react";
import { format, parseISO } from 'date-fns';

const participantsData: Participant[] = [
  { id: '1', name: 'Alex', avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar-1')?.imageUrl || '' },
  { id: '2', name: 'Maria', avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar-2')?.imageUrl || '' },
  { id: '3', name: 'Kenji', avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar-3')?.imageUrl || '' },
  { id: '4', name: 'Sarah', avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar-4')?.imageUrl || '' },
];

const initialMessages: Message[] = [
  { id: '1', text: "Hey everyone, ready to start studying for the finals?", participant: participantsData[0], timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString() },
  { id: '2', text: "Yep! I've got my coffee ready. Let's do this.", participant: participantsData[1], timestamp: new Date(Date.now() - 1000 * 60 * 4).toISOString() },
  { id: '3', text: "I'm a bit confused about the Chapter 4 concepts. Can we go over that?", participant: participantsData[2], timestamp: new Date(Date.now() - 1000 * 60 * 3).toISOString() },
  { id: '4', text: "Sure, Kenji. I have some notes on that. I'll add it to the resources board.", participant: participantsData[3], timestamp: new Date(Date.now() - 1000 * 60 * 2).toISOString() },
];


export function ChatInterface({ messages, setMessages }: { messages: Message[], setMessages: (m: Message[]) => void }) {
  const [newMessage, setNewMessage] = useState("");

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim()) {
      const message: Message = {
        id: (messages.length + 1).toString(),
        text: newMessage,
        participant: participantsData[0], // Mock current user is Alex
        timestamp: new Date().toISOString(),
      };
      setMessages([...messages, message]);
      setNewMessage("");
    }
  };

  return (
    <Card className="h-full flex flex-col shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center">
          <MessageCircle className="mr-2 h-5 w-5" />
          Chat
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden">
        <ScrollArea className="h-full pr-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div key={message.id} className="flex items-start space-x-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={message.participant.avatarUrl} alt={message.participant.name} />
                  <AvatarFallback>{message.participant.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-baseline space-x-2">
                    <span className="font-bold">{message.participant.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {format(parseISO(message.timestamp), 'p')}
                    </span>
                  </div>
                  <p className="text-sm">{message.text}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter className="pt-4 border-t">
        <form onSubmit={handleSendMessage} className="flex w-full space-x-2">
          <Input
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
          />
          <Button type="submit" size="icon">
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
