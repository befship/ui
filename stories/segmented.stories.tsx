import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Icon } from "@/components/ui/icon"
import { Segmented } from "@/components/ui/segmented"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Segmented",
  component: Segmented,
  tags: ["autodocs"],
} satisfies Meta<typeof Segmented>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {
    options: ["Daily", "Weekly", "Monthly", "Quarterly", "Yearly"],
  },
}

export const Block: Story = {
  render: () => (
    <div className="w-full max-w-md">
      <Segmented block options={["Map", "Transit", "Satellite"]} />
    </div>
  ),
}

export const Controlled: Story = {
  render: function ControlledStory() {
    const [value, setValue] = React.useState<string | number>("Summer")
    return (
      <Segmented
        value={value}
        onChange={setValue}
        options={["Spring", "Summer", "Autumn", "Winter"]}
      />
    )
  },
}

export const Disabled: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Segmented disabled options={["Daily", "Weekly", "Monthly"]} />
      <Segmented
        options={[
          "Daily",
          { label: "Weekly", value: "Weekly", disabled: true },
          "Monthly",
        ]}
      />
    </div>
  ),
}

export const WithIcon: Story = {
  render: () => (
    <Segmented
      options={[
        {
          label: "List",
          value: "list",
          icon: <Icon name="bars" className="size-[14px]" />,
        },
        {
          label: "Kanban",
          value: "kanban",
          icon: <Icon name="appstore" className="size-[14px]" />,
        },
      ]}
    />
  ),
}

export const Size: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Segmented size="small" options={["Daily", "Weekly", "Monthly"]} />
      <Segmented size="middle" options={["Daily", "Weekly", "Monthly"]} />
      <Segmented size="large" options={["Daily", "Weekly", "Monthly"]} />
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
    <OverviewCard title={kitOverviewDemos["segmented"].title}>
      {kitOverviewDemos["segmented"].render()}
    </OverviewCard>
  ),
} as unknown as Story
