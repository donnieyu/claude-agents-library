import fs from 'fs';
import path from 'path';

export interface Agent {
  slug: string;
  name: string;
  description: string;
  version: string;
  author: string;
  tags: string[];
  category?: string;
  permissions: string[];
  readme: string;
  installCommand: string;
  downloads?: number; // Mock data for now
  rating?: number; // Mock data for now
}

/**
 * Get all agents from the agents/ directory
 */
export function getAllAgents(): Agent[] {
  const agentsDir = path.join(process.cwd(), '../agents');

  // Check if directory exists
  if (!fs.existsSync(agentsDir)) {
    console.warn('Agents directory not found:', agentsDir);
    return [];
  }

  const folders = fs.readdirSync(agentsDir);

  return folders
    .filter(folder => {
      // Skip hidden folders and example folders
      if (folder.startsWith('_') || folder.startsWith('.')) {
        return false;
      }

      // Check if it's a directory
      const folderPath = path.join(agentsDir, folder);
      return fs.statSync(folderPath).isDirectory();
    })
    .map(folder => {
      const agentPath = path.join(agentsDir, folder);
      const versionPath = path.join(agentPath, 'version.json');
      const readmePath = path.join(agentPath, 'README.md');

      // Read version.json
      let versionData: any = {};
      if (fs.existsSync(versionPath)) {
        const versionContent = fs.readFileSync(versionPath, 'utf-8');
        versionData = JSON.parse(versionContent);
      }

      // Read README.md
      let readme = '';
      if (fs.existsSync(readmePath)) {
        readme = fs.readFileSync(readmePath, 'utf-8');
      }

      // Mock downloads based on folder name (just for demo)
      const mockDownloads = folder === 'git-commit-helper' ? 10245 : Math.floor(Math.random() * 5000) + 100;
      const mockRating = 4.5 + Math.random() * 0.5; // 4.5-5.0

      return {
        slug: folder,
        name: versionData.name || folder,
        description: versionData.description || 'No description available',
        version: versionData.version || '1.0.0',
        author: versionData.author || 'Unknown',
        tags: versionData.tags || [],
        category: versionData.category,
        permissions: versionData.permissions || [],
        readme,
        installCommand: `curl -sL https://agents.claude.com/install/${folder} | bash`,
        downloads: mockDownloads,
        rating: Math.round(mockRating * 10) / 10, // Round to 1 decimal
      };
    })
    .filter(agent => agent.name); // Filter out any invalid agents
}

/**
 * Get a single agent by slug
 */
export function getAgentBySlug(slug: string): Agent | null {
  const agents = getAllAgents();
  return agents.find(a => a.slug === slug) || null;
}

/**
 * Search agents by query (name, description, tags)
 */
export function searchAgents(query: string): Agent[] {
  if (!query || query.trim() === '') {
    return getAllAgents();
  }

  const lowerQuery = query.toLowerCase();
  const agents = getAllAgents();

  return agents.filter(agent => {
    const nameMatch = agent.name.toLowerCase().includes(lowerQuery);
    const descMatch = agent.description.toLowerCase().includes(lowerQuery);
    const tagsMatch = agent.tags.some(tag => tag.toLowerCase().includes(lowerQuery));

    return nameMatch || descMatch || tagsMatch;
  });
}

/**
 * Get agents by category
 */
export function getAgentsByCategory(category: string): Agent[] {
  const agents = getAllAgents();
  return agents.filter(agent => agent.category === category);
}

/**
 * Get all unique categories
 */
export function getAllCategories(): string[] {
  const agents = getAllAgents();
  const categories = new Set<string>();

  agents.forEach(agent => {
    if (agent.category) {
      categories.add(agent.category);
    }
  });

  return Array.from(categories).sort();
}

/**
 * Get all unique tags
 */
export function getAllTags(): string[] {
  const agents = getAllAgents();
  const tags = new Set<string>();

  agents.forEach(agent => {
    agent.tags.forEach(tag => tags.add(tag));
  });

  return Array.from(tags).sort();
}
