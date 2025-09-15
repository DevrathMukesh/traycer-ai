# Traycer CLI

Interactive CLI planning layer for coding tasks. Traycer allows you to create, manage, and execute structured plans without LLM API dependencies.

## Features

- **Interactive Plan Creation**: Create plans with tasks, dependencies, and time estimates
- **Plan Management**: Edit, validate, and organize your plans
- **Execution Engine**: Execute plans step-by-step with progress tracking
- **Dependency Resolution**: Automatic dependency management and validation
- **Time Tracking**: Track estimated vs actual time for tasks
- **Multiple Export Formats**: Export plans to JSON, Markdown, YAML, and CSV
- **Validation System**: Comprehensive plan validation with error detection

## Installation

```bash
# Clone the repository
git clone <repository-url>
cd Traycer

# Install dependencies
npm install

# Build the project
npm run build

# Make the CLI globally available (optional)
npm link
```

## Usage

### Create a New Plan

```bash
traycer create
```

This will start an interactive wizard to create a new plan with tasks, dependencies, and time estimates.

### List Available Plans

```bash
traycer list
```

### View Plan Status

```bash
traycer status [plan-id]
```

### Execute a Plan

```bash
# Interactive execution
traycer execute [plan-id] --interactive

# Automatic execution
traycer execute [plan-id]
```

### Edit a Plan

```bash
traycer edit [plan-id]
```

### Export a Plan

```bash
traycer export [plan-id] --format markdown --output plan.md
```

## Commands

| Command | Description | Options |
|---------|-------------|---------|
| `create` | Create a new plan | `-t, --title`, `-d, --description`, `-f, --file` |
| `edit` | Edit an existing plan | `-f, --file` |
| `execute` | Execute a plan | `-f, --file`, `-i, --interactive`, `--skip-validation` |
| `status` | Show plan status | `-f, --file`, `--summary`, `--detailed` |
| `list` | List all plans | `-a, --all`, `-s, --status`, `--format` |
| `export` | Export plan | `-f, --file`, `--format`, `-o, --output` |
| `import` | Import plan | `--format`, `-o, --output` |
| `validate` | Validate a plan | `-f, --file`, `--fix` |

## Plan Structure

A plan consists of:

- **Basic Information**: Title, description, status, version
- **Tasks**: Individual work items with:
  - Title and description
  - Type (setup, implementation, testing, documentation, deployment, maintenance)
  - Priority (1-10)
  - Estimated and actual time
  - Dependencies on other tasks
  - Status (pending, in-progress, completed, blocked, skipped)
  - Tags for organization

## Task Types

- **Setup**: Initial configuration and environment setup
- **Implementation**: Core development work
- **Testing**: Testing and quality assurance
- **Documentation**: Writing documentation
- **Deployment**: Deployment and release activities
- **Maintenance**: Ongoing maintenance tasks

## Validation

Traycer includes comprehensive validation:

- **Task Validation**: Required fields, time estimates, priorities
- **Dependency Validation**: Circular dependency detection
- **Plan Validation**: Consistency checks, completeness validation
- **Time Validation**: Reasonable time estimates

## File Formats

Plans are stored as JSON files by default, but can be exported to:

- **JSON**: Native format with full metadata
- **Markdown**: Human-readable documentation
- **YAML**: Structured data format
- **CSV**: Spreadsheet-compatible format

## Development

### Project Structure

```
src/
├── index.ts                 # Main CLI entry point
├── core/                   # Core data structures and logic
│   ├── Plan.ts            # Plan management
│   ├── Task.ts            # Task management
│   ├── Validator.ts       # Validation logic
│   └── types.ts           # Type definitions
├── commands/              # CLI commands
│   ├── CreateCommand.ts   # Plan creation
│   ├── EditCommand.ts     # Plan editing
│   ├── ExecuteCommand.ts  # Plan execution
│   ├── StatusCommand.ts   # Plan status
│   └── ListCommand.ts     # Plan listing
├── storage/               # File management
│   └── FileManager.ts     # File operations
├── ui/                    # User interface
│   └── Prompter.ts        # Interactive prompts
└── utils/                 # Utilities
    └── Logger.ts          # Logging system
```

### Building

```bash
# Development build
npm run build

# Run in development mode
npm run dev

# Run tests
npm test

# Run tests in watch mode
npm run test:watch
```

### Testing

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test -- --coverage

# Run specific test file
npm test -- Plan.test.ts
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Run the test suite
6. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Roadmap

- [ ] Advanced dependency visualization
- [ ] Team collaboration features
- [ ] Integration with external tools
- [ ] Advanced reporting and analytics
- [ ] Plugin system for custom task types
- [ ] Web interface
- [ ] Mobile app
