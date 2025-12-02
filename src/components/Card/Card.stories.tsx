import type { Meta, StoryObj } from '@storybook/react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from './Card';
import { Button } from '../Button';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'elevated', 'interactive', 'inset'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>Card description goes here.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-foreground-secondary">
          This is the card content area where you can put any content.
        </p>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="ghost" size="sm">
          Cancel
        </Button>
        <Button size="sm">Save</Button>
      </CardFooter>
    </Card>
  ),
};

export const Elevated: Story = {
  render: () => (
    <Card variant="elevated" className="w-80">
      <CardHeader>
        <CardTitle>Elevated Card</CardTitle>
        <CardDescription>
          This card has a shadow instead of a border.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-foreground-secondary">
          Use this variant for floating or featured content.
        </p>
      </CardContent>
    </Card>
  ),
};

export const Interactive: Story = {
  render: () => (
    <Card variant="interactive" className="w-80">
      <CardHeader>
        <CardTitle>Interactive Card</CardTitle>
        <CardDescription>Hover over me to see the effect.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-foreground-secondary">
          This card is clickable and changes on hover.
        </p>
      </CardContent>
    </Card>
  ),
};

export const Inset: Story = {
  render: () => (
    <Card className="w-96 p-4">
      <p className="text-foreground-secondary mb-4">
        The inset card is useful for nested content:
      </p>
      <Card variant="inset" className="p-4">
        <p className="text-foreground-secondary">
          This is an inset card inside another card.
        </p>
      </Card>
    </Card>
  ),
};

export const SimpleCard: Story = {
  render: () => (
    <Card className="w-80 p-6">
      <h3 className="text-foreground mb-2 text-lg font-semibold">
        Simple Card
      </h3>
      <p className="text-foreground-secondary">
        A card without using sub-components. Sometimes simpler is better.
      </p>
    </Card>
  ),
};

export const WithActions: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Confirm Action</CardTitle>
        <CardDescription>
          Are you sure you want to proceed with this action?
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-foreground-secondary text-sm">
          This action cannot be undone. Please make sure you understand the
          consequences before continuing.
        </p>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="ghost" size="sm">
          Cancel
        </Button>
        <Button variant="danger" size="sm">
          Delete
        </Button>
      </CardFooter>
    </Card>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex gap-4">
      <Card className="w-48 p-4">
        <CardTitle className="text-base">Default</CardTitle>
        <p className="text-foreground-secondary mt-2 text-sm">
          Standard card with border
        </p>
      </Card>
      <Card variant="elevated" className="w-48 p-4">
        <CardTitle className="text-base">Elevated</CardTitle>
        <p className="text-foreground-secondary mt-2 text-sm">
          Card with shadow
        </p>
      </Card>
      <Card variant="interactive" className="w-48 p-4">
        <CardTitle className="text-base">Interactive</CardTitle>
        <p className="text-foreground-secondary mt-2 text-sm">
          Hover to see effect
        </p>
      </Card>
      <Card variant="inset" className="w-48 p-4">
        <CardTitle className="text-base">Inset</CardTitle>
        <p className="text-foreground-secondary mt-2 text-sm">
          Subtle background
        </p>
      </Card>
    </div>
  ),
};
