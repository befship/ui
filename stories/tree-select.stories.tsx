import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import {
  TreeSelect,
  type TreeSelectNode,
} from "@/components/ui/tree-select"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"

const treeData: TreeSelectNode[] = [
  {
    title: "parent 1",
    value: "parent 1",
    children: [
      {
        title: "parent 1-0",
        value: "parent 1-0",
        children: [
          { title: "leaf1", value: "leaf1" },
          { title: "leaf2", value: "leaf2" },
        ],
      },
      {
        title: "parent 1-1",
        value: "parent 1-1",
        children: [{ title: "leaf3", value: "leaf3" }],
      },
    ],
  },
]

const meta = {
  title: "Components/TreeSelect",
  component: TreeSelect,
  tags: ["autodocs"],
} satisfies Meta<typeof TreeSelect>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {
    treeData,
    placeholder: "Please select",
    className: "w-[280px]",
    treeDefaultExpandAll: true,
  },
}

export const Multiple: Story = {
  args: {
    treeData,
    multiple: true,
    placeholder: "Please select",
    className: "w-[320px]",
    treeDefaultExpandAll: true,
    allowClear: true,
  },
}

export const Checkable: Story = {
  args: {
    treeData,
    treeCheckable: true,
    placeholder: "Please select",
    className: "w-[320px]",
    treeDefaultExpandAll: true,
  },
}

export const ShowSearch: Story = {
  args: {
    treeData,
    showSearch: true,
    placeholder: "Please select",
    className: "w-[280px]",
    treeDefaultExpandAll: true,
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <TreeSelect treeData={treeData} size="lg" className="w-[280px]" />
      <TreeSelect treeData={treeData} size="default" className="w-[280px]" />
      <TreeSelect treeData={treeData} size="sm" className="w-[280px]" />
    </div>
  ),
}

export const AsynchronousLoading: Story = {
  render: () => {
    const [data, setData] = React.useState<TreeSelectNode[]>([
      { title: "Expand to load", value: "0", isLeaf: false },
      { title: "Expand to load", value: "1", isLeaf: false },
    ])

    const updateTree = (
      list: TreeSelectNode[],
      key: string,
      children: TreeSelectNode[]
    ): TreeSelectNode[] =>
      list.map((node) => {
        if (String(node.value) === key) {
          return { ...node, children }
        }
        if (node.children) {
          return {
            ...node,
            children: updateTree(node.children, key, children),
          }
        }
        return node
      })

    return (
      <TreeSelect
        className="w-[280px]"
        treeData={data}
        placeholder="Please select"
        loadData={(node) =>
          new Promise((resolve) => {
            setTimeout(() => {
              setData((prev) =>
                updateTree(prev, String(node.value), [
                  {
                    title: `Child Node ${node.value}-0`,
                    value: `${node.value}-0`,
                    isLeaf: true,
                  },
                  {
                    title: `Child Node ${node.value}-1`,
                    value: `${node.value}-1`,
                    isLeaf: true,
                  },
                ])
              )
              resolve()
            }, 500)
          })
        }
      />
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
    <OverviewCard title={kitOverviewDemos["tree-select"].title}>
      {kitOverviewDemos["tree-select"].render()}
    </OverviewCard>
  ),
} as Story
