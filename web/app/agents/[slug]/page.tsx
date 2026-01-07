import { notFound } from 'next/navigation';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getAllAgents, getAgentBySlug } from '@/lib/agents';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CopyButton } from '@/components/copy-button';
import { Download, Star, Tag, Lock, ArrowLeft, Package } from 'lucide-react';

interface AgentPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Generate static params for all agents
export async function generateStaticParams() {
  const agents = getAllAgents();
  return agents.map((agent) => ({
    slug: agent.slug,
  }));
}

export async function generateMetadata(props: AgentPageProps) {
  const params = await props.params;
  const agent = getAgentBySlug(params.slug);

  if (!agent) {
    return {
      title: 'Agent Not Found',
    };
  }

  return {
    title: `${agent.name} - Claude Agent Hub`,
    description: agent.description,
  };
}

export default async function AgentPage(props: AgentPageProps) {
  const params = await props.params;
  const agent = getAgentBySlug(params.slug);

  if (!agent) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="border-b bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          <Link
            href="/agents"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all agents
          </Link>

          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl font-bold mb-3">{agent.name}</h1>
              <p className="text-lg text-muted-foreground mb-4">{agent.description}</p>

              <div className="flex flex-wrap items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{agent.rating?.toFixed(1)}</span>
                  <span className="text-muted-foreground">(Community rating)</span>
                </div>
                <div className="flex items-center gap-1">
                  <Download className="h-4 w-4" />
                  <span className="font-medium">{agent.downloads?.toLocaleString()}</span>
                  <span className="text-muted-foreground">downloads</span>
                </div>
                <div className="flex items-center gap-1">
                  <Package className="h-4 w-4" />
                  <span className="font-medium">v{agent.version}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main column - README */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Documentation</CardTitle>
              </CardHeader>
              <CardContent>
                {agent.readme ? (
                  <div className="prose prose-neutral dark:prose-invert max-w-none">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {agent.readme}
                    </ReactMarkdown>
                  </div>
                ) : (
                  <p className="text-muted-foreground">No documentation available</p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Installation */}
            <Card>
              <CardHeader>
                <CardTitle>Installation</CardTitle>
                <CardDescription>
                  Quick install to your ~/.claude/ directory
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-3 rounded-lg bg-muted font-mono text-sm break-all">
                    {agent.installCommand}
                  </div>
                  <CopyButton text={agent.installCommand} className="w-full justify-center" />
                  <p className="text-xs text-muted-foreground">
                    Restart Claude Code after installation
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Metadata */}
            <Card>
              <CardHeader>
                <CardTitle>Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center gap-2 text-sm font-medium mb-2">
                    <Tag className="h-4 w-4" />
                    Tags
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {agent.tags.length > 0 ? (
                      agent.tags.map(tag => (
                        <Badge key={tag} variant="secondary">
                          {tag}
                        </Badge>
                      ))
                    ) : (
                      <span className="text-sm text-muted-foreground">No tags</span>
                    )}
                  </div>
                </div>

                {agent.category && (
                  <div>
                    <div className="text-sm font-medium mb-2">Category</div>
                    <Badge>{agent.category}</Badge>
                  </div>
                )}

                <div>
                  <div className="text-sm font-medium mb-2">Author</div>
                  <p className="text-sm">{agent.author}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-sm font-medium mb-2">
                    <Lock className="h-4 w-4" />
                    Required Permissions
                  </div>
                  {agent.permissions.length > 0 ? (
                    <ul className="text-sm space-y-1">
                      {agent.permissions.map(permission => (
                        <li key={permission} className="text-muted-foreground font-mono text-xs">
                          {permission}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-muted-foreground">No special permissions required</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
