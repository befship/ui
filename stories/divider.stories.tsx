import type { Meta, StoryObj } from "@storybook/react"

import { Divider } from "@/components/ui/divider"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Divider",
  component: Divider,
  tags: ["autodocs"],
} satisfies Meta<typeof Divider>

export default meta
type Story = StoryObj<typeof meta>

export const Horizontal: Story = {
  render: () => (
    <div className="max-w-xl space-y-2 text-sm">
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne
        merninisti licere mihi ista probare, quae sunt a te dicta?
      </p>
      <Divider />
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne
        merninisti licere mihi ista probare, quae sunt a te dicta?
      </p>
      <Divider dashed />
      <p>Dashed divider above.</p>
    </div>
  ),
}

export const WithTitle: Story = {
  render: () => (
    <div className="max-w-xl space-y-2 text-sm">
      <Divider>Text line</Divider>
      <Divider orientation="left">Left Text</Divider>
      <Divider orientation="right">Right Text</Divider>
      <Divider plain>Plain title</Divider>
      <Divider dashed orientation="center">
        Dashed + title
      </Divider>
    </div>
  ),
}

export const Vertical: Story = {
  render: () => (
    <div className="text-sm">
      Text
      <Divider type="vertical" />
      <a className="text-primary" href="#link">
        Link
      </a>
      <Divider type="vertical" />
      <a className="text-primary" href="#link">
        Link
      </a>
      <Divider type="vertical" dashed />
      Dashed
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
    <OverviewCard title={kitOverviewDemos["divider"].title}>
      {kitOverviewDemos["divider"].render()}
    </OverviewCard>
  ),
} as Story
