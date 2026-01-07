import Link from 'next/link';
import { getAllAgents } from '@/lib/agents';
import { AgentGrid } from '@/components/agent-grid';
import { Search, Sparkles } from 'lucide-react';

export default function HomePage() {
  const agents = getAllAgents();
  const featuredAgents = agents.slice(0, 6); // Show first 6 agents

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="border-b bg-gradient-to-b from-muted/50 to-background">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full border bg-background/50 text-sm">
              <Sparkles className="h-4 w-4" />
              <span>Discover Claude Code Agents</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Claude Agent Hub
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Browse, install, and share agents for Claude Code. Enhance your development workflow with community-built tools.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/agents"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-8 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                <Search className="h-4 w-4" />
                Browse All Agents
              </Link>
              <Link
                href="#featured"
                className="inline-flex items-center justify-center gap-2 rounded-lg border bg-background px-8 py-3 text-sm font-medium hover:bg-accent transition-colors"
              >
                View Featured
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Agents */}
      <section id="featured" className="container mx-auto px-4 py-16">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Featured Agents</h2>
          <p className="text-muted-foreground">
            Popular and recommended agents from the community
          </p>
        </div>
        {featuredAgents.length > 0 ? (
          <AgentGrid agents={featuredAgents} />
        ) : (
          <div className="text-center py-12 border rounded-lg">
            <p className="text-muted-foreground">
              No agents available yet. Check back soon!
            </p>
          </div>
        )}
        {agents.length > 6 && (
          <div className="mt-8 text-center">
            <Link
              href="/agents"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              View all {agents.length} agents
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
