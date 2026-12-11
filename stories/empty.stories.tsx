import type { Meta, StoryObj } from "@storybook/react"

import { Button } from "@/components/ui/button"
import { Empty } from "@/components/ui/empty"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Empty",
  component: Empty,
  tags: ["autodocs"],
} satisfies Meta<typeof Empty>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

export const SimpleImage: Story = {
  args: {
    image: Empty.PRESENTED_IMAGE_SIMPLE,
  },
}

export const Customize: Story = {
  render: () => (
    <Empty description="Customize" imageStyle={{ height: 60 }}>
      <Button variant="primary">Create Now</Button>
    </Empty>
  ),
}

export const NoDescription: Story = {
  args: {
    description: false,
  },
}

export const CustomImageUrl: Story = {
  args: {
    image:
      "https://gw.alipayobjects.com/zos/antfincdn/ZHrcdLPrvN/empty.svg",
    description: "Custom image source",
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
    <OverviewCard title={kitOverviewDemos["empty"].title}>
      {kitOverviewDemos["empty"].render()}
    </OverviewCard>
  ),
} as Story
