import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { AutoComplete } from "@/components/ui/autocomplete"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/AutoComplete",
  component: AutoComplete,
  tags: ["autodocs"],
} satisfies Meta<typeof AutoComplete>

export default meta
type Story = StoryObj<typeof meta>

const mock = ["Burns Bay Road", "Downing Street", "Wall Street"]

export const Basic: Story = {
  args: {
    placeholder: "input here",
    options: mock.map((v) => ({ value: v })),
    className: "w-60",
  },
}

export const NonCaseSensitive: Story = {
  args: {
    placeholder: "try to type `b`",
    options: mock.map((v) => ({ value: v })),
    filterOption: (input, option) =>
      option.value.toUpperCase().includes(input.toUpperCase()),
    className: "w-60",
  },
}

export const Controlled: Story = {
  render: () => {
    const [value, setValue] = React.useState("")
    const [options, setOptions] = React.useState<{ value: string }[]>([])
    return (
      <AutoComplete
        className="w-60"
        value={value}
        options={options}
        onChange={setValue}
        onSearch={(text) => {
          setOptions(
            !text
              ? []
              : [text, text + text, text + text + text].map((v) => ({ value: v }))
          )
        }}
        placeholder="control mode"
      />
    )
  },
}

export const CertainCategory: Story = {
  args: {
    className: "w-60",
    placeholder: "input here",
    options: [
      { value: "Libraries", label: "Libraries" },
      { value: "Solutions", label: "Solutions" },
      { value: "Articles", label: "Articles" },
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
    <OverviewCard title={kitOverviewDemos["autocomplete"].title}>
      {kitOverviewDemos["autocomplete"].render()}
    </OverviewCard>
  ),
} as Story
