import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Avatar } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <Badge count={5}>
        <Avatar shape="square" size="large" />
      </Badge>
      <Badge count={0} showZero>
        <Avatar shape="square" size="large" />
      </Badge>
      <Badge count={0}>
        <Avatar shape="square" size="large" />
      </Badge>
    </div>
  ),
}

export const Standalone: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Badge count={25} />
      <Badge count={0} showZero />
      <Badge count={0} />
    </div>
  ),
}

export const OverflowCount: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Badge count={99} />
      <Badge count={100} />
      <Badge count={99} overflowCount={10} />
      <Badge count={1000} overflowCount={999} />
    </div>
  ),
}

export const RedBadge: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <Badge dot>
        <Avatar shape="square" size="large" />
      </Badge>
      <Badge dot>
        <a href="#link">Link something</a>
      </Badge>
    </div>
  ),
}

export const Status: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Badge status="success" text="Success" />
      <Badge status="error" text="Error" />
      <Badge status="default" text="Default" />
      <Badge status="processing" text="Processing" />
      <Badge status="warning" text="Warning" />
    </div>
  ),
}

export const Colorful: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      {(
        [
          "pink",
          "red",
          "yellow",
          "orange",
          "cyan",
          "green",
          "blue",
          "purple",
          "geekblue",
          "magenta",
          "volcano",
          "gold",
          "lime",
        ] as const
      ).map((c) => (
        <Badge key={c} color={c} text={c} />
      ))}
      <Badge color="#f50" text="#f50" />
      <Badge color="#2db7f5" text="#2db7f5" />
      <Badge color="#87d068" text="#87d068" />
      <Badge color="#108ee9" text="#108ee9" />
    </div>
  ),
}

export const Size: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <Badge size="default" count={5}>
        <Avatar shape="square" size="large" />
      </Badge>
      <Badge size="small" count={5}>
        <Avatar shape="square" size="large" />
      </Badge>
    </div>
  ),
}

export const Offset: Story = {
  render: () => (
    <Badge count={5} offset={[10, 10]}>
      <Avatar shape="square" size="large" />
    </Badge>
  ),
}

export const Ribbon: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <Badge.Ribbon text="Hippies" color="blue">
        <div className="rounded border border-black/10 bg-white p-4 text-[16px] font-medium">
          Pushes open the window
        </div>
      </Badge.Ribbon>
      <Badge.Ribbon text="Hippies" color="purple" placement="start">
        <div className="rounded border border-black/10 bg-white p-4 text-[16px] font-medium">
          Pushes open the window
        </div>
      </Badge.Ribbon>
      <Badge.Ribbon text="Hippies" color="green">
        <div className="rounded border border-black/10 bg-white p-4 text-[16px] font-medium">
          Pushes open the window
        </div>
      </Badge.Ribbon>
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
    <OverviewCard title={kitOverviewDemos["badge"].title}>
      {kitOverviewDemos["badge"].render()}
    </OverviewCard>
  ),
} as Story
