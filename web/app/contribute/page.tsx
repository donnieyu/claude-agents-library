import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CopyButton } from '@/components/copy-button';
import { Code, GitBranch, FileText, Users, Lightbulb, Heart } from 'lucide-react';

export const metadata = {
  title: 'Contribute - Claude Agent Hub',
  description: 'Learn how to create and share your own Claude Code agents',
};

export default function ContributePage() {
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
              <Heart className="h-4 w-4" />
              <span>Community</span>
            </div>
            <h1 className="text-4xl font-bold mb-4">Contribute to Claude Agent Hub</h1>
            <p className="text-xl text-muted-foreground">
              Help build the future of AI-powered development tools. Create and share your own agents with the community.
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Why Contribute */}
          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Lightbulb className="h-6 w-6" />
              Why Build an Agent?
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Automate Your Workflow</CardTitle>
                  <CardDescription>
                    Turn repetitive tasks into reusable tools
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Share with Community</CardTitle>
                  <CardDescription>
                    Help other developers save time and effort
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Learn AI Integration</CardTitle>
                  <CardDescription>
                    Understand how to work with Claude's capabilities
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Build Your Portfolio</CardTitle>
                  <CardDescription>
                    Showcase your contributions to open source
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </section>

          {/* Quick Start */}
          <section>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Code className="h-6 w-6" />
              Quick Start: Create Your First Agent
            </h2>

            <div className="space-y-6">
              {/* Step 1 */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Badge className="text-base px-3 py-1">1</Badge>
                    <CardTitle>Clone the Repository</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-3 rounded-lg bg-muted font-mono text-sm">
                    git clone https://github.com/donnieyu/claude-agents-library.git<br />
                    cd claude-agents-library
                  </div>
                  <CopyButton
                    text="git clone https://github.com/donnieyu/claude-agents-library.git&#10;cd claude-agents-library"
                    className="w-full justify-center"
                  />
                </CardContent>
              </Card>

              {/* Step 2 */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Badge className="text-base px-3 py-1">2</Badge>
                    <CardTitle>Create Agent Structure</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    Create a new directory under <code className="bg-muted px-1 py-0.5 rounded">agents/</code> with this structure:
                  </p>
                  <div className="p-3 rounded-lg bg-muted font-mono text-sm">
                    agents/your-agent-name/<br />
                    ├── version.json        # Agent metadata<br />
                    ├── README.md           # Documentation<br />
                    ├── commands/           # Slash commands<br />
                    │   └── command.md<br />
                    └── templates/          # Optional configs
                  </div>
                </CardContent>
              </Card>

              {/* Step 3 */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Badge className="text-base px-3 py-1">3</Badge>
                    <CardTitle>Define Agent Metadata</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    Create <code className="bg-muted px-1 py-0.5 rounded">version.json</code> with your agent's details:
                  </p>
                  <div className="p-3 rounded-lg bg-muted font-mono text-xs overflow-x-auto">
{`{
  "name": "your-agent-name",
  "version": "1.0.0",
  "description": "What your agent does",
  "author": "your-name",
  "repository": "https://github.com/...",
  "permissions": ["Read", "Grep"],
  "category": "productivity",
  "tags": ["automation", "helper"],
  "license": "MIT"
}`}
                  </div>
                </CardContent>
              </Card>

              {/* Step 4 */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Badge className="text-base px-3 py-1">4</Badge>
                    <CardTitle>Write the Command</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    Create a command file in <code className="bg-muted px-1 py-0.5 rounded">commands/yourcommand.md</code>:
                  </p>
                  <div className="p-3 rounded-lg bg-muted font-mono text-xs overflow-x-auto whitespace-pre">
{`---
allowed-tools: Read, Grep
description: Description of what this command does
---

# Your Command Name

## Step 1: Do Something
Instructions for Claude to follow...

## Step 2: Process Results
More instructions...

## Step 3: Present to User
Format and show results...`}
                  </div>
                </CardContent>
              </Card>

              {/* Step 5 */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Badge className="text-base px-3 py-1">5</Badge>
                    <CardTitle>Test Locally</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    Install your agent locally to test:
                  </p>
                  <div className="p-3 rounded-lg bg-muted font-mono text-sm">
                    ./install.sh your-agent-name
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Then restart Claude Code and try using your command!
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Submit Agent */}
          <section>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <GitBranch className="h-6 w-6" />
              Submit Your Agent
            </h2>

            <Card>
              <CardContent className="pt-6 space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Badge variant="outline" className="mt-1">1</Badge>
                    <div>
                      <p className="font-medium mb-1">Create a branch</p>
                      <code className="text-sm bg-muted px-2 py-1 rounded block">
                        git checkout -b add-your-agent-name
                      </code>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Badge variant="outline" className="mt-1">2</Badge>
                    <div>
                      <p className="font-medium mb-1">Commit your changes</p>
                      <code className="text-sm bg-muted px-2 py-1 rounded block">
                        git add agents/your-agent-name<br />
                        git commit -m "feat: add your-agent-name"
                      </code>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Badge variant="outline" className="mt-1">3</Badge>
                    <div>
                      <p className="font-medium mb-1">Push and create PR</p>
                      <code className="text-sm bg-muted px-2 py-1 rounded block">
                        git push origin add-your-agent-name
                      </code>
                      <p className="text-sm text-muted-foreground mt-2">
                        Then open a pull request on GitHub
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Badge variant="outline" className="mt-1">4</Badge>
                    <div>
                      <p className="font-medium">Wait for review</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Maintainers will review your agent and suggest improvements if needed
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Best Practices */}
          <section>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <FileText className="h-6 w-6" />
              Best Practices
            </h2>

            <div className="space-y-3">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Write Clear Documentation</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• Include usage examples in your README</p>
                  <p>• Document required permissions</p>
                  <p>• Explain configuration options</p>
                  <p>• Add troubleshooting tips</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Keep Commands Focused</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• Each command should do one thing well</p>
                  <p>• Break complex tasks into multiple commands</p>
                  <p>• Provide clear, step-by-step instructions</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Test Thoroughly</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• Test in different project types</p>
                  <p>• Handle edge cases gracefully</p>
                  <p>• Provide helpful error messages</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Use Semantic Versioning</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• Start at 1.0.0 for first release</p>
                  <p>• Increment MINOR for new features</p>
                  <p>• Increment PATCH for bug fixes</p>
                  <p>• Increment MAJOR for breaking changes</p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Community */}
          <section>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Users className="h-6 w-6" />
              Join the Community
            </h2>

            <Card>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium mb-2">GitHub Discussions</h3>
                    <p className="text-sm text-muted-foreground">
                      Ask questions, share ideas, and get help from other contributors
                    </p>
                    <a
                      href="https://github.com/donnieyu/claude-agents-library/discussions"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline inline-flex items-center gap-1 mt-2"
                    >
                      Visit Discussions →
                    </a>
                  </div>

                  <div className="border-t pt-4">
                    <h3 className="font-medium mb-2">Report Issues</h3>
                    <p className="text-sm text-muted-foreground">
                      Found a bug or have a feature request? Let us know!
                    </p>
                    <a
                      href="https://github.com/donnieyu/claude-agents-library/issues"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline inline-flex items-center gap-1 mt-2"
                    >
                      Open an Issue →
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Resources */}
          <section className="border-t pt-8">
            <h2 className="text-xl font-bold mb-4">Helpful Resources</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <Link href="/agents/git-commit-helper">
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <CardTitle>Example: git-commit-helper</CardTitle>
                    <CardDescription>
                      Study a complete agent implementation
                    </CardDescription>
                  </CardHeader>
                </Card>
              </Link>
              <Link href="/getting-started">
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <CardTitle>Getting Started Guide</CardTitle>
                    <CardDescription>
                      Learn how agents work from a user's perspective
                    </CardDescription>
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
