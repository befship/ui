import type { Meta, StoryObj } from "@storybook/react"

import { Button } from "@/components/ui/button"
import { Dropdown } from "@/components/ui/dropdown"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const items = [
  { key: "1", label: "1st menu item" },
  { key: "2", label: "2nd menu item" },
  { key: "3", label: "3rd menu item" },
]

const meta = {
  title: "Components/Dropdown",
  component: Dropdown,
  tags: ["autodocs"],
} satisfies Meta<typeof Dropdown>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {
    menu: { items },
    children: <Button variant="link">Hover me</Button>,
    trigger: ["hover"],
  },
}

export const Placement: Story = {
  args: {
    children: <Button>Placement</Button>,
    menu: { items },
  },
  render: () => (
    <div className="flex flex-wrap gap-3 p-16">
      {(
        [
          "bottomLeft",
          "bottom",
          "bottomRight",
          "topLeft",
          "top",
          "topRight",
        ] as const
      ).map((placement) => (
        <Dropdown key={placement} placement={placement} menu={{ items }}>
          <Button>{placement}</Button>
        </Dropdown>
      ))}
    </div>
  ),
}

export const Arrow: Story = {
  args: {
    arrow: true,
    menu: { items },
    children: <Button>With arrow</Button>,
  },
}

export const OtherElements: Story = {
  args: {
    menu: {
      items: [
        { key: "1", label: "1st menu item" },
        { key: "2", label: "2nd menu item" },
        { key: "d", type: "divider" },
        { key: "3", label: "3rd menu item (disabled)", disabled: true },
        { key: "4", label: "Danger item", danger: true },
      ],
    },
    children: <Button>Click me</Button>,
  },
}

export const ClickTrigger: Story = {
  args: {
    trigger: ["click"],
    menu: { items },
    children: <Button variant="primary">Click me</Button>,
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
    <OverviewCard title={kitOverviewDemos["dropdown"].title}>
      {kitOverviewDemos["dropdown"].render()}
    </OverviewCard>
  ),
} as unknown as Story
