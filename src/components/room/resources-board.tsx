
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Link, Paperclip, PlusCircle } from "lucide-react";
import type { Resource } from "@/lib/types";

const initialResources: Resource[] = [
  { id: '1', title: "Project Brief.pdf", url: "#", addedBy: "Alex" },
  { id: '2', title: "Figma Designs", url: "#", addedBy: "Maria" },
  { id: '3', title: "API Documentation", url: "#", addedBy: "Kenji" },
];

export function ResourcesBoard({ resources, setResources }: { resources: Resource[], setResources: (r: Resource[]) => void }) {
  const [newResourceTitle, setNewResourceTitle] = useState("");
  const [newResourceUrl, setNewResourceUrl] = useState("");

  const handleAddResource = (e: React.FormEvent) => {
    e.preventDefault();
    if (newResourceTitle.trim() && newResourceUrl.trim()) {
      const newResource: Resource = {
        id: (resources.length + 1).toString(),
        title: newResourceTitle,
        url: newResourceUrl,
        addedBy: "Alex", // Mock user
      };
      setResources([...resources, newResource]);
      setNewResourceTitle("");
      setNewResourceUrl("");
    }
  };

  return (
    <Card className="h-full flex flex-col shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Paperclip className="mr-2 h-5 w-5" />
          Shared Resources
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col gap-4">
        <ul className="space-y-3 flex-grow overflow-y-auto pr-2">
          {resources.map((resource) => (
            <li key={resource.id} className="flex items-center justify-between p-2 rounded-md bg-muted/50 hover:bg-muted">
              <a href={resource.url} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 group">
                <Link className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                <div className="flex flex-col">
                  <span className="font-medium group-hover:underline">{resource.title}</span>
                  <span className="text-xs text-muted-foreground">Added by {resource.addedBy}</span>
                </div>
              </a>
            </li>
          ))}
        </ul>
        <form onSubmit={handleAddResource} className="space-y-2 pt-2 border-t">
          <Input 
            placeholder="Resource Title"
            value={newResourceTitle}
            onChange={(e) => setNewResourceTitle(e.target.value)}
          />
          <Input 
            placeholder="https://..."
            value={newResourceUrl}
            onChange={(e) => setNewResourceUrl(e.target.value)}
          />
          <Button type="submit" className="w-full" disabled={!newResourceTitle || !newResourceUrl}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Resource
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
