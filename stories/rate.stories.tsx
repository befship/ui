import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Icon } from "@/components/ui/icon"
import { Rate } from "@/components/ui/rate"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Rate",
  component: Rate,
  tags: ["autodocs"],
} satisfies Meta<typeof Rate>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {
    defaultValue: 3,
  },
}

export const HalfStar: Story = {
  args: {
    allowHalf: true,
    defaultValue: 2.5,
  },
}

export const ReadOnly: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Rate readOnly defaultValue={3} />
      <Rate disabled defaultValue={2} />
    </div>
  ),
}

export const Clear: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <div>
        <div className="mb-1 text-sm text-foreground-secondary">
          allowClear: true
        </div>
        <Rate allowClear defaultValue={3} />
      </div>
      <div>
        <div className="mb-1 text-sm text-foreground-secondary">
          allowClear: false
        </div>
        <Rate allowClear={false} defaultValue={3} />
      </div>
    </div>
  ),
}

export const CustomCharacter: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Rate
        character={<Icon name="heart" theme="filled" className="size-[1em]" />}
        defaultValue={3}
      />
      <Rate character="A" count={3} defaultValue={2} />
      <Rate character="好" allowHalf defaultValue={2.5} />
    </div>
  ),
}

export const Copywriting: Story = {
  render: () => {
    const desc = ["terrible", "bad", "normal", "good", "wonderful"]
    const [value, setValue] = React.useState(3)
    return (
      <div className="flex items-center gap-3">
        <Rate tooltips={desc} onChange={setValue} value={value} />
        <span className="text-sm text-foreground-secondary">
          {value ? desc[value - 1] : ""}
        </span>
      </div>
    )
  },
}

export const Count: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Rate count={3} defaultValue={2} />
      <Rate count={4} defaultValue={3} />
      <Rate count={5} defaultValue={4} />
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
    <OverviewCard title={kitOverviewDemos["rate"].title}>
      {kitOverviewDemos["rate"].render()}
    </OverviewCard>
  ),
} as Story
