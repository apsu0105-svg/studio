
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Participant } from "@/lib/types";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Users } from "lucide-react";

const participantsData: Participant[] = [
  { id: '1', name: 'Alex', avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar-1')?.imageUrl || '' },
  { id: '2', name: 'Maria', avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar-2')?.imageUrl || '' },
  { id: '3', name: 'Kenji', avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar-3')?.imageUrl || '' },
  { id: '4', name: 'Sarah', avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar-4')?.imageUrl || '' },
];


export function ParticipantsList() {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Users className="mr-2 h-5 w-5" />
          Participants ({participantsData.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {participantsData.map((participant) => (
            <li key={participant.id} className="flex items-center space-x-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src={participant.avatarUrl} alt={participant.name} />
                <AvatarFallback>{participant.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <span className="font-medium">{participant.name}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
