import Link from 'next/link';
import { getAllAgents, getAllTags } from '@/lib/agents';
import { AgentsBrowser } from '@/components/agents-browser';

export default function AgentsPage() {
  const agents = getAllAgents();
  const tags = getAllTags();

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="border-b bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">Browse Agents</h1>
              <p className="text-muted-foreground">
                Discover all available Claude Code agents
              </p>
            </div>
            <Link
              href="/"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <AgentsBrowser agents={agents} tags={tags} />
      </div>
    </div>
  );
}
