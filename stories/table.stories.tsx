import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Table, type ColumnsType } from "@/components/ui/table"
import { Tag } from "@/components/ui/tag"
import { Space } from "@/components/ui/space"
import { Button } from "@/components/ui/button"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"

type DataType = {
  key: string
  name: string
  age: number
  address: string
  tags: string[]
}

const data: DataType[] = [
  {
    key: "1",
    name: "Tom Hughes",
    age: 32,
    address: "New York No. 1 Lake Park",
    tags: ["nice", "developer"],
  },
  {
    key: "2",
    name: "Xavier Young",
    age: 42,
    address: "London No. 1 Lake Park",
    tags: ["loser"],
  },
  {
    key: "3",
    name: "Xena Ward",
    age: 32,
    address: "Sydney No. 1 Lake Park",
    tags: ["cool", "teacher"],
  },
]

const columns: ColumnsType<DataType> = [
  { title: "Name", dataIndex: "name", key: "name" },
  { title: "Age", dataIndex: "age", key: "age" },
  { title: "Address", dataIndex: "address", key: "address" },
  {
    title: "Tags",
    key: "tags",
    dataIndex: "tags",
    render: (tags) => (
      <Space size={4} wrap>
        {(tags as string[]).map((tag) => (
          <Tag key={tag} color={tag === "loser" ? "volcano" : "geekblue"}>
            {tag}
          </Tag>
        ))}
      </Space>
    ),
  },
  {
    title: "Action",
    key: "action",
    render: (_, record) => (
      <Space size="middle">
        <Button variant="link" className="h-auto p-0">
          Invite {record.name}
        </Button>
        <Button variant="link" className="h-auto p-0">
          Delete
        </Button>
      </Space>
    ),
  },
]

const meta = {
  title: "Components/Table",
  component: Table,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "From `figma/table.json` (Table/Column-Based + Table-Cell). API: Ant Design Table.",
      },
    },
  },
} satisfies Meta<typeof Table>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {
    dataSource: data,
    columns,
  },
}

export const MiddleSize: Story = {
  args: {
    dataSource: data,
    columns,
    size: "middle",
  },
}

export const Small: Story = {
  args: {
    dataSource: data,
    columns,
    size: "small",
  },
}

export const Large: Story = {
  args: {
    dataSource: data,
    columns,
    size: "large",
  },
}

export const Bordered: Story = {
  args: {
    dataSource: data,
    columns,
    bordered: true,
  },
}

export const Loading: Story = {
  args: {
    dataSource: data,
    columns,
    loading: true,
  },
}

export const WithTitle: Story = {
  args: {
    dataSource: data,
    columns,
    title: () => "Table title",
    footer: () => "Footer",
  },
}

export const SortAndFilter: Story = {
  args: {
    dataSource: data,
    columns: [
      {
        title: "Name",
        dataIndex: "name",
        key: "name",
        sorter: (a, b) => a.name.localeCompare(b.name),
        filters: [
          { text: "Joe", value: "Joe" },
          { text: "Jim", value: "Jim" },
        ],
        onFilter: (value, record) =>
          record.name.startsWith(String(value)),
      },
      {
        title: "Age",
        dataIndex: "age",
        key: "age",
        sorter: (a, b) => a.age - b.age,
        defaultSortOrder: "descend",
      },
      { title: "Address", dataIndex: "address", key: "address" },
    ] satisfies ColumnsType<DataType>,
  },
}

export const Selection: Story = {
  render: function SelectionTable() {
    const [selectedRowKeys, setSelectedRowKeys] = React.useState<React.Key[]>([
      "1",
    ])
    return (
      <Table
        rowSelection={{
          selectedRowKeys,
          onChange: (keys) => setSelectedRowKeys(keys),
        }}
        dataSource={data}
        columns={columns}
      />
    )
  },
}

export const Expandable: Story = {
  args: {
    dataSource: data,
    columns,
    expandable: {
      expandedRowRender: (record) => (
        <p className="m-0">Address: {(record as DataType).address}</p>
      ),
      rowExpandable: (record) => (record as DataType).name !== "Not Expandable",
    },
  },
}

export const Pagination: Story = {
  args: {
    dataSource: Array.from({ length: 46 }, (_, i) => ({
      key: String(i),
      name: `Edward King ${i}`,
      age: 32 + (i % 10),
      address: `London, Park Lane no. ${i}`,
      tags: ["nice"],
    })),
    columns,
    pagination: { pageSize: 10, showSizeChanger: true, showTotal: true },
  },
}

export const Empty: Story = {
  args: {
    dataSource: [],
    columns,
  },
}

export const KitOverview: Story = {
  render: () => (
    <OverviewCard title={kitOverviewDemos.table.title}>
      {kitOverviewDemos.table.render()}
    </OverviewCard>
  ),
}
