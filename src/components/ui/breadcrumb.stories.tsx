import type { Meta, StoryObj } from "@storybook/react"
import { Home } from "lucide-react"

import { Breadcrumb } from "./breadcrumb"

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
      { title: "Home", href: "/", icon: <Home className="size-3.5" /> },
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
