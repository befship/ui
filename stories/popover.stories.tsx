import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Button } from "@/components/ui/button"
import { Popover } from "@/components/ui/popover"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Popover",
  component: Popover,
  tags: ["autodocs"],
} satisfies Meta<typeof Popover>

export default meta
type Story = StoryObj<typeof meta>

const content = (
  <div>
    <p className="m-0">Content</p>
    <p className="m-0">Content</p>
  </div>
)

export const Basic: Story = {
  args: {
    title: "Title",
    content,
    children: <Button>Hover me</Button>,
  },
}

export const ThreeWaysToTrigger: Story = {
  render: () => (
    <div className="flex gap-3">
      <Popover content={content} title="Title" trigger="hover">
        <Button>Hover me</Button>
      </Popover>
      <Popover content={content} title="Title" trigger="focus">
        <Button>Focus me</Button>
      </Popover>
      <Popover content={content} title="Title" trigger="click">
        <Button>Click me</Button>
      </Popover>
    </div>
  ),
}

export const Placement: Story = {
  render: () => (
    <div className="flex flex-col items-center gap-8 p-16">
      <div className="flex gap-2">
        {(["topLeft", "top", "topRight"] as const).map((p) => (
          <Popover key={p} content={content} title="Title" placement={p}>
            <Button>{p}</Button>
          </Popover>
        ))}
      </div>
      <div className="flex gap-8">
        <div className="flex flex-col gap-2">
          {(["leftTop", "left", "leftBottom"] as const).map((p) => (
            <Popover key={p} content={content} title="Title" placement={p}>
              <Button>{p}</Button>
            </Popover>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          {(["rightTop", "right", "rightBottom"] as const).map((p) => (
            <Popover key={p} content={content} title="Title" placement={p}>
              <Button>{p}</Button>
            </Popover>
          ))}
        </div>
      </div>
      <div className="flex gap-2">
        {(["bottomLeft", "bottom", "bottomRight"] as const).map((p) => (
          <Popover key={p} content={content} title="Title" placement={p}>
            <Button>{p}</Button>
          </Popover>
        ))}
      </div>
    </div>
  ),
}

export const Controlled: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false)
    return (
      <Popover
        title="Title"
        trigger="click"
        open={open}
        onOpenChange={setOpen}
        content={
          <a
            href="#close"
            onClick={(e) => {
              e.preventDefault()
              setOpen(false)
            }}
          >
            Close
          </a>
        }
      >
        <Button>Click me</Button>
      </Popover>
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
    <OverviewCard title={kitOverviewDemos["popover"].title}>
      {kitOverviewDemos["popover"].render()}
    </OverviewCard>
  ),
} as unknown as Story
