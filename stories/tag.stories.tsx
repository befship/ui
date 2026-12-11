import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Icon } from "@/components/ui/icon"
import { Tag } from "@/components/ui/tag"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Tag",
  component: Tag,
  tags: ["autodocs"],
} satisfies Meta<typeof Tag>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Tag>Tag 1</Tag>
      <Tag>
        <a href="#link">Link</a>
      </Tag>
      <Tag closable>Tag 2</Tag>
      <Tag closable onClose={(e) => e.preventDefault()}>
        Prevent Default
      </Tag>
    </div>
  ),
}

export const Colorful: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      {(
        [
          "magenta",
          "red",
          "volcano",
          "orange",
          "gold",
          "lime",
          "green",
          "cyan",
          "blue",
          "geekblue",
          "purple",
        ] as const
      ).map((c) => (
        <Tag key={c} color={c}>
          {c}
        </Tag>
      ))}
    </div>
  ),
}

export const Custom: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Tag color="#f50">#f50</Tag>
      <Tag color="#2db7f5">#2db7f5</Tag>
      <Tag color="#87d068">#87d068</Tag>
      <Tag color="#108ee9">#108ee9</Tag>
    </div>
  ),
}

export const WithIcon: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Tag icon={<Icon name="check" />} color="green">
        success
      </Tag>
      <Tag icon={<Icon name="close-circle" />} color="red">
        error
      </Tag>
    </div>
  ),
}

export const Checkable: Story = {
  render: () => {
    const [checked, setChecked] = React.useState(true)
    return (
      <Tag.CheckableTag checked={checked} onChange={setChecked}>
        Checkable
      </Tag.CheckableTag>
    )
  },
}

export const TagGroup: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Tag closable>Tag 1</Tag>
      <Tag closable>Tag 2</Tag>
      <Tag closable>Tag 3</Tag>
      <Tag>Unremovable</Tag>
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
    <OverviewCard title={kitOverviewDemos["tag"].title}>
      {kitOverviewDemos["tag"].render()}
    </OverviewCard>
  ),
} as Story
