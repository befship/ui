import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Radio } from "@/components/ui/radio"
import { Button } from "@/components/ui/button"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Radio",
  component: Radio,
  tags: ["autodocs"],
} satisfies Meta<typeof Radio>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {
    children: "Radio",
  },
}

export const Disabled: Story = {
  render: () => {
    const [disabled, setDisabled] = React.useState(true)
    return (
      <div className="flex flex-col gap-3">
        <Radio defaultChecked disabled={disabled}>
          Disabled
        </Radio>
        <Radio disabled={disabled}>Disabled</Radio>
        <Button onClick={() => setDisabled((d) => !d)}>Toggle disabled</Button>
      </div>
    )
  },
}

export const Group: Story = {
  render: () => (
    <Radio.Group defaultValue="a">
      <Radio value="a">Option A</Radio>
      <Radio value="b">Option B</Radio>
      <Radio value="c">Option C</Radio>
      <Radio value="d">Option D</Radio>
    </Radio.Group>
  ),
}

export const Vertical: Story = {
  render: () => (
    <Radio.Group direction="vertical" defaultValue={1}>
      <Radio value={1}>Option A</Radio>
      <Radio value={2}>Option B</Radio>
      <Radio value={3}>Option C</Radio>
      <Radio value={4}>
        More...
        <InputLike />
      </Radio>
    </Radio.Group>
  ),
}

function InputLike() {
  return (
    <input
      className="ml-2 h-8 rounded-[2px] border border-border px-2 text-sm"
      placeholder="Please input"
    />
  )
}

export const Options: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Radio.Group
        options={["Apple", "Pear", "Orange"]}
        defaultValue="Apple"
      />
      <Radio.Group
        options={[
          { label: "Apple", value: "Apple" },
          { label: "Pear", value: "Pear" },
          { label: "Orange", value: "Orange", disabled: true },
        ]}
        defaultValue="Apple"
      />
    </div>
  ),
}

export const ButtonStyle: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Radio.Group
        optionType="button"
        defaultValue="Hangzhou"
        options={["Hangzhou", "Shanghai", "Beijing", "Chengdu"]}
      />
      <Radio.Group
        optionType="button"
        buttonStyle="solid"
        defaultValue="a"
        size="lg"
      >
        <Radio.Button value="a">Hangzhou</Radio.Button>
        <Radio.Button value="b">Shanghai</Radio.Button>
        <Radio.Button value="c">Beijing</Radio.Button>
        <Radio.Button value="d">Chengdu</Radio.Button>
      </Radio.Group>
      <Radio.Group optionType="button" size="sm" defaultValue="a">
        <Radio.Button value="a">Hangzhou</Radio.Button>
        <Radio.Button value="b">Shanghai</Radio.Button>
        <Radio.Button value="c">Beijing</Radio.Button>
      </Radio.Group>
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
    <OverviewCard title={kitOverviewDemos["radio"].title}>
      {kitOverviewDemos["radio"].render()}
    </OverviewCard>
  ),
} as Story
