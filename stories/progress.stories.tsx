import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Progress } from "@/components/ui/progress"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Progress",
  component: Progress,
  tags: ["autodocs"],
} satisfies Meta<typeof Progress>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  render: () => (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Progress percent={30} />
      <Progress percent={50} status="active" />
      <Progress percent={70} status="exception" />
      <Progress percent={100} />
      <Progress percent={50} showInfo={false} />
    </div>
  ),
}

export const MiniSize: Story = {
  render: () => (
    <div className="flex w-40 flex-col gap-3">
      <Progress percent={30} size="small" />
      <Progress percent={50} size="small" status="active" />
      <Progress percent={70} size="small" status="exception" />
    </div>
  ),
}

export const Circle: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-6">
      <Progress type="circle" percent={75} />
      <Progress type="circle" percent={70} status="exception" />
      <Progress type="circle" percent={100} />
      <Progress type="circle" percent={75} size="small" />
    </div>
  ),
}

export const Dashboard: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-6">
      <Progress type="dashboard" percent={75} />
      <Progress type="dashboard" percent={75} gapDegree={30} />
    </div>
  ),
}

export const CustomFormat: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-6">
      <Progress type="circle" percent={75} format={(p) => `${p} Days`} />
      <Progress type="circle" percent={100} format={() => "Done"} />
    </div>
  ),
}

export const StrokeLinecap: Story = {
  render: () => (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Progress strokeLinecap="square" percent={75} />
      <Progress strokeLinecap="square" type="circle" percent={75} />
    </div>
  ),
}

export const Steps: Story = {
  render: () => (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Progress percent={50} steps={3} />
      <Progress percent={30} steps={5} size="small" strokeColor="#52c41a" />
    </div>
  ),
}

export const SuccessSegment: Story = {
  render: () => (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Progress percent={60} success={{ percent: 30 }} />
      <Progress type="circle" percent={60} success={{ percent: 30 }} />
    </div>
  ),
}

export const Dynamic: Story = {
  render: function DynamicStory() {
    const [percent, setPercent] = React.useState(0)
    React.useEffect(() => {
      const id = window.setInterval(() => {
        setPercent((p) => (p >= 100 ? 0 : p + 10))
      }, 800)
      return () => window.clearInterval(id)
    }, [])
    return (
      <div className="flex w-full max-w-md flex-col gap-4">
        <Progress percent={percent} status="active" />
        <Progress type="circle" percent={percent} />
      </div>
    )
  },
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
    <OverviewCard title={kitOverviewDemos["progress"].title}>
      {kitOverviewDemos["progress"].render()}
    </OverviewCard>
  ),
} as Story
