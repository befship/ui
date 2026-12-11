import type { Meta, StoryObj } from "@storybook/react"

import { DatePicker } from "@/components/ui/datepicker"

const meta = {
  title: "Components/DatePicker",
  component: DatePicker,
  tags: ["autodocs"],
} satisfies Meta<typeof DatePicker>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {
    placeholder: "Select date",
    className: "w-64",
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <DatePicker size="lg" className="w-64" />
      <DatePicker size="default" className="w-64" />
      <DatePicker size="sm" className="w-64" />
    </div>
  ),
}

export const ShowTime: Story = {
  args: {
    showTime: true,
    className: "w-64",
  },
}

export const Month: Story = {
  args: {
    picker: "month",
    placeholder: "请选择月份",
    className: "w-64",
  },
}

export const Year: Story = {
  args: {
    picker: "year",
    className: "w-64",
  },
}

export const Range: Story = {
  render: () => (
    <DatePicker.RangePicker className="w-80" />
  ),
}

export const Format: Story = {
  args: {
    format: "DD/MM/YYYY",
    defaultValue: new Date(2020, 4, 6),
    className: "w-64",
  },
}
