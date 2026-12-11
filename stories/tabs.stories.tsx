import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Tabs } from "@/components/ui/tabs"
import { Icon } from "@/components/ui/icon"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Tabs",
  component: Tabs,
  tags: ["autodocs"],
} satisfies Meta<typeof Tabs>

export default meta
type Story = StoryObj<typeof meta>

const basicItems = [
  { key: "1", label: "Tab 1", children: "Content of Tab Pane 1" },
  { key: "2", label: "Tab 2", children: "Content of Tab Pane 2" },
  { key: "3", label: "Tab 3", children: "Content of Tab Pane 3" },
]

export const Basic: Story = {
  args: {
    defaultActiveKey: "1",
    items: basicItems,
  },
}

export const Disabled: Story = {
  args: {
    defaultActiveKey: "1",
    items: [
      { key: "1", label: "Tab 1", children: "Tab 1" },
      { key: "2", label: "Tab 2", disabled: true, children: "Tab 2" },
      { key: "3", label: "Tab 3", children: "Tab 3" },
    ],
  },
}

export const Centered: Story = {
  args: {
    centered: true,
    defaultActiveKey: "1",
    items: basicItems,
  },
}

export const IconTabs: Story = {
  args: {
    defaultActiveKey: "1",
    items: [
      {
        key: "1",
        icon: <Icon name="apple" />,
        label: "Tab 1",
        children: "Tab 1",
      },
      {
        key: "2",
        icon: <Icon name="android" />,
        label: "Tab 2",
        children: "Tab 2",
      },
      {
        key: "3",
        icon: <Icon name="windows" />,
        label: "Tab 3",
        children: "Tab 3",
      },
    ],
  },
}

export const Slide: Story = {
  render: () => (
    <div className="max-w-[400px]">
      <Tabs
        defaultActiveKey="1"
        items={Array.from({ length: 10 }, (_, i) => ({
          key: String(i + 1),
          label: `Tab${i + 1}`,
          children: `Content of tab ${i + 1}`,
        }))}
      />
    </div>
  ),
}

export const ExtraAction: Story = {
  args: {
    defaultActiveKey: "1",
    tabBarExtraContent: <a className="text-primary">Extra Action</a>,
    items: basicItems,
  },
}

export const Card: Story = {
  args: {
    type: "card",
    defaultActiveKey: "1",
    items: basicItems,
  },
}

export const EditableCard: Story = {
  render: function EditableCardStory() {
    const [items, setItems] = React.useState(
      Array.from({ length: 3 }, (_, i) => ({
        key: String(i + 1),
        label: `Tab ${i + 1}`,
        children: `Content of Tab Pane ${i + 1}`,
      }))
    )
    const [activeKey, setActiveKey] = React.useState("1")
    const newTabIndex = React.useRef(3)

    return (
      <Tabs
        type="editable-card"
        activeKey={activeKey}
        onChange={setActiveKey}
        onEdit={(targetKey, action) => {
          if (action === "add") {
            newTabIndex.current += 1
            const key = String(newTabIndex.current)
            setItems((prev) => [
              ...prev,
              {
                key,
                label: `Tab ${key}`,
                children: `Content of Tab Pane ${key}`,
              },
            ])
            setActiveKey(key)
          } else {
            const key = String(targetKey)
            setItems((prev) => {
              const next = prev.filter((t) => t.key !== key)
              if (key === activeKey && next.length) {
                setActiveKey(next[next.length - 1]!.key)
              }
              return next
            })
          }
        }}
        items={items}
      />
    )
  },
}

export const PositionLeft: Story = {
  args: {
    tabPosition: "left",
    defaultActiveKey: "1",
    style: { height: 220 },
    items: basicItems,
  },
}

export const Size: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <Tabs size="small" defaultActiveKey="1" items={basicItems} />
      <Tabs size="middle" defaultActiveKey="1" items={basicItems} />
      <Tabs size="large" defaultActiveKey="1" items={basicItems} />
    </div>
  ),
}

export const TabPaneComposition: Story = {
  render: () => (
    <Tabs defaultActiveKey="1">
      <Tabs.TabPane tab="Tab 1" key="1">
        Content of Tab Pane 1
      </Tabs.TabPane>
      <Tabs.TabPane tab="Tab 2" key="2">
        Content of Tab Pane 2
      </Tabs.TabPane>
      <Tabs.TabPane tab="Tab 3" key="3">
        Content of Tab Pane 3
      </Tabs.TabPane>
    </Tabs>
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
    <OverviewCard title={kitOverviewDemos["tabs"].title}>
      {kitOverviewDemos["tabs"].render()}
    </OverviewCard>
  ),
} as Story
