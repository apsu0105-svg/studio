
import Image from 'next/image';
import Link from 'next/link';
import { CreateRoomForm } from '@/components/home/create-room-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CheckCircle2, MessageCircle, Share2, Timer, Compass, History, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image');

  const features = [
    {
      icon: <Timer className="h-8 w-8 text-primary" />,
      title: 'Pomodoro Timer',
      description: 'Stay focused with configurable work and break sessions.',
    },
    {
      icon: <MessageCircle className="h-8 w-8 text-primary" />,
      title: 'Real-time Chat',
      description: 'Communicate with your study group without leaving the app.',
    },
    {
      icon: <Share2 className="h-8 w-8 text-primary" />,
      title: 'Shared Resources',
      description: 'Pin important documents, links, and notes for everyone to see.',
    },
    {
      icon: <CheckCircle2 className="h-8 w-8 text-primary" />,
      title: 'AI Summaries',
      description: 'Get AI-powered summaries of your study sessions automatically.',
    },
  ];

  const recentRooms = [
    { name: 'Finals Prep', topic: 'Computer Science', participants: 4, slug: 'finals-prep' },
    { name: '日本語を練習', topic: 'Language', participants: 2, slug: 'japanese-practice' },
    { name: 'Thesis Writing Group', topic: 'Academic Writing', participants: 5, slug: 'thesis-writing' },
  ];

  const exploreTopics = [
    { name: 'Mathematics', imageId: 'explore-math', slug: 'mathematics' },
    { name: 'Programming', imageId: 'explore-code', slug: 'programming' },
    { name: 'Writing', imageId: 'explore-writing', slug: 'writing' },
    { name: 'Languages', imageId: 'explore-language', slug: 'languages' },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-card">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                    Collaborate, Focus, and Achieve with FocusFlock
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    The all-in-one platform for productive group study sessions. Join a room and supercharge your learning.
                  </p>
                </div>
                <div className="w-full max-w-sm space-y-2">
                  <CreateRoomForm />
                </div>
              </div>
              {heroImage && (
                <Image
                  alt="Hero"
                  className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last lg:aspect-square"
                  src={heroImage.imageUrl}
                  width={600}
                  height={600}
                  data-ai-hint={heroImage.imageHint}
                  priority
                />
              )}
            </div>
          </div>
        </section>
        
        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Key Features</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Everything You Need for Success</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  FocusFlock combines proven productivity techniques with modern collaboration tools to help you and your team thrive.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-2 mt-12">
              {features.map((feature, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="flex flex-row items-center gap-4">
                    {feature.icon}
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="recent-rooms" className="w-full py-12 md:py-24 lg:py-32 bg-muted/50">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-card px-3 py-1 text-sm"><History className="inline-block mr-2 h-4 w-4" />Recent Activity</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Jump Back In</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Continue where you left off in your recent study sessions.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-12">
              {recentRooms.map((room) => (
                <Card key={room.name} className="flex flex-col">
                  <CardHeader>
                    <CardTitle>{room.name}</CardTitle>
                    <CardDescription>{room.topic}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Users className="mr-2 h-4 w-4" />
                      <span>{room.participants} participants</span>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Link href={`/rooms/${room.slug}`} className="w-full">
                      <Button className="w-full">Join Room</Button>
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="explore" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm"><Compass className="inline-block mr-2 h-4 w-4" />Explore</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Discover New Topics</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Find study rooms based on topics that interest you.
                </p>
              </div>
            </div>
            <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-12">
              {exploreTopics.map((topic) => {
                const topicImage = PlaceHolderImages.find(img => img.id === topic.imageId);
                return (
                  <Link key={topic.slug} href={`/rooms?topic=${topic.slug}`}>
                    <Card className="overflow-hidden group hover:shadow-xl transition-shadow">
                      {topicImage && (
                        <Image
                          alt={topic.name}
                          className="aspect-[4/3] object-cover w-full group-hover:scale-105 transition-transform"
                          src={topicImage.imageUrl}
                          width={400}
                          height={300}
                          data-ai-hint={topicImage.imageHint}
                        />
                      )}
                      <CardHeader>
                        <CardTitle>{topic.name}</CardTitle>
                      </CardHeader>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 FocusFlock. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="/">
            Terms of Service
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="/">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
