import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Icon } from "@/components/ui/icon"
import { Statistic } from "@/components/ui/statistic"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Statistic",
  component: Statistic,
  tags: ["autodocs"],
} satisfies Meta<typeof Statistic>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  render: () => (
    <div className="flex flex-wrap gap-12">
      <Statistic title="Active Users" value={112893} />
      <Statistic title="Account Balance (CNY)" value={112893} precision={2} />
    </div>
  ),
}

export const Unit: Story = {
  render: () => (
    <div className="flex flex-wrap gap-12">
      <Statistic
        title="Feedback"
        value={1128}
        prefix={<Icon name="like" className="text-[#1890ff]" />}
      />
      <Statistic title="Unmerged" value={93} suffix="/ 100" />
      <Statistic
        title="Account Balance"
        value={112893}
        precision={2}
        prefix="$"
        suffix="USD"
      />
    </div>
  ),
}

export const Trend: Story = {
  render: () => (
    <div className="flex flex-wrap gap-12">
      <Statistic
        title="Active"
        value={11.28}
        precision={2}
        suffix="%"
        trend="up"
        trendValue="12%"
        valueStyle={{ color: "#3f8600" }}
      />
      <Statistic
        title="Idle"
        value={9.3}
        precision={2}
        suffix="%"
        trend="down"
        trendValue="11%"
        valueStyle={{ color: "#cf1322" }}
      />
      <Statistic title="Flat" value={100} trend="flat" trendValue="0%" />
    </div>
  ),
}

export const Loading: Story = {
  args: {
    title: "Active Users",
    value: 112893,
    loading: true,
  },
}

export const Countdown: Story = {
  render: () => {
    const deadline = Date.now() + 1000 * 60 * 60 * 24 * 2 + 1000 * 30
    return (
      <div className="flex flex-wrap gap-12">
        <Statistic.Countdown
          title="Countdown"
          value={deadline}
          format="HH:mm:ss"
        />
        <Statistic.Countdown
          title="Million Seconds"
          value={deadline}
          format="HH:mm:ss:SSS"
        />
        <Statistic.Countdown
          title="Day Level"
          value={deadline}
          format="D 天 H 时 m 分 s 秒"
        />
      </div>
    )
  },
}

export const InCard: Story = {
  render: () => (
    <div className="w-[240px] rounded border border-[#f0f0f0] bg-white p-6 shadow-sm">
      <Statistic
        title="Active"
        value={11.28}
        precision={2}
        suffix="%"
        trend="up"
        trendValue="12%"
        valueStyle={{ color: "#3f8600" }}
      />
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
    <OverviewCard title={kitOverviewDemos["statistic"].title}>
      {kitOverviewDemos["statistic"].render()}
    </OverviewCard>
  ),
} as Story
