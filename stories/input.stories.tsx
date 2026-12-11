import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Input } from "@/components/ui/input"
import { Icon } from "@/components/ui/icon"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {
    placeholder: "Basic usage",
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex w-80 flex-col gap-3">
      <Input size="lg" placeholder="large size" />
      <Input placeholder="default size" />
      <Input size="sm" placeholder="small size" />
    </div>
  ),
}

export const PrefixSuffix: Story = {
  render: () => (
    <div className="flex w-80 flex-col gap-3">
      <Input prefix={<Icon name="user" size="sm" />} placeholder="prefix" />
      <Input suffix={<Icon name="info-circle" size="sm" />} defaultValue="mysite" />
      <Input allowClear defaultValue="allow clear" />
    </div>
  ),
}

export const Addon: Story = {
  render: () => (
    <div className="flex w-[420px] flex-col gap-3">
      <Input addonBefore="http://" addonAfter=".com" defaultValue="mysite" />
      <Input addonBefore="0571" defaultValue="26888888" />
    </div>
  ),
}

export const Search: Story = {
  render: () => (
    <div className="flex w-80 flex-col gap-3">
      <Input.Search placeholder="input search text" onSearch={console.log} />
      <Input.Search
        placeholder="input search text"
        enterButton
        onSearch={console.log}
      />
      <Input.Search
        placeholder="input search text"
        enterButton="Search"
        size="lg"
        onSearch={console.log}
      />
    </div>
  ),
}

export const Password: Story = {
  render: () => (
    <div className="w-80">
      <Input.Password placeholder="input password" />
    </div>
  ),
}

export const TextArea: Story = {
  render: () => (
    <div className="flex w-[420px] flex-col gap-3">
      <Input.TextArea rows={4} placeholder="Autosize height based on content lines" />
      <Input.TextArea
        showCount
        maxLength={100}
        placeholder="with count"
        autoSize={{ minRows: 2, maxRows: 6 }}
      />
    </div>
  ),
}

export const Disabled: Story = {
  args: {
    disabled: true,
    defaultValue: "disabled",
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
    <OverviewCard title={kitOverviewDemos["input"].title}>
      {kitOverviewDemos["input"].render()}
    </OverviewCard>
  ),
} as Story
