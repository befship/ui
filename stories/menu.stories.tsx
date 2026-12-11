import type { Meta, StoryObj } from "@storybook/react"
import * as React from "react"

import { Icon } from "@/components/ui/icon"
import { Menu, type MenuItemType } from "@/components/ui/menu"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const items: MenuItemType[] = [
  {
    key: "1",
    icon: <Icon name="mail" size="sm" />,
    label: "Navigation One",
  },
  {
    key: "2",
    icon: <Icon name="appstore" size="sm" />,
    label: "Navigation Two",
    children: [
      { key: "2-1", label: "Option 1" },
      { key: "2-2", label: "Option 2" },
      {
        key: "2-3",
        label: "Submenu",
        children: [
          { key: "2-3-1", label: "Option 3" },
          { key: "2-3-2", label: "Option 4" },
        ],
      },
    ],
  },
  {
    key: "3",
    icon: <Icon name="setting" size="sm" />,
    label: "Navigation Three",
    children: [
      { key: "g1", type: "group", label: "Group 1", children: [
        { key: "3-1", label: "Option 1" },
        { key: "3-2", label: "Option 2" },
      ]},
      { key: "g2", type: "group", label: "Group 2", children: [
        { key: "3-3", label: "Option 3" },
        { key: "3-4", label: "Option 4" },
      ]},
    ],
  },
]

const meta = {
  title: "Components/Menu",
  component: Menu,
  tags: ["autodocs"],
} satisfies Meta<typeof Menu>

export default meta
type Story = StoryObj<typeof meta>

export const Inline: Story = {
  args: {
    mode: "inline",
    defaultSelectedKeys: ["1"],
    defaultOpenKeys: ["2"],
    items,
    className: "w-64 border border-border",
  },
}

export const Horizontal: Story = {
  args: {
    mode: "horizontal",
    defaultSelectedKeys: ["1"],
    items,
  },
}

export const Vertical: Story = {
  args: {
    mode: "vertical",
    defaultSelectedKeys: ["1"],
    items,
    className: "w-64 border border-border",
  },
}

export const Collapsed: Story = {
  args: {
    mode: "inline",
    inlineCollapsed: true,
    defaultSelectedKeys: ["1"],
    items,
    className: "border border-border",
  },
}

export const Dark: Story = {
  args: {
    mode: "inline",
    theme: "dark",
    defaultSelectedKeys: ["1"],
    defaultOpenKeys: ["2"],
    items,
    className: "w-64",
  },
}

export const OpenCurrentOnly: Story = {
  render: () => {
    const [openKeys, setOpenKeys] = React.useState<React.Key[]>(["2"])
    return (
      <Menu
        mode="inline"
        openCurrentOnly
        openKeys={openKeys}
        onOpenChange={setOpenKeys}
        defaultSelectedKeys={["2-1"]}
        items={items}
        className="w-64 border border-border"
      />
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
    <OverviewCard title={kitOverviewDemos["menu"].title}>
      {kitOverviewDemos["menu"].render()}
    </OverviewCard>
  ),
} as Story
