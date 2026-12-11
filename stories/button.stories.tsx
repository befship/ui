import type { Meta, StoryObj } from "@storybook/react"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  args: {
    children: "Button",
    variant: "secondary",
    size: "default",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "dashed", "link", "text"],
    },
    size: { control: "select", options: ["sm", "default", "lg"] },
    shape: { control: "select", options: ["default", "circle", "square"] },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: { variant: "primary", children: "Primary" },
}

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Default</Button>
      <Button variant="dashed">Dashed</Button>
      <Button variant="text">Text</Button>
      <Button variant="link">Link</Button>
    </div>
  ),
}

export const Danger: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Button variant="primary" danger>
        Primary
      </Button>
      <Button variant="secondary" danger>
        Default
      </Button>
      <Button variant="dashed" danger>
        Dashed
      </Button>
      <Button variant="text" danger>
        Text
      </Button>
    </div>
  ),
}

export const Ghost: Story = {
  render: () => (
    <div className="rounded-md bg-zinc-800 p-6 flex flex-wrap gap-3">
      <Button variant="primary" ghost>
        Primary Ghost
      </Button>
      <Button variant="secondary" ghost>
        Default Ghost
      </Button>
    </div>
  ),
}

export const WithIcon: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Button variant="primary">
        <Icon name="search" />
        Search
      </Button>
      <Button variant="secondary" shape="circle" aria-label="Search">
        <Icon name="search" />
      </Button>
      <Button variant="primary" loading>
        Saving
      </Button>
    </div>
  ),
}


export const KitOverview = {
  name: "Kit Overview",
  parameters: {
    docs: {
      description: {
        story: "Mini demo from figma/component-overview.json",
      },
    },
  },
  render: () => (
    <OverviewCard title={kitOverviewDemos["button"].title}>
      {kitOverviewDemos["button"].render()}
    </OverviewCard>
  ),
} as Story
