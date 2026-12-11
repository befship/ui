import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Tree, type TreeDataNode } from "@/components/ui/tree"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"

const treeData: TreeDataNode[] = [
  {
    title: "parent 1",
    key: "0-0",
    children: [
      {
        title: "parent 1-0",
        key: "0-0-0",
        disabled: true,
        children: [
          { title: "leaf", key: "0-0-0-0", disableCheckbox: true },
          { title: "leaf", key: "0-0-0-1" },
        ],
      },
      {
        title: "parent 1-1",
        key: "0-0-1",
        children: [
          { title: <span style={{ color: "#1890ff" }}>sss</span>, key: "0-0-1-0" },
        ],
      },
    ],
  },
]

const meta = {
  title: "Components/Tree",
  component: Tree,
  tags: ["autodocs"],
} satisfies Meta<typeof Tree>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {
    treeData,
    defaultExpandedKeys: ["0-0-0", "0-0-1"],
    defaultSelectedKeys: ["0-0-1"],
  },
}

export const Checkable: Story = {
  args: {
    treeData,
    checkable: true,
    defaultExpandedKeys: ["0-0-0", "0-0-1"],
    defaultCheckedKeys: ["0-0-0", "0-0-1"],
  },
}

export const ShowLine: Story = {
  args: {
    treeData,
    showLine: true,
    defaultExpandedKeys: ["0-0", "0-0-0", "0-0-1"],
  },
}

export const ShowIcon: Story = {
  args: {
    treeData,
    showIcon: true,
    defaultExpandedKeys: ["0-0", "0-0-0", "0-0-1"],
  },
}

export const Directory: Story = {
  render: () => (
    <Tree.DirectoryTree
      multiple
      defaultExpandAll
      treeData={treeData}
    />
  ),
}

export const Controlled: Story = {
  render: function ControlledTree() {
    const [checkedKeys, setCheckedKeys] = React.useState<React.Key[]>([
      "0-0-0-0",
    ])
    return (
      <Tree
        checkable
        checkedKeys={checkedKeys}
        onCheck={(keys) => {
          setCheckedKeys(Array.isArray(keys) ? keys : keys.checked)
        }}
        defaultExpandedKeys={["0-0", "0-0-0"]}
        treeData={treeData}
      />
    )
  },
}

export const Searchable: Story = {
  render: function SearchableTree() {
    const [search, setSearch] = React.useState("")
    return (
      <div className="flex w-[320px] flex-col gap-2">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search"
          className="h-8 rounded-[2px] border border-border px-2 text-sm outline-none focus:border-primary"
        />
        <Tree
          defaultExpandAll
          treeData={treeData}
          filterTreeNode={
            search
              ? (node) => {
                  const title =
                    typeof node.title === "string"
                      ? node.title
                      : String(node.key)
                  return title.toLowerCase().includes(search.toLowerCase())
                }
              : undefined
          }
        />
      </div>
    )
  },
}

export const AsyncLoad: Story = {
  render: function AsyncTree() {
    const [data, setData] = React.useState<TreeDataNode[]>([
      { title: "Expand to load", key: "0" },
      { title: "Expand to load", key: "1" },
      { title: "Tree Node", key: "2", isLeaf: true },
    ])

    const updateTree = (
      list: TreeDataNode[],
      key: React.Key,
      children: TreeDataNode[]
    ): TreeDataNode[] =>
      list.map((node) => {
        if (node.key === key) return { ...node, children }
        if (node.children) {
          return {
            ...node,
            children: updateTree(node.children, key, children),
          }
        }
        return node
      })

    return (
      <Tree
        treeData={data}
        loadData={(node) =>
          new Promise((resolve) => {
            setTimeout(() => {
              setData((origin) =>
                updateTree(origin, node.key, [
                  { title: "Child Node", key: `${node.key}-0` },
                  { title: "Child Node", key: `${node.key}-1` },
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

export const Overview: Story = {
  render: () => {
    const demo = kitOverviewDemos.tree
    return (
      <OverviewCard title={demo.title} category={demo.category}>
        {demo.render()}
      </OverviewCard>
    )
  },
}
