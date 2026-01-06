#!/bin/bash

# Claude Agents Library - Installation Script
# Version: 1.0.0
# Description: Install agents to ~/.claude/ directory

set -e  # Exit on error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
CLAUDE_DIR="$HOME/.claude"
REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
AGENTS_DIR="$REPO_DIR/agents"

# Helper functions
print_info() {
    echo -e "${BLUE}ℹ${NC} $1"
}

print_success() {
    echo -e "${GREEN}✓${NC} $1"
}

print_error() {
    echo -e "${RED}✗${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}⚠${NC} $1"
}

print_header() {
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "  $1"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
}

# Check if agent exists
agent_exists() {
    local agent_name=$1
    if [ -d "$AGENTS_DIR/$agent_name" ]; then
        return 0
    else
        return 1
    fi
}

# List available agents
list_agents() {
    print_header "Available Agents"

    if [ ! -d "$AGENTS_DIR" ]; then
        print_error "No agents directory found"
        exit 1
    fi

    for agent_dir in "$AGENTS_DIR"/*; do
        if [ -d "$agent_dir" ]; then
            agent_name=$(basename "$agent_dir")
            version_file="$agent_dir/version.json"

            if [ -f "$version_file" ]; then
                description=$(grep -o '"description": *"[^"]*"' "$version_file" | sed 's/"description": *"\(.*\)"/\1/')
                version=$(grep -o '"version": *"[^"]*"' "$version_file" | sed 's/"version": *"\(.*\)"/\1/')
                echo -e "${GREEN}●${NC} ${BLUE}$agent_name${NC} (v$version)"
                echo "  $description"
                echo ""
            else
                echo -e "${YELLOW}●${NC} $agent_name (no version info)"
                echo ""
            fi
        fi
    done
}

# Install agent
install_agent() {
    local agent_name=$1

    print_header "Installing Agent: $agent_name"

    # Check if agent exists
    if ! agent_exists "$agent_name"; then
        print_error "Agent '$agent_name' not found"
        print_info "Available agents:"
        list_agents
        exit 1
    fi

    local agent_path="$AGENTS_DIR/$agent_name"

    # Create .claude directories if they don't exist
    print_info "Creating directories..."
    mkdir -p "$CLAUDE_DIR/commands"
    mkdir -p "$CLAUDE_DIR/templates/project-types"
    mkdir -p "$CLAUDE_DIR/templates/conventions"

    # Copy commands
    if [ -d "$agent_path/commands" ]; then
        print_info "Installing commands..."
        cp -r "$agent_path/commands/"* "$CLAUDE_DIR/commands/" 2>/dev/null || true
        print_success "Commands installed"
    fi

    # Copy templates
    if [ -d "$agent_path/templates" ]; then
        print_info "Installing templates..."

        # Project types
        if [ -d "$agent_path/templates/project-types" ]; then
            cp -r "$agent_path/templates/project-types/"* "$CLAUDE_DIR/templates/project-types/" 2>/dev/null || true
        fi

        # Conventions
        if [ -d "$agent_path/templates/conventions" ]; then
            cp -r "$agent_path/templates/conventions/"* "$CLAUDE_DIR/templates/conventions/" 2>/dev/null || true
        fi

        # Config template
        if [ -f "$agent_path/templates/config-template.json" ]; then
            cp "$agent_path/templates/config-template.json" "$CLAUDE_DIR/templates/" 2>/dev/null || true
        fi

        print_success "Templates installed"
    fi

    # Update settings.local.json with permissions if needed
    local settings_file="$CLAUDE_DIR/settings.local.json"
    local version_file="$agent_path/version.json"

    if [ -f "$version_file" ]; then
        print_info "Checking permissions..."

        # Read required permissions from version.json
        if grep -q '"permissions"' "$version_file"; then
            print_warning "This agent requires git command permissions"
            print_info "Add these to your ~/.claude/settings.local.json:"
            echo ""
            grep -A 10 '"permissions"' "$version_file" | grep -E '(Bash|Read|Write)' | sed 's/^/    /'
            echo ""
        fi
    fi

    echo ""
    print_success "Agent '$agent_name' installed successfully!"
    echo ""
    print_info "Next steps:"
    echo "  1. Restart Claude Code (if running)"
    echo "  2. Navigate to your project directory"
    echo "  3. Run the agent commands (e.g., /commit)"
    echo ""

    # Show agent-specific instructions
    if [ -f "$agent_path/README.md" ]; then
        print_info "For detailed usage, see: agents/$agent_name/README.md"
    fi
}

# Uninstall agent
uninstall_agent() {
    local agent_name=$1

    print_header "Uninstalling Agent: $agent_name"

    if ! agent_exists "$agent_name"; then
        print_error "Agent '$agent_name' not found"
        exit 1
    fi

    print_warning "This will remove agent files from ~/.claude/"
    read -p "Continue? (y/N) " -n 1 -r
    echo

    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        print_info "Uninstall cancelled"
        exit 0
    fi

    local agent_path="$AGENTS_DIR/$agent_name"

    # Remove commands
    if [ -d "$agent_path/commands" ]; then
        for cmd_file in "$agent_path/commands/"*; do
            cmd_name=$(basename "$cmd_file")
            rm -f "$CLAUDE_DIR/commands/$cmd_name"
        done
        print_success "Commands removed"
    fi

    print_success "Agent '$agent_name' uninstalled"
    print_warning "Note: Shared templates were not removed (other agents may use them)"
}

# Install all agents
install_all() {
    print_header "Installing All Agents"

    for agent_dir in "$AGENTS_DIR"/*; do
        if [ -d "$agent_dir" ]; then
            agent_name=$(basename "$agent_dir")
            install_agent "$agent_name"
            echo ""
        fi
    done

    print_success "All agents installed!"
}

# Show usage
show_usage() {
    echo "Claude Agents Library - Installation Script"
    echo ""
    echo "Usage:"
    echo "  ./install.sh <agent-name>          Install a specific agent"
    echo "  ./install.sh --all                 Install all agents"
    echo "  ./install.sh --list                List available agents"
    echo "  ./install.sh --uninstall <agent>   Uninstall an agent"
    echo "  ./install.sh --help                Show this help message"
    echo ""
    echo "Examples:"
    echo "  ./install.sh git-commit-helper"
    echo "  ./install.sh --all"
    echo "  ./install.sh --list"
    echo ""
}

# Main script
main() {
    if [ $# -eq 0 ]; then
        show_usage
        exit 0
    fi

    case "$1" in
        --help|-h)
            show_usage
            ;;
        --list|-l)
            list_agents
            ;;
        --all|-a)
            install_all
            ;;
        --uninstall|-u)
            if [ -z "$2" ]; then
                print_error "Please specify an agent to uninstall"
                exit 1
            fi
            uninstall_agent "$2"
            ;;
        *)
            install_agent "$1"
            ;;
    esac
}

main "$@"
