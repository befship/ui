import type { Meta, StoryObj } from "@storybook/react"

import { Breadcrumb } from "@/components/ui/breadcrumb"
import { Icon } from "@/components/ui/icon"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Breadcrumb",
  component: Breadcrumb,
  tags: ["autodocs"],
} satisfies Meta<typeof Breadcrumb>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {
    items: [
      { title: "Home", href: "/" },
      { title: "Application List", href: "/apps" },
      { title: "An Application" },
    ],
  },
}

export const WithIcon: Story = {
  args: {
    items: [
      { title: "Home", href: "/", icon: <Icon name="home" size="sm" /> },
      { title: "Application Center", href: "/apps" },
      { title: "An Application" },
    ],
  },
}

export const CustomSeparator: Story = {
  args: {
    separator: ">",
    items: [
      { title: "Home", href: "/" },
      { title: "Application List", href: "/apps" },
      { title: "An Application" },
    ],
  },
}

export const WithDropdown: Story = {
  args: {
    items: [
      { title: "Home", href: "/" },
      {
        title: "Application List",
        menu: {
          items: [
            { key: "1", label: "General" },
            { key: "2", label: "Layout" },
            { key: "3", label: "Navigation" },
          ],
        },
      },
      { title: "An Application" },
    ],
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
    <OverviewCard title={kitOverviewDemos["breadcrumb"].title}>
      {kitOverviewDemos["breadcrumb"].render()}
    </OverviewCard>
  ),
} as Story
