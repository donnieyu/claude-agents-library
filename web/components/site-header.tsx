import Link from 'next/link';
import { Code2 } from 'lucide-react';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-lg hover:opacity-80 transition-opacity">
            <Code2 className="h-6 w-6" />
            <span>Claude Agent Hub</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/agents"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Browse Agents
            </Link>
            <Link
              href="/categories"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Categories
            </Link>
            <Link
              href="/getting-started"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Get Started
            </Link>
            <Link
              href="/contribute"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Contribute
            </Link>
          </nav>

          {/* Mobile menu button - placeholder for future */}
          <div className="md:hidden">
            <Link
              href="/agents"
              className="text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              Menu
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
