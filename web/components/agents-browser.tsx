'use client';

import { useState, useMemo } from 'react';
import { Agent } from '@/lib/agents';
import { AgentGrid } from '@/components/agent-grid';
import { Search, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface AgentsBrowserProps {
  agents: Agent[];
  tags: string[];
}

export function AgentsBrowser({ agents, tags }: AgentsBrowserProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  // Filter agents based on search and tags
  const filteredAgents = useMemo(() => {
    return agents.filter(agent => {
      // Search filter
      const matchesSearch = searchQuery === '' ||
        agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        agent.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        agent.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

      // Tags filter
      const matchesTags = selectedTags.length === 0 ||
        selectedTags.every(selectedTag => agent.tags.includes(selectedTag));

      return matchesSearch && matchesTags;
    });
  }, [agents, searchQuery, selectedTags]);

  const toggleTag = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedTags([]);
  };

  return (
    <>
      {/* Search Bar */}
      <div className="mb-8">
        <div className="relative max-w-2xl">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search agents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar - Tags Filter */}
        <aside className="lg:w-64 flex-shrink-0">
          <div className="sticky top-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold">Filter by Tags</h2>
              {(selectedTags.length > 0 || searchQuery) && (
                <button
                  onClick={clearFilters}
                  className="text-xs text-muted-foreground hover:text-foreground"
                >
                  Clear all
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {tags.length > 0 ? (
                tags.map(tag => (
                  <Badge
                    key={tag}
                    variant={selectedTags.includes(tag) ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => toggleTag(tag)}
                  >
                    {tag}
                  </Badge>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No tags available</p>
              )}
            </div>
          </div>
        </aside>

        {/* Main Content - Agent Grid */}
        <main className="flex-1">
          {selectedTags.length > 0 && (
            <div className="mb-4 flex items-center gap-2 flex-wrap">
              <span className="text-sm text-muted-foreground">Active filters:</span>
              {selectedTags.map(tag => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="cursor-pointer"
                  onClick={() => toggleTag(tag)}
                >
                  {tag}
                  <X className="ml-1 h-3 w-3" />
                </Badge>
              ))}
            </div>
          )}
          <div className="mb-4">
            <p className="text-sm text-muted-foreground">
              {filteredAgents.length} {filteredAgents.length === 1 ? 'agent' : 'agents'} found
            </p>
          </div>
          <AgentGrid agents={filteredAgents} />
        </main>
      </div>
    </>
  );
}
