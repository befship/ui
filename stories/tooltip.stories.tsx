import type { Meta, StoryObj } from "@storybook/react"

import { Button } from "@/components/ui/button"
import { Tooltip } from "@/components/ui/tooltip"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
} satisfies Meta<typeof Tooltip>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {
    title: "prompt text",
    children: <Button>Hover</Button>,
  },
}

export const Placement: Story = {
  render: () => (
    <div className="flex flex-col items-center gap-8 p-16">
      <div className="flex gap-2">
        {(["topLeft", "top", "topRight"] as const).map((p) => (
          <Tooltip key={p} title="prompt" placement={p}>
            <Button>{p}</Button>
          </Tooltip>
        ))}
      </div>
      <div className="flex gap-8">
        <div className="flex flex-col gap-2">
          {(["leftTop", "left", "leftBottom"] as const).map((p) => (
            <Tooltip key={p} title="prompt" placement={p}>
              <Button>{p}</Button>
            </Tooltip>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          {(["rightTop", "right", "rightBottom"] as const).map((p) => (
            <Tooltip key={p} title="prompt" placement={p}>
              <Button>{p}</Button>
            </Tooltip>
          ))}
        </div>
      </div>
      <div className="flex gap-2">
        {(["bottomLeft", "bottom", "bottomRight"] as const).map((p) => (
          <Tooltip key={p} title="prompt" placement={p}>
            <Button>{p}</Button>
          </Tooltip>
        ))}
      </div>
    </div>
  ),
}

export const ArrowPointAtCenter: Story = {
  args: {
    title: "prompt text",
    arrow: { pointAtCenter: true },
    children: <Button>Arrow center</Button>,
  },
}

export const Color: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      {(
        [
          "pink",
          "red",
          "yellow",
          "orange",
          "cyan",
          "green",
          "blue",
          "purple",
          "geekblue",
          "magenta",
          "volcano",
          "gold",
          "lime",
        ] as const
      ).map((color) => (
        <Tooltip key={color} title="prompt text" color={color}>
          <Button>{color}</Button>
        </Tooltip>
      ))}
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
    <OverviewCard title={kitOverviewDemos["tooltip"].title}>
      {kitOverviewDemos["tooltip"].render()}
    </OverviewCard>
  ),
} as unknown as Story
