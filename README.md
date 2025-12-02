# UI Kit Startup Template

A minimal React component library template built with modern tooling. Use this as a starting point to build your own component library.

## Features

- **React 19** - Latest React with concurrent features.
- **TypeScript 5.8** - Full type safety
- **Tailwind CSS v4** - Utility-first styling with design tokens
- **Storybook 10** - Component documentation and visual testing
- **Vitest 4** - Fast unit testing
- **tsup** - Efficient bundling for npm distribution

## Quick Start

```bash
# Install dependencies
npm install

# Start Storybook (development)
npm run dev

# Run tests
npm test

# Build for production
npm run build

# Type check
npm run typecheck

# Format code
npm run format
```

## Getting Started

### 1. Customize Package Name

Update `package.json` with your package name:

```json
{
  "name": "@your-org/ui-kit",
  "description": "Your component library description"
}
```

### 2. Update Branding

- Edit `.storybook/manager.ts` to customize the Storybook UI branding
- Update colors in `tailwind-preset.js` to match your design system

### 3. Add Your Components

Follow the existing component pattern:

```
src/components/YourComponent/
├── YourComponent.tsx          # Component implementation
├── YourComponent.stories.tsx  # Storybook documentation
├── YourComponent.test.tsx     # Unit tests
└── index.ts                   # Exports
```

Then add the export to `src/components/index.ts`.

## Project Structure

```
ui-kit-startup/
├── .storybook/              # Storybook configuration
├── src/
│   ├── components/          # Component implementations
│   │   ├── Button/          # Example: Button component
│   │   ├── Card/            # Example: Card component
│   │   └── index.ts         # Component exports
│   ├── lib/
│   │   └── utils.ts         # Utility functions (cn helper)
│   ├── styles/
│   │   └── globals.css      # CSS variables & base styles
│   ├── test/
│   │   └── setup.ts         # Test configuration
│   └── index.ts             # Main package export
├── tailwind.config.ts       # Local Tailwind config
├── tailwind-preset.js       # Exportable Tailwind preset
├── tsup.config.ts           # Build configuration
└── vitest.config.ts         # Test configuration
```

## Component Guidelines

### Using class-variance-authority (cva)

Use `cva` for managing component variants:

```tsx
import { cva, type VariantProps } from 'class-variance-authority';

const buttonVariants = cva('base-classes', {
  variants: {
    variant: {
      primary: 'bg-accent text-white',
      secondary: 'bg-background-surface border',
    },
    size: {
      sm: 'h-8 px-3',
      md: 'h-9 px-4',
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'md',
  },
});
```

### Using the cn utility

Use `cn()` to merge class names:

```tsx
import { cn } from '@/lib/utils';

// Merges and dedupes Tailwind classes
cn('px-4 py-2', 'px-6') // => 'py-2 px-6'
cn('text-red-500', className) // => allows custom className override
```

### ForwardRef Pattern

Always use `forwardRef` for DOM element access:

```tsx
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, ...props }, ref) => (
    <button ref={ref} className={cn('...', className)} {...props} />
  )
);
Button.displayName = 'Button';
```

## Usage in Consumer Apps

### Installation

```bash
npm install @your-org/ui-kit
```

### Import Components

```tsx
import { Button, Card } from '@your-org/ui-kit';

// Import styles (required)
import '@your-org/ui-kit/styles.css';
```

### Extend Tailwind Config

```js
// tailwind.config.js
module.exports = {
  presets: [require('@your-org/ui-kit/tailwind-preset')],
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './node_modules/@your-org/ui-kit/dist/**/*.js',
  ],
};
```

## Design System

### Color Tokens

The design system uses CSS variables for theming:

- **Backgrounds**: `--bg-base`, `--bg-subtle`, `--bg-surface`, `--bg-elevated`
- **Text**: `--text-primary`, `--text-secondary`, `--text-tertiary`
- **Accent**: `--accent`, `--accent-hover`
- **Semantic**: `--positive`, `--negative`, `--warning`, `--info`

### Theming

Dark mode is default. Toggle themes with CSS classes:

```html
<div class="dark">Dark theme</div>
<div class="light">Light theme</div>
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Storybook development server |
| `npm run build` | Build for npm distribution |
| `npm run build:storybook` | Build static Storybook |
| `npm test` | Run unit tests |
| `npm run test:ui` | Run tests with UI |
| `npm run test:coverage` | Run tests with coverage |
| `npm run typecheck` | TypeScript type checking |
| `npm run lint` | Run ESLint |
| `npm run format` | Format code with Prettier |

## Publishing

1. Update version in `package.json`
2. Run `npm run build`
3. Run `npm publish`

## License

MIT
