import type { Meta, StoryObj } from "@storybook/react"

import { Cascader, type CascaderOption } from "@/components/ui/cascader"

const options: CascaderOption[] = [
  {
    value: "zhejiang",
    label: "Zhejiang",
    children: [
      {
        value: "hangzhou",
        label: "Hangzhou",
        children: [
          { value: "xihu", label: "West Lake" },
          { value: "xiasha", label: "Xia Sha", disabled: true },
        ],
      },
    ],
  },
  {
    value: "jiangsu",
    label: "Jiangsu",
    children: [
      {
        value: "nanjing",
        label: "Nanjing",
        children: [{ value: "zhonghuamen", label: "Zhong Hua Men" }],
      },
    ],
  },
]

const meta = {
  title: "Components/Cascader",
  component: Cascader,
  tags: ["autodocs"],
} satisfies Meta<typeof Cascader>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {
    options,
    placeholder: "Please Select",
    className: "w-[210px]",
  },
}

export const DefaultValue: Story = {
  args: {
    options,
    defaultValue: ["zhejiang", "hangzhou", "xihu"],
    className: "w-[210px]",
  },
}

export const Hover: Story = {
  args: {
    options,
    expandTrigger: "hover",
    className: "w-[210px]",
  },
}

export const ChangeOnSelect: Story = {
  args: {
    options,
    changeOnSelect: true,
    className: "w-[210px]",
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Cascader options={options} size="lg" className="w-[210px]" />
      <Cascader options={options} size="default" className="w-[210px]" />
      <Cascader options={options} size="sm" className="w-[210px]" />
    </div>
  ),
}

export const DisabledOption: Story = {
  args: {
    options,
    className: "w-[210px]",
  },
}
