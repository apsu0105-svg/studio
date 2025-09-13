
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Award, Clock, Flame, Zap, Pencil, History, Calendar, Timer } from "lucide-react";

export default function ProfilePage() {
  const profileImage = PlaceHolderImages.find(img => img.id === 'profile-main');

  const stats = [
    {
      icon: <Flame className="h-6 w-6 text-orange-500" />,
      label: "Study Streak",
      value: "12 days",
    },
    {
      icon: <Clock className="h-6 w-6 text-blue-500" />,
      label: "Total Study Hours",
      value: "128 hours",
    },
    {
      icon: <Zap className="h-6 w-6 text-yellow-500" />,
      label: "Sessions Completed",
      value: "42",
    },
  ];

  const badges = [
    { icon: <Award className="h-8 w-8 text-yellow-600" />, name: "Novice" },
    { icon: <Award className="h-8 w-8 text-gray-500" />, name: "Adept" },
    { icon: <Award className="h-8 w-8 text-amber-400" />, name: "Master" },
    { icon: <Award className="h-8 w-8 text-cyan-400" />, name: "Legend" },
  ];

  const sessionHistory = [
    { roomName: 'Finals Prep', date: '2024-05-28', duration: '50 mins' },
    { roomName: 'Thesis Writing Group', date: '2024-05-27', duration: '75 mins' },
    { roomName: '日本語を練習', date: '2024-05-26', duration: '25 mins' },
    { roomName: 'Quick Algo Review', date: '2024-05-24', duration: '25 mins' },
  ];


  return (
    <div className="container mx-auto max-w-4xl py-12 px-4">
      <div className="flex flex-col items-center space-y-8">
        <Card className="w-full">
          <CardContent className="p-6 flex flex-col md:flex-row items-center gap-6">
            <div className="relative">
              <Avatar className="h-32 w-32 border-2 border-primary">
                {profileImage && <AvatarImage src={profileImage.imageUrl} alt="User Profile" data-ai-hint={profileImage.imageHint} />}
                <AvatarFallback>A</AvatarFallback>
              </Avatar>
              <Button size="icon" variant="secondary" className="absolute bottom-0 right-0 rounded-full h-8 w-8">
                <Pencil className="h-4 w-4" />
              </Button>
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-3xl font-bold font-headline">Alex</h1>
              <p className="text-muted-foreground">alex@example.com</p>
              <p className="mt-2 text-sm max-w-md">
                Computer Science student passionate about machine learning and web development.
              </p>
            </div>
            <Button variant="outline" className="md:ml-auto">
              <Pencil className="mr-2 h-4 w-4" />
              Edit Profile
            </Button>
          </CardContent>
        </Card>

        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="flex items-center p-4 gap-4 hover:shadow-md transition-shadow">
              {stat.icon}
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-xl font-bold">{stat.value}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center"><Award className="mr-2 h-5 w-5" /> Badges</CardTitle>
              <CardDescription>Collect badges for your achievements.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-6">
              {badges.map((badge, index) => (
                <div key={index} className="flex flex-col items-center gap-2">
                  <div className="p-3 rounded-full bg-muted">
                    {badge.icon}
                  </div>
                  <Badge variant="secondary">{badge.name}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center"><History className="mr-2 h-5 w-5" /> Session History</CardTitle>
              <CardDescription>Review your past study sessions.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {sessionHistory.map((session, index) => (
                  <li key={index} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 rounded-lg bg-muted/50">
                    <p className="font-semibold">{session.roomName}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1 sm:mt-0">
                      <span className="flex items-center"><Calendar className="mr-1.5 h-4 w-4" />{session.date}</span>
                      <span className="flex items-center"><Timer className="mr-1.5 h-4 w-4" />{session.duration}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
