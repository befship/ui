import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Card } from "@/components/ui/card"
import { Icon } from "@/components/ui/icon"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {
    title: "Card Title",
    extra: <a className="text-primary">More</a>,
    children: (
      <>
        <p className="m-0">Card content</p>
        <p className="m-0">Card content</p>
        <p className="m-0 mb-0">Card content</p>
      </>
    ),
  },
}

export const Small: Story = {
  args: {
    size: "small",
    title: "Small size card",
    extra: <a className="text-primary">More</a>,
    children: <p className="m-0">Card content</p>,
  },
}

export const NoBorder: Story = {
  render: () => (
    <div className="bg-muted p-6">
      <Card bordered={false} title="Card title">
        <p className="m-0">Card content</p>
      </Card>
    </div>
  ),
}

export const Simple: Story = {
  args: {
    children: <p className="m-0">Card content</p>,
  },
}

export const CustomizedContent: Story = {
  render: () => (
    <Card
      hoverable
      style={{ width: 240 }}
      cover={
        <img
          alt="example"
          src="https://os.alipayobjects.com/rmsportal/QBnOOoLaAfKPirc.png"
        />
      }
    >
      <Card.Meta
        title="Europe Street beat"
        description="www.instagram.com"
      />
    </Card>
  ),
}

export const Loading: Story = {
  render: () => (
    <div className="flex gap-4">
      <Card loading style={{ width: 300 }} title="Card title">
        Content
      </Card>
      <Card style={{ width: 300 }} title="Card title">
        Content
      </Card>
    </div>
  ),
}

export const GridCard: Story = {
  render: () => (
    <Card title="Card Title">
      {Array.from({ length: 7 }, (_, i) => (
        <Card.Grid key={i}>Content</Card.Grid>
      ))}
    </Card>
  ),
}

export const InnerCard: Story = {
  render: () => (
    <Card title="Card title">
      <Card type="inner" title="Inner Card title" extra={<a>More</a>}>
        Inner Card content
      </Card>
      <Card
        className="mt-4"
        type="inner"
        title="Inner Card title"
        extra={<a>More</a>}
      >
        Inner Card content
      </Card>
    </Card>
  ),
}

export const WithTabs: Story = {
  render: () => {
    const [key, setKey] = React.useState("tab1")
    const content: Record<string, string> = {
      tab1: "Content of tab 1",
      tab2: "Content of tab 2",
      tab3: "Content of tab 3",
    }
    return (
      <Card
        title="Card title"
        extra={<a>More</a>}
        tabList={[
          { key: "tab1", tab: "Tab 1" },
          { key: "tab2", tab: "Tab 2" },
          { key: "tab3", tab: "Tab 3" },
        ]}
        activeTabKey={key}
        onTabChange={setKey}
      >
        {content[key]}
      </Card>
    )
  },
}

export const SupportMore: Story = {
  render: () => (
    <Card
      style={{ width: 300 }}
      cover={
        <img
          alt="example"
          src="https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png"
        />
      }
      actions={[
        <Icon key="setting" name="setting" />,
        <Icon key="edit" name="edit" />,
        <Icon key="ellipsis" name="ellipsis" />,
      ]}
    >
      <Card.Meta
        avatar={
          <span className="inline-flex size-8 items-center justify-center rounded-full bg-primary text-xs text-white">
            A
          </span>
        }
        title="Card title"
        description="This is the description"
      />
    </Card>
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
    <OverviewCard title={kitOverviewDemos["card"].title}>
      {kitOverviewDemos["card"].render()}
    </OverviewCard>
  ),
} as Story
