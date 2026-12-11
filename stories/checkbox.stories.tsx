import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Checkbox } from "@/components/ui/checkbox"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {
    children: "Checkbox",
    defaultChecked: true,
  },
}

export const Disabled: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Checkbox disabled>Unchecked disabled</Checkbox>
      <Checkbox disabled defaultChecked>
        Checked disabled
      </Checkbox>
    </div>
  ),
}

export const Indeterminate: Story = {
  render: () => {
    const [checkedList, setCheckedList] = React.useState<string[]>(["Apple", "Orange"])
    const options = ["Apple", "Pear", "Orange"]
    const checkAll = checkedList.length === options.length
    const indeterminate =
      checkedList.length > 0 && checkedList.length < options.length

    return (
      <div className="flex flex-col gap-3">
        <Checkbox
          indeterminate={indeterminate}
          checked={checkAll}
          onChange={(e) =>
            setCheckedList(e.target.checked ? options : [])
          }
        >
          Check all
        </Checkbox>
        <Checkbox.Group
          options={options}
          value={checkedList}
          onChange={(v) => setCheckedList(v.map(String))}
        />
      </div>
    )
  },
}

export const Group: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Checkbox.Group
        options={["Apple", "Pear", "Orange"]}
        defaultValue={["Apple"]}
      />
      <Checkbox.Group
        direction="vertical"
        options={[
          { label: "A", value: "A" },
          { label: "B", value: "B" },
          { label: "C", value: "C", disabled: true },
        ]}
        defaultValue={["A"]}
      />
    </div>
  ),
}

export const Controlled: Story = {
  render: () => {
    const [checked, setChecked] = React.useState(true)
    return (
      <div className="flex flex-col gap-2">
        <Checkbox checked={checked} onChange={(e) => setChecked(e.target.checked)}>
          Controlled Checkbox
        </Checkbox>
        <button
          type="button"
          className="w-fit text-sm text-primary"
          onClick={() => setChecked((c) => !c)}
        >
          Toggle
        </button>
      </div>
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
    <OverviewCard title={kitOverviewDemos["checkbox"].title}>
      {kitOverviewDemos["checkbox"].render()}
    </OverviewCard>
  ),
} as Story
