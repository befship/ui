import type { Meta, StoryObj } from "@storybook/react"
import * as React from "react"

import { Pagination } from "@/components/ui/pagination"

const meta = {
  title: "Components/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  args: {
    total: 50,
    defaultCurrent: 1,
  },
} satisfies Meta<typeof Pagination>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {}

export const More: Story = {
  args: { total: 500, defaultCurrent: 6 },
}

export const Changer: Story = {
  args: { total: 500, showSizeChanger: true, defaultCurrent: 3 },
}

export const Jumper: Story = {
  args: {
    total: 500,
    showQuickJumper: true,
    showSizeChanger: true,
    showTotal: true,
  },
}

export const Mini: Story = {
  args: { size: "sm", total: 50 },
}

export const Simple: Story = {
  args: { simple: true, total: 50 },
}

export const Controlled: Story = {
  render: () => {
    const [current, setCurrent] = React.useState(3)
    return (
      <Pagination
        current={current}
        total={50}
        onChange={(page) => setCurrent(page)}
      />
    )
  },
}

export const Disabled: Story = {
  args: { disabled: true, total: 50, defaultCurrent: 1 },
}
