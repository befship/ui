import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Button } from "@/components/ui/button"
import { Transfer, type TransferItem } from "@/components/ui/transfer"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const mockData: TransferItem[] = Array.from({ length: 14 }, (_, i) => ({
  key: String(i),
  title: `content${i + 1}`,
  description: `description of content${i + 1}`,
  disabled: i === 3,
}))

const meta = {
  title: "Components/Transfer",
  component: Transfer,
  tags: ["autodocs"],
} satisfies Meta<typeof Transfer>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  render: () => {
    const [targetKeys, setTargetKeys] = React.useState<string[]>(["1", "3"])
    return (
      <Transfer
        dataSource={mockData}
        targetKeys={targetKeys}
        onChange={(next) => setTargetKeys(next)}
        render={(item) => item.title}
        titles={["Source", "Target"]}
      />
    )
  },
}

export const ShowSearch: Story = {
  render: () => {
    const [targetKeys, setTargetKeys] = React.useState<string[]>(["2", "5"])
    return (
      <Transfer
        dataSource={mockData}
        targetKeys={targetKeys}
        onChange={(next) => setTargetKeys(next)}
        showSearch
        filterOption={(input, item) =>
          String(item.title ?? "")
            .toLowerCase()
            .includes(input.toLowerCase())
        }
        render={(item) => item.title}
      />
    )
  },
}

export const OneWay: Story = {
  render: () => {
    const [targetKeys, setTargetKeys] = React.useState<string[]>(["0", "2"])
    return (
      <Transfer
        dataSource={mockData}
        targetKeys={targetKeys}
        onChange={(next) => setTargetKeys(next)}
        oneWay
        render={(item) => item.title}
      />
    )
  },
}

export const WithFooter: Story = {
  render: () => {
    const [targetKeys, setTargetKeys] = React.useState<string[]>(["4"])
    return (
      <Transfer
        dataSource={mockData}
        targetKeys={targetKeys}
        onChange={(next) => setTargetKeys(next)}
        showSearch
        render={(item) => item.title}
        footer={({ direction }) =>
          direction === "left" ? (
            <Button size="sm" variant="text">
              Reload
            </Button>
          ) : (
            <span className="text-xs text-foreground-secondary">1 / 1</span>
          )
        }
      />
    )
  },
}

export const Disabled: Story = {
  args: {
    dataSource: mockData,
    defaultTargetKeys: ["1", "2"],
    disabled: true,
    render: (item) => item.title as string,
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
    <OverviewCard title={kitOverviewDemos["transfer"].title}>
      {kitOverviewDemos["transfer"].render()}
    </OverviewCard>
  ),
} as Story
