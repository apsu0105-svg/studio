
"use client";

import { navigateToRoom } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight } from "lucide-react";
import { useFormStatus } from "react-dom";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Joining..." : "Join Room"}
      <ArrowRight className="ml-2 h-4 w-4" />
    </Button>
  );
}

export function CreateRoomForm() {
  return (
    <form
      action={navigateToRoom}
      className="flex w-full max-w-md items-center space-x-2"
    >
      <Input
        name="roomName"
        type="text"
        placeholder="Enter a room name..."
        required
        className="text-base"
      />
      <SubmitButton />
    </form>
  );
}
