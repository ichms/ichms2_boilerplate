import type { Meta, StoryObj } from "@storybook/react";
import { Card } from "./Card";
import { Button } from "../Button";
import { Badge } from "../Badge";

const meta = {
  title: "Primitives/Card",
  component: Card,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Card 컴포넌트는 콘텐츠를 그룹화하고 표시하는 컨테이너입니다. Compound Component 패턴을 사용하여 유연한 구조를 제공합니다.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["elevated", "outlined", "filled", "ghost"],
      description: "카드의 스타일 변형",
    },
    padding: {
      control: "select",
      options: ["none", "sm", "md", "lg"],
      description: "카드의 내부 여백",
    },
    interactive: {
      control: "boolean",
      description: "카드 클릭 가능 여부",
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * 기본 Card 예제
 */
export const Default: Story = {
  args: {
    variant: "elevated",
    padding: "md",
    children: (
      <>
        <Card.Header>
          <Card.Title>Card Title</Card.Title>
          <Card.Description>Card description goes here</Card.Description>
        </Card.Header>
        <Card.Body>
          <p className="text-[var(--text-secondary)]">
            This is the card body content. You can put any content here.
          </p>
        </Card.Body>
      </>
    ),
  },
};

/**
 * Footer가 있는 Card
 */
export const WithFooter: Story = {
  args: {
    variant: "elevated",
    padding: "md",
    children: (
      <>
        <Card.Header>
          <Card.Title>Card with Footer</Card.Title>
          <Card.Description>This card includes a footer with actions</Card.Description>
        </Card.Header>
        <Card.Body>
          <p className="text-[var(--text-secondary)]">
            Card body content goes here. The footer below contains action buttons.
          </p>
        </Card.Body>
        <Card.Footer>
          <Button variant="outline" size="sm">
            Cancel
          </Button>
          <Button variant="primary" size="sm">
            Confirm
          </Button>
        </Card.Footer>
      </>
    ),
  },
};

/**
 * 이미지가 있는 Card
 */
export const WithImage: Story = {
  args: {
    variant: "elevated",
    padding: "none",
    children: (
      <>
        <Card.Image
          src="https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&auto=format&fit=crop"
          alt="Sample"
          aspectRatio="video"
        />
        <div className="p-6">
          <Card.Header>
            <div className="flex items-center justify-between">
              <Card.Title>Beautiful Landscape</Card.Title>
              <Badge variant="success">New</Badge>
            </div>
            <Card.Description>Captured in the mountains</Card.Description>
          </Card.Header>
          <Card.Body className="mt-4">
            <p className="text-[var(--text-secondary)]">
              A stunning view of the natural landscape during golden hour.
            </p>
          </Card.Body>
          <Card.Footer>
            <Button variant="ghost" size="sm">
              Share
            </Button>
            <Button variant="primary" size="sm">
              View Details
            </Button>
          </Card.Footer>
        </div>
      </>
    ),
  },
};

/**
 * Interactive Card (클릭 가능)
 */
export const Interactive: Story = {
  args: {
    variant: "outlined",
    padding: "md",
    interactive: true,
    onCardClick: () => alert("Card clicked!"),
    children: (
      <>
        <Card.Header>
          <Card.Title>Interactive Card</Card.Title>
          <Card.Description>Click anywhere on this card</Card.Description>
        </Card.Header>
        <Card.Body>
          <p className="text-[var(--text-secondary)]">
            This card is interactive. Hover and click to see the effects.
          </p>
        </Card.Body>
      </>
    ),
  },
};

/**
 * Outlined Variant
 */
export const Outlined: Story = {
  args: {
    variant: "outlined",
    padding: "md",
    children: (
      <>
        <Card.Header>
          <Card.Title>Outlined Card</Card.Title>
          <Card.Description>A card with a border outline</Card.Description>
        </Card.Header>
        <Card.Body>
          <p className="text-[var(--text-secondary)]">
            This variant uses a border instead of shadow for emphasis.
          </p>
        </Card.Body>
      </>
    ),
  },
};

/**
 * Filled Variant
 */
export const Filled: Story = {
  args: {
    variant: "filled",
    padding: "md",
    children: (
      <>
        <Card.Header>
          <Card.Title>Filled Card</Card.Title>
          <Card.Description>A card with a filled background</Card.Description>
        </Card.Header>
        <Card.Body>
          <p className="text-[var(--text-secondary)]">
            This variant uses a subtle background color to differentiate from the page.
          </p>
        </Card.Body>
      </>
    ),
  },
};

/**
 * Ghost Variant
 */
export const Ghost: Story = {
  args: {
    variant: "ghost",
    padding: "md",
    children: (
      <>
        <Card.Header>
          <Card.Title>Ghost Card</Card.Title>
          <Card.Description>A minimal card with no background</Card.Description>
        </Card.Header>
        <Card.Body>
          <p className="text-[var(--text-secondary)]">
            This variant has no background or border, perfect for minimal layouts.
          </p>
        </Card.Body>
      </>
    ),
  },
};

/**
 * Small Padding
 */
export const SmallPadding: Story = {
  args: {
    variant: "elevated",
    padding: "sm",
    children: (
      <>
        <Card.Header>
          <Card.Title>Small Padding</Card.Title>
        </Card.Header>
        <Card.Body>
          <p className="text-[var(--text-secondary)] text-sm">
            Compact card with small padding.
          </p>
        </Card.Body>
      </>
    ),
  },
};

/**
 * Large Padding
 */
export const LargePadding: Story = {
  args: {
    variant: "elevated",
    padding: "lg",
    children: (
      <>
        <Card.Header>
          <Card.Title>Large Padding</Card.Title>
        </Card.Header>
        <Card.Body>
          <p className="text-[var(--text-secondary)]">
            Spacious card with large padding for emphasis.
          </p>
        </Card.Body>
      </>
    ),
  },
};

/**
 * Complex Card Example
 */
export const ComplexExample: Story = {
  render: () => (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Card variant="elevated" padding="none">
        <Card.Image
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&auto=format&fit=crop"
          alt="Team meeting"
          aspectRatio="square"
        />
        <div className="p-4">
          <Card.Header>
            <Card.Title>Team Collaboration</Card.Title>
            <Card.Description>5 members • Active</Card.Description>
          </Card.Header>
          <Card.Body className="mt-3">
            <p className="text-sm text-[var(--text-secondary)]">
              Working together on the new project initiative.
            </p>
          </Card.Body>
          <Card.Footer>
            <Button variant="outline" size="sm" fullWidth>
              View Team
            </Button>
          </Card.Footer>
        </div>
      </Card>

      <Card variant="outlined" interactive>
        <Card.Header>
          <div className="flex items-center justify-between">
            <Card.Title>Project Status</Card.Title>
            <Badge variant="warning">In Progress</Badge>
          </div>
          <Card.Description>Last updated 2 hours ago</Card.Description>
        </Card.Header>
        <Card.Body className="mt-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-[var(--text-secondary)]">Progress</span>
              <span className="font-medium">75%</span>
            </div>
            <div className="h-2 bg-[var(--background-secondary)] rounded-full overflow-hidden">
              <div className="h-full bg-[var(--color-primary)] w-3/4" />
            </div>
          </div>
        </Card.Body>
      </Card>

      <Card variant="filled">
        <Card.Header>
          <Card.Title>Quick Stats</Card.Title>
          <Card.Description>Overview of key metrics</Card.Description>
        </Card.Header>
        <Card.Body className="mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-2xl font-bold text-[var(--color-primary)]">1.2K</p>
              <p className="text-sm text-[var(--text-secondary)]">Total Users</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--color-success)]">94%</p>
              <p className="text-sm text-[var(--text-secondary)]">Satisfaction</p>
            </div>
          </div>
        </Card.Body>
        <Card.Footer>
          <Button variant="ghost" size="sm">
            View Report
          </Button>
        </Card.Footer>
      </Card>
    </div>
  ),
};

/**
 * No Padding (Custom Content)
 */
export const NoPadding: Story = {
  args: {
    variant: "elevated",
    padding: "none",
    children: (
      <div className="divide-y divide-[var(--border-default)]">
        <div className="p-4">
          <Card.Header>
            <Card.Title>Custom Layout</Card.Title>
            <Card.Description>Using padding: none for custom layouts</Card.Description>
          </Card.Header>
        </div>
        <div className="p-4">
          <p className="text-[var(--text-secondary)]">
            First section with custom padding.
          </p>
        </div>
        <div className="p-4">
          <p className="text-[var(--text-secondary)]">
            Second section with custom padding.
          </p>
        </div>
        <div className="p-4">
          <Button variant="primary" fullWidth>
            Action Button
          </Button>
        </div>
      </div>
    ),
  },
};
