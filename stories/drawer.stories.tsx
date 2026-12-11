import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Button } from "@/components/ui/button"
import { Drawer, type DrawerPlacement } from "@/components/ui/drawer"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Drawer",
  component: Drawer,
  tags: ["autodocs"],
} satisfies Meta<typeof Drawer>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false)
    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>
          Open
        </Button>
        <Drawer
          title="Basic Drawer"
          open={open}
          onClose={() => setOpen(false)}
        >
          <p className="m-0">Some contents...</p>
          <p className="m-0">Some contents...</p>
          <p className="m-0">Some contents...</p>
        </Drawer>
      </>
    )
  },
}

export const CustomPlacement: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false)
    const [placement, setPlacement] =
      React.useState<DrawerPlacement>("right")
    return (
      <div className="flex flex-wrap gap-2">
        {(["top", "right", "bottom", "left"] as const).map((p) => (
          <Button
            key={p}
            onClick={() => {
              setPlacement(p)
              setOpen(true)
            }}
          >
            {p}
          </Button>
        ))}
        <Drawer
          title="Basic Drawer"
          placement={placement}
          open={open}
          onClose={() => setOpen(false)}
        >
          <p className="m-0">Some contents...</p>
        </Drawer>
      </div>
    )
  },
}

export const ExtraAndFooter: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false)
    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>
          New account
        </Button>
        <Drawer
          title="Create a new account"
          open={open}
          onClose={() => setOpen(false)}
          extra={
            <Button size="sm" onClick={() => setOpen(false)}>
              Cancel
            </Button>
          }
          footer={
            <div className="flex w-full justify-end gap-2">
              <Button onClick={() => setOpen(false)}>Cancel</Button>
              <Button variant="primary" onClick={() => setOpen(false)}>
                Submit
              </Button>
            </div>
          }
        >
          <p className="m-0">Form fields go here.</p>
        </Drawer>
      </>
    )
  },
}

export const RenderInCurrentDom: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false)
    const boxRef = React.useRef<HTMLDivElement>(null)
    return (
      <div
        ref={boxRef}
        className="relative h-80 overflow-hidden rounded-[2px] border border-border bg-muted/30 p-4"
      >
        <Button onClick={() => setOpen(true)}>Open drawer</Button>
        <Drawer
          title="Render in this"
          open={open}
          onClose={() => setOpen(false)}
          getContainer={() => boxRef.current}
        >
          <p className="m-0">Render in current dom via getContainer.</p>
        </Drawer>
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
    <OverviewCard title={kitOverviewDemos["drawer"].title}>
      {kitOverviewDemos["drawer"].render()}
    </OverviewCard>
  ),
} as Story
