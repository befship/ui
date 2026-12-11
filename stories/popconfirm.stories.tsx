import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { Popconfirm } from "@/components/ui/popconfirm"
import type { PopconfirmPlacement } from "@/components/ui/popconfirm"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Popconfirm",
  component: Popconfirm,
  tags: ["autodocs"],
} satisfies Meta<typeof Popconfirm>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {
    title: "Delete the task",
    description: "Are you sure to delete this task?",
    okText: "Yes",
    cancelText: "No",
    children: (
      <Button danger variant="primary">
        Delete
      </Button>
    ),
  },
}

export const LocaleText: Story = {
  render: () => (
    <Popconfirm title="Are you sure？" okText="Yes" cancelText="No">
      <a href="#delete" onClick={(e) => e.preventDefault()}>
        Delete
      </a>
    </Popconfirm>
  ),
}

export const Placement: Story = {
  render: () => {
    const cell = (p: PopconfirmPlacement, label: string) => (
      <Popconfirm key={p} title="Delete a task" placement={p}>
        <Button>{label}</Button>
      </Popconfirm>
    )
    return (
      <div className="flex flex-col items-center gap-8 p-16">
        <div className="flex gap-2">
          {cell("topLeft", "TL")}
          {cell("top", "Top")}
          {cell("topRight", "TR")}
        </div>
        <div className="flex gap-8">
          <div className="flex flex-col gap-2">
            {cell("leftTop", "LT")}
            {cell("left", "Left")}
            {cell("leftBottom", "LB")}
          </div>
          <div className="flex flex-col gap-2">
            {cell("rightTop", "RT")}
            {cell("right", "Right")}
            {cell("rightBottom", "RB")}
          </div>
        </div>
        <div className="flex gap-2">
          {cell("bottomLeft", "BL")}
          {cell("bottom", "Bottom")}
          {cell("bottomRight", "BR")}
        </div>
      </div>
    )
  },
}

export const ConditionalTrigger: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false)
    const [condition, setCondition] = React.useState(true)
    return (
      <div className="flex flex-col gap-3">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={condition}
            onChange={(e) => setCondition(e.target.checked)}
          />
          Whether directly execute：
        </label>
        <Popconfirm
          title="Are you sure delete this task?"
          open={open}
          onOpenChange={(next) => {
            if (!next) {
              setOpen(false)
              return
            }
            if (condition) {
              setOpen(true)
            } else {
              console.log("run directly")
            }
          }}
          onConfirm={() => console.log("confirmed")}
        >
          <Button danger>Delete a task</Button>
        </Popconfirm>
      </div>
    )
  },
}

export const CustomizeIcon: Story = {
  render: () => (
    <Popconfirm
      title="Are you sure？"
      icon={
        <Icon
          name="question-circle"
          theme="filled"
          className="mt-0.5 size-[14px] text-primary"
        />
      }
    >
      <Button>Delete</Button>
    </Popconfirm>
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
    <OverviewCard title={kitOverviewDemos["popconfirm"].title}>
      {kitOverviewDemos["popconfirm"].render()}
    </OverviewCard>
  ),
} as unknown as Story
