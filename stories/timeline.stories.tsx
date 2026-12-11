import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Icon } from "@/components/ui/icon"
import { Timeline } from "@/components/ui/timeline"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Timeline",
  component: Timeline,
  tags: ["autodocs"],
} satisfies Meta<typeof Timeline>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  render: () => (
    <Timeline>
      <Timeline.Item>Create a services site 2015-09-01</Timeline.Item>
      <Timeline.Item>Solve initial network problems 2015-09-01</Timeline.Item>
      <Timeline.Item>Technical testing 2015-09-01</Timeline.Item>
      <Timeline.Item>Network problems being solved 2015-09-01</Timeline.Item>
    </Timeline>
  ),
}

export const Color: Story = {
  render: () => (
    <Timeline>
      <Timeline.Item color="green">
        Create a services site 2015-09-01
      </Timeline.Item>
      <Timeline.Item color="green">
        Solve initial network problems 2015-09-01
      </Timeline.Item>
      <Timeline.Item color="red">
        <p className="m-0">Solve initial network problems 1</p>
        <p className="m-0">Solve initial network problems 2</p>
        <p className="m-0">Solve initial network problems 3</p>
      </Timeline.Item>
      <Timeline.Item>
        <p className="m-0">Technical testing 1</p>
        <p className="m-0">Technical testing 2</p>
        <p className="m-0">Technical testing 3</p>
      </Timeline.Item>
      <Timeline.Item color="gray">
        Technical testing 2015-09-01
      </Timeline.Item>
      <Timeline.Item color="gray">
        Technical testing 2015-09-01
      </Timeline.Item>
    </Timeline>
  ),
}

export const PendingAndReverse: Story = {
  render: () => {
    const [reverse, setReverse] = React.useState(false)
    return (
      <div className="flex flex-col gap-4">
        <button
          type="button"
          className="w-fit rounded border px-3 py-1 text-sm"
          onClick={() => setReverse((v) => !v)}
        >
          Toggle Reverse
        </button>
        <Timeline pending="Recording..." reverse={reverse}>
          <Timeline.Item>Create a services site 2015-09-01</Timeline.Item>
          <Timeline.Item>
            Solve initial network problems 2015-09-01
          </Timeline.Item>
          <Timeline.Item>Technical testing 2015-09-01</Timeline.Item>
        </Timeline>
      </div>
    )
  },
}

export const Alternate: Story = {
  render: () => (
    <Timeline mode="alternate">
      <Timeline.Item>Create a services site 2015-09-01</Timeline.Item>
      <Timeline.Item color="green">
        Solve initial network problems 2015-09-01
      </Timeline.Item>
      <Timeline.Item
        dot={<Icon name="clock-circle" className="text-[#1890ff]" />}
      >
        Technical testing 2015-09-01
      </Timeline.Item>
      <Timeline.Item color="red">
        Network problems being solved 2015-09-01
      </Timeline.Item>
    </Timeline>
  ),
}

export const RightMode: Story = {
  render: () => (
    <Timeline mode="right">
      <Timeline.Item>Create a services site 2015-09-01</Timeline.Item>
      <Timeline.Item>Solve initial network problems 2015-09-01</Timeline.Item>
      <Timeline.Item>Technical testing 2015-09-01</Timeline.Item>
    </Timeline>
  ),
}

export const ItemsApi: Story = {
  render: () => (
    <Timeline
      items={[
        { children: "Create a services site 2015-09-01", color: "green" },
        {
          children: "Custom dot node",
          dot: <Icon name="clock-circle" />,
        },
        { children: "Technical testing 2015-09-01" },
      ]}
    />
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
    <OverviewCard title={kitOverviewDemos["timeline"].title}>
      {kitOverviewDemos["timeline"].render()}
    </OverviewCard>
  ),
} as Story
