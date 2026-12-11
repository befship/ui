import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Collapse } from "@/components/ui/collapse"
import { Icon } from "@/components/ui/icon"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const text = `
  A dog is a type of domesticated animal.
  Known for its loyalty and faithfulness,
  it can be found as a welcome guest in many households across the world.
`

const meta = {
  title: "Components/Collapse",
  component: Collapse,
  tags: ["autodocs"],
} satisfies Meta<typeof Collapse>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {
    defaultActiveKey: ["1"],
    children: (
      <>
        <Collapse.Panel header="This is panel header 1" key="1">
          <p className="m-0">{text}</p>
        </Collapse.Panel>
        <Collapse.Panel header="This is panel header 2" key="2">
          <p className="m-0">{text}</p>
        </Collapse.Panel>
        <Collapse.Panel header="This is panel header 3" key="3">
          <p className="m-0">{text}</p>
        </Collapse.Panel>
      </>
    ),
  },
}

export const Accordion: Story = {
  args: {
    accordion: true,
    defaultActiveKey: "1",
    children: (
      <>
        <Collapse.Panel header="This is panel header 1" key="1">
          <p className="m-0">{text}</p>
        </Collapse.Panel>
        <Collapse.Panel header="This is panel header 2" key="2">
          <p className="m-0">{text}</p>
        </Collapse.Panel>
        <Collapse.Panel header="This is panel header 3" key="3">
          <p className="m-0">{text}</p>
        </Collapse.Panel>
      </>
    ),
  },
}

export const Nested: Story = {
  render: () => (
    <Collapse defaultActiveKey={["1"]}>
      <Collapse.Panel header="This is panel header 1" key="1">
        <Collapse defaultActiveKey={["1"]}>
          <Collapse.Panel header="This is panel nest panel" key="1">
            <p className="m-0">{text}</p>
          </Collapse.Panel>
        </Collapse>
      </Collapse.Panel>
      <Collapse.Panel header="This is panel header 2" key="2">
        <p className="m-0">{text}</p>
      </Collapse.Panel>
    </Collapse>
  ),
}

export const Borderless: Story = {
  args: {
    bordered: false,
    defaultActiveKey: ["1"],
    children: (
      <>
        <Collapse.Panel header="This is panel header 1" key="1">
          <p className="m-0">{text}</p>
        </Collapse.Panel>
        <Collapse.Panel header="This is panel header 2" key="2">
          <p className="m-0">{text}</p>
        </Collapse.Panel>
      </>
    ),
  },
}

export const CustomPanel: Story = {
  render: () => (
    <Collapse
      bordered={false}
      defaultActiveKey={["1"]}
      expandIcon={({ isActive }) => (
        <Icon
          name="caret-right"
          className={cnRotate(isActive)}
        />
      )}
    >
      <Collapse.Panel
        header="This is panel header 1"
        key="1"
        style={{ background: "#f7f7f7", borderRadius: 2, marginBottom: 24 }}
      >
        <p className="m-0">{text}</p>
      </Collapse.Panel>
      <Collapse.Panel
        header="This is panel header 2"
        key="2"
        style={{ background: "#f7f7f7", borderRadius: 2, marginBottom: 24 }}
      >
        <p className="m-0">{text}</p>
      </Collapse.Panel>
    </Collapse>
  ),
}

function cnRotate(isActive: boolean) {
  return [
    "size-3 transition-transform duration-200",
    isActive ? "rotate-90" : "",
  ]
    .filter(Boolean)
    .join(" ")
}

export const HideArrow: Story = {
  render: () => (
    <Collapse defaultActiveKey={["1"]}>
      <Collapse.Panel
        header="This is panel header with no arrow icon"
        key="1"
        showArrow={false}
      >
        <p className="m-0">{text}</p>
      </Collapse.Panel>
    </Collapse>
  ),
}

export const ExpandIconPosition: Story = {
  render: () => {
    const [pos, setPos] = React.useState<"left" | "right">("left")
    return (
      <div className="flex flex-col gap-4">
        <div className="flex gap-2 text-sm">
          <button type="button" onClick={() => setPos("left")}>
            left
          </button>
          <button type="button" onClick={() => setPos("right")}>
            right
          </button>
        </div>
        <Collapse
          defaultActiveKey={["1"]}
          expandIconPosition={pos}
        >
          <Collapse.Panel header="This is panel header 1" key="1">
            <p className="m-0">{text}</p>
          </Collapse.Panel>
          <Collapse.Panel header="This is panel header 2" key="2">
            <p className="m-0">{text}</p>
          </Collapse.Panel>
        </Collapse>
      </div>
    )
  },
}

export const Extra: Story = {
  render: () => (
    <Collapse defaultActiveKey={["1"]}>
      <Collapse.Panel
        header="This is panel header 1"
        key="1"
        extra={<Icon name="setting" className="size-3.5" />}
      >
        <p className="m-0">{text}</p>
      </Collapse.Panel>
      <Collapse.Panel
        header="This is panel header 2"
        key="2"
        extra={<Icon name="setting" className="size-3.5" />}
      >
        <p className="m-0">{text}</p>
      </Collapse.Panel>
    </Collapse>
  ),
}

export const ItemsApi: Story = {
  render: () => (
    <Collapse
      defaultActiveKey={["1"]}
      items={[
        {
          key: "1",
          label: "This is panel header 1",
          children: <p className="m-0">{text}</p>,
        },
        {
          key: "2",
          label: "This is panel header 2",
          children: <p className="m-0">{text}</p>,
          disabled: true,
        },
      ]}
    />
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
    <OverviewCard title={kitOverviewDemos["collapse"].title}>
      {kitOverviewDemos["collapse"].render()}
    </OverviewCard>
  ),
} as Story
