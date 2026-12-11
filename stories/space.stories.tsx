import type { Meta, StoryObj } from "@storybook/react"

import { Button } from "@/components/ui/button"
import { Space, Spacer } from "@/components/ui/space"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Space",
  component: Space,
  tags: ["autodocs"],
} satisfies Meta<typeof Space>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  render: () => (
    <Space>
      <Button variant="primary">Primary</Button>
      <Button>Default</Button>
      <Button variant="dashed">Dashed</Button>
      <Button variant="link">Link</Button>
    </Space>
  ),
}

export const Vertical: Story = {
  render: () => (
    <Space direction="vertical" size="middle" className="w-64">
      <div className="rounded border border-border bg-white p-4">Card</div>
      <div className="rounded border border-border bg-white p-4">Card content</div>
      <div className="rounded border border-border bg-white p-4">Card content</div>
    </Space>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="space-y-4">
      <Space size="small">
        <Button size="sm">Small</Button>
        <Button size="sm">Small</Button>
        <Button size="sm">Small</Button>
      </Space>
      <Space size="middle">
        <Button>Middle</Button>
        <Button>Middle</Button>
        <Button>Middle</Button>
      </Space>
      <Space size="large">
        <Button size="lg">Large</Button>
        <Button size="lg">Large</Button>
        <Button size="lg">Large</Button>
      </Space>
      <Space size={32}>
        <Button>Custom 32</Button>
        <Button>Custom 32</Button>
      </Space>
    </div>
  ),
}

export const Align: Story = {
  render: () => (
    <div className="space-y-4">
      {(["start", "center", "end", "baseline"] as const).map((align) => (
        <Space key={align} align={align} className="border border-dashed border-border p-2">
          <span className="text-xs text-muted-foreground w-16">{align}</span>
          <Button variant="primary">Primary</Button>
          <div className="rounded bg-primary/10 px-3 py-6 text-sm">Block</div>
          <Button size="sm">Small</Button>
        </Space>
      ))}
    </div>
  ),
}

export const SpacerTokens: Story = {
  render: () => (
    <div className="flex items-end gap-2">
      {([4, 8, 12, 16, 24, 32] as const).map((s) => (
        <div key={s} className="flex flex-col items-center text-xs">
          <Spacer size={s} className="bg-primary/40" />
          <span className="mt-1">{s}px</span>
        </div>
      ))}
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
    <OverviewCard title={kitOverviewDemos["space"].title}>
      {kitOverviewDemos["space"].render()}
    </OverviewCard>
  ),
} as Story
