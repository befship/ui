import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { TimePicker } from "@/components/ui/timepicker"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/TimePicker",
  component: TimePicker,
  tags: ["autodocs"],
} satisfies Meta<typeof TimePicker>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {
    placeholder: "Select time",
    className: "w-40",
  },
}

export const UnderControl: Story = {
  render: () => {
    const [value, setValue] = React.useState<Date | null>(null)
    return (
      <TimePicker
        className="w-40"
        value={value}
        onChange={(t) => setValue(t)}
      />
    )
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <TimePicker size="lg" className="w-40" />
      <TimePicker size="default" className="w-40" />
      <TimePicker size="sm" className="w-40" />
    </div>
  ),
}

export const Disabled: Story = {
  args: {
    disabled: true,
    defaultValue: new Date(2020, 0, 1, 12, 8, 23),
    className: "w-40",
  },
}

export const FormatHourMinute: Story = {
  args: {
    format: "HH:mm",
    className: "w-40",
  },
}

export const IntervalOption: Story = {
  args: {
    hourStep: 1,
    minuteStep: 15,
    secondStep: 10,
    className: "w-40",
  },
}

export const TwelveHours: Story = {
  args: {
    use12Hours: true,
    format: "h:mm:ss a",
    className: "w-44",
  },
}

export const AllowClear: Story = {
  args: {
    allowClear: true,
    defaultValue: new Date(2020, 0, 1, 12, 8, 0),
    className: "w-40",
  },
}

export const BorderedLess: Story = {
  args: {
    bordered: false,
    className: "w-40",
  },
}

export const Addon: Story = {
  args: {
    className: "w-40",
    addon: (
      <span className="text-xs text-muted-foreground">Panel addon</span>
    ),
  },
}

export const Range: Story = {
  render: () => (
    <TimePicker.RangePicker className="w-72" />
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
    <OverviewCard title={kitOverviewDemos["timepicker"].title}>
      {kitOverviewDemos["timepicker"].render()}
    </OverviewCard>
  ),
} as Story
