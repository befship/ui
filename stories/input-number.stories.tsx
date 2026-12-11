import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { InputNumber } from "@/components/ui/input-number"
import { Button } from "@/components/ui/button"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/InputNumber",
  component: InputNumber,
  tags: ["autodocs"],
} satisfies Meta<typeof InputNumber>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {
    min: 1,
    max: 10,
    defaultValue: 3,
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <InputNumber size="lg" min={1} max={10} defaultValue={3} />
      <InputNumber min={1} max={10} defaultValue={3} />
      <InputNumber size="sm" min={1} max={10} defaultValue={3} />
    </div>
  ),
}

export const Disabled: Story = {
  render: () => {
    const [disabled, setDisabled] = React.useState(true)
    return (
      <div className="flex flex-col gap-3">
        <InputNumber min={1} max={10} disabled={disabled} defaultValue={3} />
        <Button onClick={() => setDisabled((d) => !d)}>Toggle disabled</Button>
      </div>
    )
  },
}

export const Decimals: Story = {
  args: {
    min: 0,
    max: 10,
    step: 0.1,
    defaultValue: 0,
  },
}

export const Formatter: Story = {
  render: () => (
    <InputNumber
      defaultValue={1000}
      formatter={(value) => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
      parser={(value) => Number((value ?? "").replace(/\$\s?|(,*)/g, ""))}
    />
  ),
}

export const Addon: Story = {
  render: () => (
    <div className="flex w-64 flex-col gap-3">
      <InputNumber addonBefore="+" addonAfter="$" defaultValue={100} />
      <InputNumber addonBefore="¥" defaultValue={100} />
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
    <OverviewCard title={kitOverviewDemos["input-number"].title}>
      {kitOverviewDemos["input-number"].render()}
    </OverviewCard>
  ),
} as Story
