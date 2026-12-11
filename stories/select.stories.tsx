import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Select, type SelectOption } from "@/components/ui/select"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const options: SelectOption[] = [
  { value: "jack", label: "Jack" },
  { value: "lucy", label: "Lucy" },
  { value: "tom", label: "Tom" },
]

const meta = {
  title: "Components/Select",
  component: Select,
  tags: ["autodocs"],
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {
    options,
    placeholder: "Select a person",
    className: "w-[210px]",
  },
}

export const WithSearch: Story = {
  args: {
    options,
    showSearch: true,
    placeholder: "Select with search field",
    className: "w-[210px]",
  },
}

export const Multiple: Story = {
  args: {
    mode: "multiple",
    options,
    placeholder: "multiple selection",
    className: "w-[280px]",
    allowClear: true,
  },
}

export const Tags: Story = {
  args: {
    mode: "tags",
    options,
    placeholder: "Tags mode",
    className: "w-[280px]",
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Select options={options} size="lg" className="w-[210px]" placeholder="Large" />
      <Select options={options} size="default" className="w-[210px]" placeholder="Default" />
      <Select options={options} size="sm" className="w-[210px]" placeholder="Small" />
    </div>
  ),
}

export const OptionGroup: Story = {
  args: {
    className: "w-[210px]",
    placeholder: "Select",
    options: [
      {
        label: "Manager",
        options: [
          { value: "jack", label: "Jack" },
          { value: "lucy", label: "Lucy" },
        ],
      },
      {
        label: "Engineer",
        options: [
          { value: "yiminghe", label: "Yiminghe" },
          { value: "disabled", label: "Disabled", disabled: true },
        ],
      },
    ],
  },
}

export const MaxTagCount: Story = {
  args: {
    mode: "multiple",
    options,
    defaultValue: ["jack", "lucy", "tom"],
    maxTagCount: 1,
    className: "w-[280px]",
  },
}

export const Controlled: Story = {
  render: () => {
    const [value, setValue] = React.useState<string | number | (string | number)[]>("lucy")
    return (
      <Select
        className="w-[210px]"
        options={options}
        value={value}
        onChange={setValue}
        allowClear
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
    <OverviewCard title={kitOverviewDemos["select"].title}>
      {kitOverviewDemos["select"].render()}
    </OverviewCard>
  ),
} as Story
