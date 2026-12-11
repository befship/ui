import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { List } from "@/components/ui/list"
import { Avatar } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"
import { Icon } from "@/components/ui/icon"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/List",
  component: List,
  tags: ["autodocs"],
} satisfies Meta<typeof List>

export default meta
type Story = StoryObj<typeof meta>

const simpleData = [
  "Racing car sprays burning fuel into crowd.",
  "Japanese princess to wed commoner.",
  "Australian walks 100km after outback crash.",
  "Man charged over missing wedding girl.",
  "Los Angeles battles huge wildfires.",
]

export const Simple: Story = {
  args: {
    header: <div>Header</div>,
    footer: <div>Footer</div>,
    bordered: true,
    dataSource: simpleData,
    renderItem: (item: string) => <List.Item>{item}</List.Item>,
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <List
        size="large"
        header={<div>Header</div>}
        footer={<div>Footer</div>}
        bordered
        dataSource={simpleData}
        renderItem={(item) => <List.Item>{item}</List.Item>}
      />
      <List
        header={<div>Header</div>}
        footer={<div>Footer</div>}
        bordered
        dataSource={simpleData}
        renderItem={(item) => <List.Item>{item}</List.Item>}
      />
      <List
        size="small"
        header={<div>Header</div>}
        footer={<div>Footer</div>}
        bordered
        dataSource={simpleData}
        renderItem={(item) => <List.Item>{item}</List.Item>}
      />
    </div>
  ),
}

type BasicItem = {
  title: string
  description: string
}

const basicData: BasicItem[] = [
  {
    title: "Ant Design Title 1",
    description:
      "Ant Design, a design language for background applications, is refined by Ant UED Team.",
  },
  {
    title: "Ant Design Title 2",
    description:
      "Ant Design, a design language for background applications, is refined by Ant UED Team.",
  },
  {
    title: "Ant Design Title 3",
    description:
      "Ant Design, a design language for background applications, is refined by Ant UED Team.",
  },
  {
    title: "Ant Design Title 4",
    description:
      "Ant Design, a design language for background applications, is refined by Ant UED Team.",
  },
]

export const Basic: Story = {
  render: () => (
    <List
      itemLayout="horizontal"
      dataSource={basicData}
      renderItem={(item) => (
        <List.Item
          actions={[
            <a key="edit">edit</a>,
            <a key="more">more</a>,
          ]}
        >
          <List.Item.Meta
            avatar={<Avatar>H</Avatar>}
            title={<a>{item.title}</a>}
            description={item.description}
          />
        </List.Item>
      )}
    />
  ),
}

export const LoadMore: Story = {
  render: function LoadMoreStory() {
    const [data, setData] = React.useState(basicData.slice(0, 2))
    const [loading, setLoading] = React.useState(false)

    return (
      <List
        loading={loading}
        itemLayout="horizontal"
        loadMore={
          <button
            type="button"
            className="rounded-[2px] border border-solid border-[#d9d9d9] bg-white px-4 py-1 text-sm hover:border-primary hover:text-primary"
            onClick={() => {
              setLoading(true)
              window.setTimeout(() => {
                setData(basicData)
                setLoading(false)
              }, 600)
            }}
          >
            loading more
          </button>
        }
        dataSource={data}
        renderItem={(item) => (
          <List.Item
            actions={[
              <a key="edit">edit</a>,
              <a key="more">more</a>,
            ]}
          >
            <List.Item.Meta
              avatar={<Avatar icon={<Icon name="user" />} />}
              title={<a>{item.title}</a>}
              description={item.description}
            />
          </List.Item>
        )}
      />
    )
  },
}

export const Vertical: Story = {
  render: () => (
    <List
      itemLayout="vertical"
      size="large"
      dataSource={basicData}
      renderItem={(item) => (
        <List.Item
          key={item.title}
          actions={[
            <span key="star" className="inline-flex items-center gap-1">
              <Icon name="star" /> 156
            </span>,
            <a key="edit">edit</a>,
          ]}
          extra={
            <img
              width={272}
              alt="logo"
              src="https://gw.alipayobjects.com/zos/rmsportal/mqaQswcyDLcXyDKnZfES.png"
            />
          }
        >
          <List.Item.Meta
            avatar={<Avatar>A</Avatar>}
            title={<a>{item.title}</a>}
            description={item.description}
          />
          {item.description}
        </List.Item>
      )}
    />
  ),
}

export const Grid: Story = {
  render: () => (
    <List
      grid={{ gutter: 16, column: 4 }}
      dataSource={basicData}
      renderItem={(item) => (
        <List.Item>
          <Card title={item.title}>Card content</Card>
        </List.Item>
      )}
    />
  ),
}

export const Loading: Story = {
  args: {
    loading: true,
    dataSource: [],
    renderItem: () => null,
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
    <OverviewCard title={kitOverviewDemos["list"].title}>
      {kitOverviewDemos["list"].render()}
    </OverviewCard>
  ),
} as Story
