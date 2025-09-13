
import { Feather } from 'lucide-react';
import Link from 'next/link';
import { UserNav } from './user-nav';

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-card">
      <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
        <div className="flex gap-6 md:gap-10">
          <Link href="/" className="flex items-center space-x-2">
            <Feather className="h-6 w-6 text-primary" />
            <span className="inline-block font-bold font-headline text-lg">FocusFlock</span>
          </Link>
          <nav className="flex gap-6">
            <Link
              href="/profile"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              Profile
            </Link>
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-1">
            <UserNav />
          </nav>
        </div>
      </div>
    </header>
  );
}
