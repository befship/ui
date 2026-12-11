import type { Meta, StoryObj } from "@storybook/react"

import { Button } from "@/components/ui/button"
import { Descriptions } from "@/components/ui/descriptions"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Descriptions",
  component: Descriptions,
  tags: ["autodocs"],
} satisfies Meta<typeof Descriptions>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  render: () => (
    <Descriptions title="User Info">
      <Descriptions.Item label="UserName">Zhou Maomao</Descriptions.Item>
      <Descriptions.Item label="Telephone">1810000000</Descriptions.Item>
      <Descriptions.Item label="Live">Hangzhou, Zhejiang</Descriptions.Item>
      <Descriptions.Item label="Remark">empty</Descriptions.Item>
      <Descriptions.Item label="Address">
        No. 18, Wantang Road, Xihu District, Hangzhou, Zhejiang, China
      </Descriptions.Item>
    </Descriptions>
  ),
}

export const Border: Story = {
  render: () => (
    <Descriptions title="User Info" bordered>
      <Descriptions.Item label="Product">Cloud Database</Descriptions.Item>
      <Descriptions.Item label="Billing Mode">Prepaid</Descriptions.Item>
      <Descriptions.Item label="Automatic Renewal">YES</Descriptions.Item>
      <Descriptions.Item label="Order time">2018-04-24 18:00:00</Descriptions.Item>
      <Descriptions.Item label="Usage Time" span={2}>
        2019-04-24 18:00:00
      </Descriptions.Item>
      <Descriptions.Item label="Status" span={3}>
        Running
      </Descriptions.Item>
      <Descriptions.Item label="Negotiated Amount">$80.00</Descriptions.Item>
      <Descriptions.Item label="Discount">$20.00</Descriptions.Item>
      <Descriptions.Item label="Official Receipts">$60.00</Descriptions.Item>
      <Descriptions.Item label="Config Info">
        Data disk type: MongoDB
        <br />
        Database version: 3.4
        <br />
        Package: dds.mongo.mid
      </Descriptions.Item>
    </Descriptions>
  ),
}

export const CustomSize: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      {(["default", "middle", "small"] as const).map((size) => (
        <Descriptions
          key={size}
          title={`Size ${size}`}
          bordered
          size={size}
          extra={
            <Button size="sm" variant="primary">
              Edit
            </Button>
          }
        >
          <Descriptions.Item label="Product">Cloud Database</Descriptions.Item>
          <Descriptions.Item label="Billing">Prepaid</Descriptions.Item>
          <Descriptions.Item label="Time">18:00:00</Descriptions.Item>
          <Descriptions.Item label="Amount">$80.00</Descriptions.Item>
          <Descriptions.Item label="Discount">$20.00</Descriptions.Item>
          <Descriptions.Item label="Official">$60.00</Descriptions.Item>
        </Descriptions>
      ))}
    </div>
  ),
}

export const Vertical: Story = {
  render: () => (
    <Descriptions title="User Info" layout="vertical">
      <Descriptions.Item label="UserName">Zhou Maomao</Descriptions.Item>
      <Descriptions.Item label="Telephone">1810000000</Descriptions.Item>
      <Descriptions.Item label="Live">Hangzhou, Zhejiang</Descriptions.Item>
      <Descriptions.Item label="Address" span={2}>
        No. 18, Wantang Road, Xihu District, Hangzhou, Zhejiang, China
      </Descriptions.Item>
    </Descriptions>
  ),
}

export const VerticalBorder: Story = {
  render: () => (
    <Descriptions title="User Info" layout="vertical" bordered>
      <Descriptions.Item label="Product">Cloud Database</Descriptions.Item>
      <Descriptions.Item label="Billing Mode">Prepaid</Descriptions.Item>
      <Descriptions.Item label="Automatic Renewal">YES</Descriptions.Item>
    </Descriptions>
  ),
}

export const ColumnSpan: Story = {
  render: () => (
    <Descriptions bordered column={3} size="small">
      <Descriptions.Item label="Product">Cloud Database</Descriptions.Item>
      <Descriptions.Item label="Billing" span={2}>
        Prepaid
      </Descriptions.Item>
      <Descriptions.Item label="Config Info" span={3}>
        Data disk type: MongoDB · Database version: 3.4 · Package: dds.mongo.mid
      </Descriptions.Item>
    </Descriptions>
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
    <OverviewCard title={kitOverviewDemos["descriptions"].title}>
      {kitOverviewDemos["descriptions"].render()}
    </OverviewCard>
  ),
} as Story
