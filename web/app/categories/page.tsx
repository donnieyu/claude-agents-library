import Link from 'next/link';
import { getAllAgents, getAllCategories } from '@/lib/agents';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Folder, TrendingUp } from 'lucide-react';

export const metadata = {
  title: 'Browse by Category - Claude Agent Hub',
  description: 'Explore Claude Code agents organized by category',
};

export default function CategoriesPage() {
  const agents = getAllAgents();
  const categories = getAllCategories();

  // Count agents per category
  const categoryCounts = categories.reduce((acc, category) => {
    acc[category] = agents.filter(agent => agent.category === category).length;
    return acc;
  }, {} as Record<string, number>);

  // Also count uncategorized agents
  const uncategorizedCount = agents.filter(agent => !agent.category).length;

  // Get popular categories (top 3 by agent count)
  const popularCategories = Object.entries(categoryCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([category]) => category);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="border-b bg-gradient-to-b from-muted/50 to-background">
        <div className="container mx-auto px-4 py-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
          >
            ← Back to Home
          </Link>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full border bg-background/50 text-sm">
              <Folder className="h-4 w-4" />
              <span>Browse</span>
            </div>
            <h1 className="text-4xl font-bold mb-4">Agent Categories</h1>
            <p className="text-xl text-muted-foreground">
              Explore agents organized by their primary function and use case
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="text-3xl font-bold">{agents.length}</div>
                <p className="text-sm text-muted-foreground">Total Agents</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-3xl font-bold">{categories.length}</div>
                <p className="text-sm text-muted-foreground">Categories</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-3xl font-bold">{uncategorizedCount}</div>
                <p className="text-sm text-muted-foreground">Uncategorized</p>
              </CardContent>
            </Card>
          </div>

          {/* Popular Categories */}
          {popularCategories.length > 0 && (
            <section>
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="h-5 w-5" />
                <h2 className="text-2xl font-bold">Popular Categories</h2>
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                {popularCategories.map(category => (
                  <Link key={category} href={`/agents?category=${category}`}>
                    <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                      <CardHeader>
                        <div className="flex items-center justify-between mb-2">
                          <Badge variant="secondary">{categoryCounts[category]} agents</Badge>
                        </div>
                        <CardTitle className="capitalize">{category}</CardTitle>
                        <CardDescription>
                          Browse {categoryCounts[category]} {category} {categoryCounts[category] === 1 ? 'agent' : 'agents'}
                        </CardDescription>
                      </CardHeader>
                    </Card>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* All Categories */}
          <section>
            <h2 className="text-2xl font-bold mb-4">All Categories</h2>
            {categories.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-4">
                {categories.map(category => (
                  <Link key={category} href={`/agents?category=${category}`}>
                    <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="capitalize text-lg">{category}</CardTitle>
                          <Badge variant="outline">{categoryCounts[category]}</Badge>
                        </div>
                        <CardDescription>
                          {categoryCounts[category]} {categoryCounts[category] === 1 ? 'agent' : 'agents'} in this category
                        </CardDescription>
                      </CardHeader>
                    </Card>
                  </Link>
                ))}

                {/* Uncategorized */}
                {uncategorizedCount > 0 && (
                  <Link href="/agents?uncategorized=true">
                    <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">Uncategorized</CardTitle>
                          <Badge variant="outline">{uncategorizedCount}</Badge>
                        </div>
                        <CardDescription>
                          {uncategorizedCount} {uncategorizedCount === 1 ? 'agent' : 'agents'} without a category
                        </CardDescription>
                      </CardHeader>
                    </Card>
                  </Link>
                )}
              </div>
            ) : (
              <Card>
                <CardContent className="pt-6 text-center text-muted-foreground">
                  <p>No categories available yet</p>
                </CardContent>
              </Card>
            )}
          </section>

          {/* Quick Links */}
          <section className="border-t pt-8">
            <h2 className="text-xl font-bold mb-4">Browse Other Ways</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <Link href="/agents">
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <CardTitle>All Agents</CardTitle>
                    <CardDescription>Browse all agents with search and filters</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
              <Link href="/getting-started">
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <CardTitle>Getting Started</CardTitle>
                    <CardDescription>Learn how to install and use agents</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
