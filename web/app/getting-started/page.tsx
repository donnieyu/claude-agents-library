import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CopyButton } from '@/components/copy-button';
import { BookOpen, Download, Rocket, Terminal, CheckCircle, AlertCircle } from 'lucide-react';

export const metadata = {
  title: 'Getting Started - Claude Agent Hub',
  description: 'Learn how to install and use Claude Code agents',
};

export default function GettingStartedPage() {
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
              <BookOpen className="h-4 w-4" />
              <span>Documentation</span>
            </div>
            <h1 className="text-4xl font-bold mb-4">Getting Started</h1>
            <p className="text-xl text-muted-foreground">
              Learn how to install and use Claude Code agents to enhance your development workflow
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* What are Agents */}
          <section>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Rocket className="h-6 w-6" />
              What are Claude Code Agents?
            </h2>
            <Card>
              <CardContent className="pt-6">
                <p className="text-muted-foreground mb-4">
                  Claude Code agents are specialized assistants that extend Claude Code's capabilities. They can:
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Automate repetitive tasks (like generating commit messages)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Analyze code for best practices and potential issues</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Generate boilerplate code and tests</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Integrate with your project's specific workflows</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </section>

          {/* Prerequisites */}
          <section>
            <h2 className="text-2xl font-bold mb-4">Prerequisites</h2>
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Badge variant="outline" className="mt-1">1</Badge>
                    <div>
                      <p className="font-medium mb-1">Claude Code installed</p>
                      <p className="text-sm text-muted-foreground">
                        You need Claude Code CLI or VS Code extension installed and configured
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Badge variant="outline" className="mt-1">2</Badge>
                    <div>
                      <p className="font-medium mb-1">Terminal access</p>
                      <p className="text-sm text-muted-foreground">
                        You'll need command-line access to install agents
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Installation Steps */}
          <section>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Download className="h-6 w-6" />
              How to Install an Agent
            </h2>

            <div className="space-y-6">
              {/* Step 1 */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Badge className="text-base px-3 py-1">Step 1</Badge>
                    <CardTitle>Browse and Find an Agent</CardTitle>
                  </div>
                  <CardDescription>
                    Explore our agent marketplace to find tools that fit your needs
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    Visit the <Link href="/agents" className="text-primary hover:underline">Agents page</Link> and browse available agents. Use search and filters to find what you need.
                  </p>
                  <div className="bg-muted p-3 rounded-lg">
                    <p className="text-sm font-mono">
                      Example: <Link href="/agents/git-commit-helper" className="text-primary hover:underline">git-commit-helper</Link> - Generate conventional commit messages
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Step 2 */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Badge className="text-base px-3 py-1">Step 2</Badge>
                    <CardTitle>Copy Installation Command</CardTitle>
                  </div>
                  <CardDescription>
                    Each agent page has an installation command
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    On the agent's detail page, you'll find an installation command. Click the "Copy" button.
                  </p>
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Example installation command:</p>
                    <div className="p-3 rounded-lg bg-muted font-mono text-sm break-all">
                      curl -sL https://agents.claude.com/install/git-commit-helper | bash
                    </div>
                    <CopyButton
                      text="curl -sL https://agents.claude.com/install/git-commit-helper | bash"
                      className="w-full justify-center"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Step 3 */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Badge className="text-base px-3 py-1">Step 3</Badge>
                    <CardTitle>Run in Terminal</CardTitle>
                  </div>
                  <CardDescription>
                    Execute the command in your terminal
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    Open your terminal and paste the installation command. The agent will be installed to your <code className="text-sm bg-muted px-1 py-0.5 rounded">~/.claude/</code> directory.
                  </p>
                  <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900 rounded-lg p-4">
                    <div className="flex gap-3">
                      <AlertCircle className="h-5 w-5 text-amber-600 dark:text-amber-500 flex-shrink-0 mt-0.5" />
                      <div className="text-sm">
                        <p className="font-medium text-amber-900 dark:text-amber-100 mb-1">Note</p>
                        <p className="text-amber-800 dark:text-amber-200">
                          The installation script currently shows the manual installation path. In production, this will be an automated installer.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Step 4 */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Badge className="text-base px-3 py-1">Step 4</Badge>
                    <CardTitle>Restart Claude Code</CardTitle>
                  </div>
                  <CardDescription>
                    Reload to make the agent available
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    After installation, restart Claude Code (or reload your VS Code window) to make the agent available.
                  </p>
                </CardContent>
              </Card>

              {/* Step 5 */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Badge className="text-base px-3 py-1">Step 5</Badge>
                    <CardTitle>Use the Agent</CardTitle>
                  </div>
                  <CardDescription>
                    Invoke the agent in Claude Code chat
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    Most agents add slash commands you can use in Claude Code chat. For example:
                  </p>
                  <div className="bg-muted p-3 rounded-lg font-mono text-sm space-y-1">
                    <p><span className="text-primary">/commit</span> - Generate a commit message</p>
                    <p><span className="text-primary">/review</span> - Review code for issues</p>
                    <p><span className="text-primary">/test</span> - Generate unit tests</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Manual Installation */}
          <section>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Terminal className="h-6 w-6" />
              Manual Installation (Advanced)
            </h2>
            <Card>
              <CardHeader>
                <CardTitle>Install from GitHub</CardTitle>
                <CardDescription>
                  For developers who prefer manual installation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <p className="text-sm font-medium">1. Clone the repository:</p>
                  <div className="p-3 rounded-lg bg-muted font-mono text-sm">
                    git clone https://github.com/donnieyu/claude-agents-library.git
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium">2. Run the install script:</p>
                  <div className="p-3 rounded-lg bg-muted font-mono text-sm">
                    cd claude-agents-library<br />
                    ./install.sh git-commit-helper
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium">3. Restart Claude Code</p>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Troubleshooting */}
          <section>
            <h2 className="text-2xl font-bold mb-4">Troubleshooting</h2>
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Agent command not showing up?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-muted-foreground">
                  <p>• Make sure you restarted Claude Code after installation</p>
                  <p>• Check that files exist in <code className="bg-muted px-1 py-0.5 rounded">~/.claude/commands/</code></p>
                  <p>• Verify permissions in <code className="bg-muted px-1 py-0.5 rounded">~/.claude/settings.local.json</code></p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Permission errors?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-muted-foreground">
                  <p>• Some agents require specific permissions to run bash commands</p>
                  <p>• Check the agent's detail page for required permissions</p>
                  <p>• Add permissions to your Claude Code settings if needed</p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Next Steps */}
          <section className="border-t pt-8">
            <h2 className="text-2xl font-bold mb-6">Next Steps</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <Link href="/agents">
                <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <CardHeader>
                    <CardTitle>Browse Agents</CardTitle>
                    <CardDescription>
                      Explore all available agents in the marketplace
                    </CardDescription>
                  </CardHeader>
                </Card>
              </Link>
              <Link href="/contribute">
                <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <CardHeader>
                    <CardTitle>Build Your Own Agent</CardTitle>
                    <CardDescription>
                      Learn how to create and share your own agents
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
