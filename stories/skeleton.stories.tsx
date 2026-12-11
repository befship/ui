import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
} satisfies Meta<typeof Skeleton>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

export const Complex: Story = {
  render: () => <Skeleton avatar paragraph={{ rows: 4 }} />,
}

export const Active: Story = {
  render: () => <Skeleton active avatar paragraph={{ rows: 3 }} />,
}

export const ButtonAvatarInputImage: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-4">
        <Skeleton.Button />
        <Skeleton.Button active />
        <Skeleton.Button size="large" />
        <Skeleton.Button size="small" />
        <Skeleton.Button shape="round" />
        <Skeleton.Button shape="circle" />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Skeleton.Avatar />
        <Skeleton.Avatar active />
        <Skeleton.Avatar size="large" />
        <Skeleton.Avatar size="small" shape="square" />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Skeleton.Input style={{ width: 200 }} />
        <Skeleton.Input active size="large" style={{ width: 200 }} />
        <Skeleton.Input size="small" style={{ width: 160 }} />
      </div>
      <Skeleton.Image active />
    </div>
  ),
}

export const ContainsChildren: Story = {
  render: function ContainsChildrenStory() {
    const [loading, setLoading] = React.useState(true)
    return (
      <div className="flex flex-col gap-4">
        <Button
          variant="secondary"
          onClick={() => setLoading((v) => !v)}
        >
          Toggle loading
        </Button>
        <Skeleton loading={loading} active avatar>
          <div className="text-[14px] leading-[22px]">
            <h4 className="m-0 text-base font-medium">Ant Design</h4>
            <p className="mt-2 mb-0 text-black/65">
              We supply a series of design principles and high quality design
              resources.
            </p>
          </div>
        </Skeleton>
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
    <OverviewCard title={kitOverviewDemos["skeleton"].title}>
      {kitOverviewDemos["skeleton"].render()}
    </OverviewCard>
  ),
} as Story
