import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from './Card';

describe('Card', () => {
  it('renders with children', () => {
    render(<Card data-testid="card">Card content</Card>);
    expect(screen.getByTestId('card')).toHaveTextContent('Card content');
  });

  it('renders default variant', () => {
    render(<Card data-testid="card">Content</Card>);
    expect(screen.getByTestId('card')).toHaveClass('bg-background-surface');
    expect(screen.getByTestId('card')).toHaveClass('border');
  });

  it('renders elevated variant', () => {
    render(
      <Card variant="elevated" data-testid="card">
        Content
      </Card>
    );
    expect(screen.getByTestId('card')).toHaveClass('shadow-lg');
  });

  it('renders interactive variant', () => {
    render(
      <Card variant="interactive" data-testid="card">
        Content
      </Card>
    );
    expect(screen.getByTestId('card')).toHaveClass('cursor-pointer');
  });

  it('renders inset variant', () => {
    render(
      <Card variant="inset" data-testid="card">
        Content
      </Card>
    );
    expect(screen.getByTestId('card')).toHaveClass('bg-background-subtle');
  });

  it('merges custom className', () => {
    render(
      <Card className="custom-class" data-testid="card">
        Content
      </Card>
    );
    expect(screen.getByTestId('card')).toHaveClass('custom-class');
  });
});

describe('CardHeader', () => {
  it('renders with children', () => {
    render(<CardHeader data-testid="header">Header content</CardHeader>);
    expect(screen.getByTestId('header')).toHaveTextContent('Header content');
  });

  it('has correct padding', () => {
    render(<CardHeader data-testid="header">Header</CardHeader>);
    expect(screen.getByTestId('header')).toHaveClass('p-4');
  });
});

describe('CardTitle', () => {
  it('renders as h3', () => {
    render(<CardTitle>Title</CardTitle>);
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent(
      'Title'
    );
  });

  it('has correct styles', () => {
    render(<CardTitle data-testid="title">Title</CardTitle>);
    expect(screen.getByTestId('title')).toHaveClass('font-semibold');
  });
});

describe('CardDescription', () => {
  it('renders with children', () => {
    render(<CardDescription>Description text</CardDescription>);
    expect(screen.getByText('Description text')).toBeInTheDocument();
  });

  it('has secondary text color', () => {
    render(
      <CardDescription data-testid="desc">Description</CardDescription>
    );
    expect(screen.getByTestId('desc')).toHaveClass('text-foreground-secondary');
  });
});

describe('CardContent', () => {
  it('renders with children', () => {
    render(<CardContent data-testid="content">Content here</CardContent>);
    expect(screen.getByTestId('content')).toHaveTextContent('Content here');
  });

  it('has correct padding', () => {
    render(<CardContent data-testid="content">Content</CardContent>);
    expect(screen.getByTestId('content')).toHaveClass('p-4');
    expect(screen.getByTestId('content')).toHaveClass('pt-0');
  });
});

describe('CardFooter', () => {
  it('renders with children', () => {
    render(<CardFooter data-testid="footer">Footer content</CardFooter>);
    expect(screen.getByTestId('footer')).toHaveTextContent('Footer content');
  });

  it('has flex layout', () => {
    render(<CardFooter data-testid="footer">Footer</CardFooter>);
    expect(screen.getByTestId('footer')).toHaveClass('flex');
    expect(screen.getByTestId('footer')).toHaveClass('items-center');
  });
});

describe('Card composition', () => {
  it('renders a complete card with all sub-components', () => {
    render(
      <Card data-testid="card">
        <CardHeader>
          <CardTitle>Test Title</CardTitle>
          <CardDescription>Test description</CardDescription>
        </CardHeader>
        <CardContent>Test content</CardContent>
        <CardFooter>Test footer</CardFooter>
      </Card>
    );

    expect(screen.getByTestId('card')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Test Title' })
    ).toBeInTheDocument();
    expect(screen.getByText('Test description')).toBeInTheDocument();
    expect(screen.getByText('Test content')).toBeInTheDocument();
    expect(screen.getByText('Test footer')).toBeInTheDocument();
  });
});
