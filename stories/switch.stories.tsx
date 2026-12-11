import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Icon } from "@/components/ui/icon"
import { Switch } from "@/components/ui/switch"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Switch",
  component: Switch,
  tags: ["autodocs"],
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {
    defaultChecked: true,
  },
}

export const Disabled: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Switch disabled />
      <Switch disabled defaultChecked />
    </div>
  ),
}

export const TextAndIcon: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Switch checkedChildren="ON" unCheckedChildren="OFF" defaultChecked />
      <Switch
        checkedChildren={<Icon name="check" className="size-3 text-white" />}
        unCheckedChildren={<Icon name="close" className="size-3 text-white" />}
        defaultChecked
      />
    </div>
  ),
}

export const Size: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Switch size="sm" defaultChecked />
      <Switch size="default" defaultChecked />
    </div>
  ),
}

export const Loading: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Switch loading />
      <Switch loading defaultChecked />
    </div>
  ),
}

export const Controlled: Story = {
  render: () => {
    const [checked, setChecked] = React.useState(true)
    return (
      <div className="flex flex-col gap-2">
        <Switch checked={checked} onChange={setChecked} />
        <span className="text-sm text-foreground-secondary">
          checked: {String(checked)}
        </span>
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
    <OverviewCard title={kitOverviewDemos["switch"].title}>
      {kitOverviewDemos["switch"].render()}
    </OverviewCard>
  ),
} as Story
