import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Slider } from "@/components/ui/slider"
import { InputNumber } from "@/components/ui/input-number"
import { Icon } from "@/components/ui/icon"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Slider",
  component: Slider,
  tags: ["autodocs"],
} satisfies Meta<typeof Slider>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {
    defaultValue: 30,
    className: "max-w-[240px]",
  },
}

export const Range: Story = {
  args: {
    range: true,
    defaultValue: [20, 50],
    className: "max-w-[240px]",
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
    defaultValue: 30,
    className: "max-w-[240px]",
  },
}

export const TipFormatter: Story = {
  args: {
    defaultValue: 37,
    tipFormatter: (v) => `${v}%`,
    className: "max-w-[240px]",
  },
}

export const TooltipAlways: Story = {
  args: {
    defaultValue: 40,
    tooltipVisible: true,
    className: "max-w-[240px]",
  },
}

export const Marks: Story = {
  args: {
    marks: {
      0: "0°C",
      26: "26°C",
      37: "37°C",
      100: { label: "100°C", danger: true },
    },
    defaultValue: 37,
    className: "max-w-[320px]",
  },
}

export const MarksStepNull: Story = {
  args: {
    step: null,
    marks: {
      0: "0",
      25: "25",
      50: "50",
      75: "75",
      100: "100",
    },
    defaultValue: 50,
    className: "max-w-[320px]",
  },
}

export const IncludedFalse: Story = {
  args: {
    included: false,
    marks: {
      0: "0°C",
      26: "26°C",
      37: "37°C",
      100: "100°C",
    },
    defaultValue: 37,
    className: "max-w-[320px]",
  },
}

export const WithIcon: Story = {
  render: () => (
    <Slider
      className="max-w-[280px]"
      defaultValue={30}
      startIcon={<Icon name="frown" />}
      endIcon={<Icon name="smile" />}
    />
  ),
}

export const Vertical: Story = {
  render: () => (
    <div className="h-48">
      <Slider vertical defaultValue={30} />
    </div>
  ),
}

export const WithInputNumber: Story = {
  render: () => {
    const [v, setV] = React.useState(1)
    return (
      <div className="flex max-w-[360px] items-center gap-4">
        <Slider
          min={1}
          max={20}
          value={v}
          onChange={(n) => setV(n as number)}
          className="flex-1"
        />
        <InputNumber
          min={1}
          max={20}
          value={v}
          onChange={(n) => setV(n ?? 1)}
          className="w-20"
        />
      </div>
    )
  },
}

export const Step: Story = {
  args: {
    min: 0,
    max: 1,
    step: 0.01,
    defaultValue: 0.5,
    className: "max-w-[240px]",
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
    <OverviewCard title={kitOverviewDemos["slider"].title}>
      {kitOverviewDemos["slider"].render()}
    </OverviewCard>
  ),
} as Story
