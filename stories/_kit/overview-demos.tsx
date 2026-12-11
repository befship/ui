/**
 * Mini demos mirroring figma/component-overview.json cards.
 * Keys match stories/<name>.stories.tsx basenames.
 */
import * as React from "react"

import { Alert } from "@/components/ui/alert"
import { Anchor } from "@/components/ui/anchor"
import { AutoComplete } from "@/components/ui/autocomplete"
import { Avatar } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Card } from "@/components/ui/card"
import { Carousel } from "@/components/ui/carousel"
import { Cascader } from "@/components/ui/cascader"
import { Checkbox } from "@/components/ui/checkbox"
import { Collapse } from "@/components/ui/collapse"
import { Comment } from "@/components/ui/comment"
import { DatePicker } from "@/components/ui/datepicker"
import { Descriptions } from "@/components/ui/descriptions"
import { Divider } from "@/components/ui/divider"
import { Drawer } from "@/components/ui/drawer"
import { Dropdown } from "@/components/ui/dropdown"
import { Empty } from "@/components/ui/empty"
import { Form } from "@/components/ui/form"
import { Col, Row } from "@/components/ui/grid"
import { Icon } from "@/components/ui/icon"
import { Image } from "@/components/ui/image"
import { Input } from "@/components/ui/input"
import { InputNumber } from "@/components/ui/input-number"
import { Layout } from "@/components/ui/layout"
import { List } from "@/components/ui/list"
import { Menu } from "@/components/ui/menu"
import { message } from "@/components/ui/message"
import { Modal } from "@/components/ui/modal"
import { notification } from "@/components/ui/notification"
import { PageHeader } from "@/components/ui/page-header"
import { Pagination } from "@/components/ui/pagination"
import { Popconfirm } from "@/components/ui/popconfirm"
import { Popover } from "@/components/ui/popover"
import { Progress } from "@/components/ui/progress"
import { Radio } from "@/components/ui/radio"
import { Rate } from "@/components/ui/rate"
import { Result } from "@/components/ui/result"
import { Segmented } from "@/components/ui/segmented"
import { Select } from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import { Slider } from "@/components/ui/slider"
import { Space } from "@/components/ui/space"
import { Statistic } from "@/components/ui/statistic"
import { Switch } from "@/components/ui/switch"
import { Tabs } from "@/components/ui/tabs"
import { Tag } from "@/components/ui/tag"
import { Timeline } from "@/components/ui/timeline"
import { TimePicker } from "@/components/ui/timepicker"
import { Tooltip } from "@/components/ui/tooltip"
import { Transfer } from "@/components/ui/transfer"
import { Table } from "@/components/ui/table"
import { Tree } from "@/components/ui/tree"
import { TreeSelect } from "@/components/ui/tree-select"
import { Typography } from "@/components/ui/typography"
import { Upload } from "@/components/ui/upload"

function DemoButton() {
  return (
    <Space>
      <Button variant="primary">Primary</Button>
      <Button>Default</Button>
    </Space>
  )
}

function DemoIcon() {
  return (
    <Space size="middle">
      <Icon name="home" className="text-primary" />
      <Icon name="setting" />
      <Icon name="heart" theme="filled" className="text-destructive" />
    </Space>
  )
}

function DemoTypography() {
  return (
    <div className="text-center">
      <Typography.Title level={4} className="!mb-0">
        Aa
      </Typography.Title>
      <Typography.Text hierarchy="secondary">Typography</Typography.Text>
    </div>
  )
}

function DemoDivider() {
  return (
    <div className="w-full px-2">
      <Divider>Divider</Divider>
    </div>
  )
}

function DemoGrid() {
  return (
    <Row gutter={4} className="w-full">
      <Col span={8}>
        <div className="bg-primary/20 py-2 text-center text-xs">col</div>
      </Col>
      <Col span={8}>
        <div className="bg-primary/35 py-2 text-center text-xs">col</div>
      </Col>
      <Col span={8}>
        <div className="bg-primary/20 py-2 text-center text-xs">col</div>
      </Col>
    </Row>
  )
}

function DemoLayout() {
  return (
    <Layout className="h-24 w-full text-[10px] text-white">
      <Layout.Header className="!h-6 !leading-6 !px-2 text-center">
        Header
      </Layout.Header>
      <Layout>
        <Layout.Sider width={36} className="!text-center !leading-[48px]">
          S
        </Layout.Sider>
        <Layout.Content className="bg-white text-center !leading-[48px] text-foreground">
          Content
        </Layout.Content>
      </Layout>
    </Layout>
  )
}

function DemoSpace() {
  return (
    <Space>
      <Button size="sm">Space</Button>
      <Button size="sm" variant="primary">
        Item
      </Button>
    </Space>
  )
}

function DemoDropdown() {
  return (
    <Dropdown
      menu={{
        items: [
          { key: "1", label: "1st menu item" },
          { key: "2", label: "2nd menu item" },
        ],
      }}
    >
      <Button>
        Hover me <Icon name="down" className="size-3" />
      </Button>
    </Dropdown>
  )
}

function DemoPagination() {
  return <Pagination simple defaultCurrent={2} total={50} />
}

function DemoMenu() {
  return (
    <Menu
      mode="inline"
      className="w-40 border-0 bg-transparent"
      defaultSelectedKeys={["1"]}
      items={[
        { key: "1", label: "Menu item" },
        { key: "2", label: "Navigation" },
      ]}
    />
  )
}

function DemoBreadcrumb() {
  return (
    <Breadcrumb
      items={[
        { title: "Home" },
        { title: "List" },
        { title: "App" },
      ]}
    />
  )
}

function DemoPageHeader() {
  return (
    <PageHeader
      className="!p-0"
      onBack={() => undefined}
      title="Title"
      subTitle="Subtitle"
    />
  )
}

function DemoAutoComplete() {
  return (
    <AutoComplete
      className="w-36"
      options={[{ value: "Burns Bay" }, { value: "Downing Street" }]}
      placeholder="input here"
    />
  )
}

function DemoCheckbox() {
  return (
    <Space direction="vertical">
      <Checkbox defaultChecked>Checkbox</Checkbox>
      <Checkbox>Option</Checkbox>
    </Space>
  )
}

function DemoCascader() {
  return (
    <Cascader
      className="w-40"
      placeholder="Please select"
      options={[
        {
          value: "zhejiang",
          label: "Zhejiang",
          children: [{ value: "hangzhou", label: "Hangzhou" }],
        },
      ]}
    />
  )
}

function DemoDatePicker() {
  return <DatePicker className="w-36" placeholder="Select date" />
}

function DemoForm() {
  return (
    <Form layout="vertical" className="w-40" size="sm">
      <Form.Item label="Field" name="f" className="!mb-2">
        <Input size="sm" />
      </Form.Item>
      <Button variant="primary" size="sm" type="submit">
        Submit
      </Button>
    </Form>
  )
}

function DemoInputNumber() {
  return <InputNumber defaultValue={3} className="w-28" />
}

function DemoInput() {
  return <Input className="w-36" placeholder="Basic usage" />
}

function DemoRate() {
  return <Rate defaultValue={3.5} allowHalf />
}

function DemoRadio() {
  return (
    <Radio.Group defaultValue="a" options={["A", "B", "C"].map((v) => ({ label: v, value: v.toLowerCase() }))} />
  )
}

function DemoSwitch() {
  return <Switch defaultChecked />
}

function DemoSlider() {
  return <Slider defaultValue={30} className="w-36" />
}

function DemoSelect() {
  return (
    <Select
      className="w-36"
      defaultValue="lucy"
      options={[
        { value: "jack", label: "Jack" },
        { value: "lucy", label: "Lucy" },
      ]}
    />
  )
}

function DemoTreeSelect() {
  return (
    <TreeSelect
      className="w-36"
      placeholder="Please select"
      treeData={[
        {
          title: "Node1",
          value: "0-0",
          children: [{ title: "Child", value: "0-0-1" }],
        },
      ]}
    />
  )
}

function DemoTree() {
  return (
    <Tree
      className="w-40"
      defaultExpandedKeys={["0-0"]}
      defaultSelectedKeys={["0-0-0"]}
      treeData={[
        {
          title: "parent 1",
          key: "0-0",
          children: [
            { title: "leaf", key: "0-0-0" },
            { title: "leaf", key: "0-0-1" },
          ],
        },
      ]}
    />
  )
}

function DemoTransfer() {
  const data = Array.from({ length: 4 }).map((_, i) => ({
    key: String(i),
    title: `content${i + 1}`,
  }))
  return (
    <div className="scale-[0.55] origin-center">
      <Transfer dataSource={data} targetKeys={["1"]} render={(i) => i.title} />
    </div>
  )
}

function DemoTimePicker() {
  return <TimePicker className="w-28" placeholder="Select time" />
}

function DemoUpload() {
  return (
    <Upload beforeUpload={() => false} maxCount={1}>
      <Button size="sm">
        <Icon name="upload" className="size-3.5" />
        Upload
      </Button>
    </Upload>
  )
}

function DemoAvatar() {
  return (
    <Avatar.Group>
      <Avatar style={{ background: "#f56a00" }}>U</Avatar>
      <Avatar style={{ background: "#1890ff" }}>A</Avatar>
      <Avatar icon={<Icon name="user" />} />
    </Avatar.Group>
  )
}

function DemoBadge() {
  return (
    <Badge count={5}>
      <Avatar shape="square" size="large" />
    </Badge>
  )
}

function DemoComment() {
  return (
    <div className="scale-90 origin-center">
      <Comment
        author="Han Solo"
        avatar={<Avatar>H</Avatar>}
        content="Reply to"
        datetime="just now"
      />
    </div>
  )
}

function DemoCollapse() {
  return (
    <Collapse
      className="w-44"
      size="small"
      items={[{ key: "1", label: "Panel", children: "Content" }]}
      defaultActiveKey={["1"]}
    />
  )
}

function DemoCarousel() {
  return (
    <Carousel className="h-20 w-40">
      {[1, 2, 3].map((n) => (
        <div
          key={n}
          className="flex h-20 items-center justify-center bg-primary text-white"
        >
          {n}
        </div>
      ))}
    </Carousel>
  )
}

function DemoCard() {
  return (
    <Card size="small" title="Card" className="w-40" extra={<a>More</a>}>
      Content
    </Card>
  )
}

function DemoCalendar() {
  return (
    <div className="scale-[0.42] origin-center">
      <Calendar fullscreen={false} />
    </div>
  )
}

function DemoDescriptions() {
  return (
    <Descriptions size="small" column={1} className="w-40">
      <Descriptions.Item label="User">Zhou</Descriptions.Item>
      <Descriptions.Item label="Tel">1810000000</Descriptions.Item>
    </Descriptions>
  )
}

function DemoEmpty() {
  return <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} className="!m-0 scale-90" />
}

function DemoImage() {
  return (
    <Image
      width={64}
      height={64}
      src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png"
    />
  )
}

function DemoList() {
  return (
    <List
      size="small"
      className="w-40 bg-white"
      dataSource={["Item 1", "Item 2"]}
      renderItem={(item) => <List.Item>{item}</List.Item>}
    />
  )
}

function DemoTable() {
  return (
    <Table
      size="small"
      pagination={false}
      className="w-48 bg-white"
      dataSource={[
        { key: "1", name: "A", age: 1 },
        { key: "2", name: "B", age: 2 },
      ]}
      columns={[
        { title: "Name", dataIndex: "name", key: "name" },
        { title: "Age", dataIndex: "age", key: "age" },
      ]}
    />
  )
}

function DemoPopover() {
  return (
    <Popover content="Content" title="Title">
      <Button size="sm">Hover me</Button>
    </Popover>
  )
}

function DemoStatistic() {
  return <Statistic title="Active" value={112893} className="scale-90" />
}

function DemoTooltip() {
  return (
    <Tooltip title="prompt text">
      <span className="text-primary">Tooltip</span>
    </Tooltip>
  )
}

function DemoTimeline() {
  return (
    <Timeline
      className="!p-0 scale-90"
      items={[
        { children: "Create" },
        { children: "Order" },
        { children: "Finish" },
      ]}
    />
  )
}

function DemoTag() {
  return (
    <Space size={4} wrap>
      <Tag>Tag 1</Tag>
      <Tag color="blue">Tag 2</Tag>
      <Tag closable>Link</Tag>
    </Space>
  )
}

function DemoTabs() {
  return (
    <Tabs
      className="w-44"
      size="small"
      items={[
        { key: "1", label: "Tab 1", children: "Content 1" },
        { key: "2", label: "Tab 2", children: "Content 2" },
      ]}
    />
  )
}

function DemoAlert() {
  return <Alert className="w-44" message="Success Tips" type="success" showIcon />
}

function DemoDrawer() {
  const [open, setOpen] = React.useState(false)
  return (
    <>
      <Button size="sm" onClick={() => setOpen(true)}>
        Open
      </Button>
      <Drawer
        title="Drawer"
        open={open}
        onClose={() => setOpen(false)}
        width={200}
      >
        Drawer content
      </Drawer>
    </>
  )
}

function DemoModal() {
  const [open, setOpen] = React.useState(false)
  return (
    <>
      <Button size="sm" onClick={() => setOpen(true)}>
        Open Modal
      </Button>
      <Modal
        title="Modal"
        open={open}
        onOk={() => setOpen(false)}
        onCancel={() => setOpen(false)}
      >
        Modal content
      </Modal>
    </>
  )
}

function DemoMessage() {
  return (
    <Button
      size="sm"
      onClick={() => {
        message.success("This is a success message")
      }}
    >
      Message
    </Button>
  )
}

function DemoNotification() {
  return (
    <Button
      size="sm"
      onClick={() => {
        notification.open({
          message: "Notification Title",
          description: "This is the content of the notification.",
        })
      }}
    >
      Notify
    </Button>
  )
}

function DemoProgress() {
  return <Progress percent={50} className="w-36" />
}

function DemoPopconfirm() {
  return (
    <Popconfirm title="Are you sure？">
      <Button size="sm" danger>
        Delete
      </Button>
    </Popconfirm>
  )
}

function DemoResult() {
  return (
    <div className="scale-[0.45] origin-center">
      <Result status="success" title="Success" />
    </div>
  )
}

function DemoSkeleton() {
  return <Skeleton active paragraph={{ rows: 2 }} className="w-40" />
}

function DemoAnchor() {
  return (
    <Anchor
      affix={false}
      className="w-36"
      items={[
        { key: "1", href: "#components-anchor-demo-basic", title: "Basic demo" },
        { key: "2", href: "#api", title: "API" },
      ]}
    />
  )
}

function DemoSegmented() {
  return (
    <Segmented
      options={["Daily", "Weekly", "Monthly"]}
      defaultValue="Daily"
    />
  )
}

export const kitOverviewDemos: Record<
  string,
  { title: string; category: string; render: () => React.ReactNode }
> = {
  button: { title: "Button", category: "General", render: () => <DemoButton /> },
  icon: { title: "Icon", category: "General", render: () => <DemoIcon /> },
  typography: {
    title: "Typography",
    category: "General",
    render: () => <DemoTypography />,
  },
  divider: { title: "Divider", category: "Layout", render: () => <DemoDivider /> },
  grid: { title: "Grid", category: "Layout", render: () => <DemoGrid /> },
  layout: { title: "Layout", category: "Layout", render: () => <DemoLayout /> },
  space: { title: "Space", category: "Layout", render: () => <DemoSpace /> },
  dropdown: {
    title: "Dropdown",
    category: "Navigation",
    render: () => <DemoDropdown />,
  },
  pagination: {
    title: "Pagination",
    category: "Navigation",
    render: () => <DemoPagination />,
  },
  menu: { title: "Menu", category: "Navigation", render: () => <DemoMenu /> },
  breadcrumb: {
    title: "Breadcrumb",
    category: "Navigation",
    render: () => <DemoBreadcrumb />,
  },
  "page-header": {
    title: "PageHeader",
    category: "Navigation",
    render: () => <DemoPageHeader />,
  },
  autocomplete: {
    title: "AutoComplete",
    category: "Data Entry",
    render: () => <DemoAutoComplete />,
  },
  checkbox: {
    title: "Checkbox",
    category: "Data Entry",
    render: () => <DemoCheckbox />,
  },
  cascader: {
    title: "Cascader",
    category: "Data Entry",
    render: () => <DemoCascader />,
  },
  datepicker: {
    title: "DatePicker",
    category: "Data Entry",
    render: () => <DemoDatePicker />,
  },
  form: { title: "Form", category: "Data Entry", render: () => <DemoForm /> },
  "input-number": {
    title: "InputNumber",
    category: "Data Entry",
    render: () => <DemoInputNumber />,
  },
  input: { title: "Input", category: "Data Entry", render: () => <DemoInput /> },
  rate: { title: "Rate", category: "Data Entry", render: () => <DemoRate /> },
  radio: { title: "Radio", category: "Data Entry", render: () => <DemoRadio /> },
  switch: { title: "Switch", category: "Data Entry", render: () => <DemoSwitch /> },
  slider: { title: "Slider", category: "Data Entry", render: () => <DemoSlider /> },
  select: { title: "Select", category: "Data Entry", render: () => <DemoSelect /> },
  "tree-select": {
    title: "TreeSelect",
    category: "Data Entry",
    render: () => <DemoTreeSelect />,
  },
  tree: {
    title: "Tree",
    category: "Data Display",
    render: () => <DemoTree />,
  },
  transfer: {
    title: "Transfer",
    category: "Data Entry",
    render: () => <DemoTransfer />,
  },
  timepicker: {
    title: "TimePicker",
    category: "Data Entry",
    render: () => <DemoTimePicker />,
  },
  upload: { title: "Upload", category: "Data Entry", render: () => <DemoUpload /> },
  avatar: {
    title: "Avatar",
    category: "Data Display",
    render: () => <DemoAvatar />,
  },
  badge: { title: "Badge", category: "Data Display", render: () => <DemoBadge /> },
  comment: {
    title: "Comment",
    category: "Data Display",
    render: () => <DemoComment />,
  },
  collapse: {
    title: "Collapse",
    category: "Data Display",
    render: () => <DemoCollapse />,
  },
  carousel: {
    title: "Carousel",
    category: "Data Display",
    render: () => <DemoCarousel />,
  },
  card: { title: "Card", category: "Data Display", render: () => <DemoCard /> },
  calendar: {
    title: "Calendar",
    category: "Data Display",
    render: () => <DemoCalendar />,
  },
  descriptions: {
    title: "Descriptions",
    category: "Data Display",
    render: () => <DemoDescriptions />,
  },
  empty: { title: "Empty", category: "Data Display", render: () => <DemoEmpty /> },
  image: { title: "Image", category: "Data Display", render: () => <DemoImage /> },
  list: { title: "List", category: "Data Display", render: () => <DemoList /> },
  table: { title: "Table", category: "Data Display", render: () => <DemoTable /> },
  popover: {
    title: "Popover",
    category: "Data Display",
    render: () => <DemoPopover />,
  },
  statistic: {
    title: "Statistic",
    category: "Data Display",
    render: () => <DemoStatistic />,
  },
  tooltip: {
    title: "Tooltip",
    category: "Data Display",
    render: () => <DemoTooltip />,
  },
  timeline: {
    title: "Timeline",
    category: "Data Display",
    render: () => <DemoTimeline />,
  },
  tag: { title: "Tag", category: "Data Display", render: () => <DemoTag /> },
  tabs: { title: "Tabs", category: "Data Display", render: () => <DemoTabs /> },
  alert: { title: "Alert", category: "Feedback", render: () => <DemoAlert /> },
  drawer: { title: "Drawer", category: "Feedback", render: () => <DemoDrawer /> },
  modal: { title: "Modal", category: "Feedback", render: () => <DemoModal /> },
  message: {
    title: "Message",
    category: "Feedback",
    render: () => <DemoMessage />,
  },
  notification: {
    title: "Notification",
    category: "Feedback",
    render: () => <DemoNotification />,
  },
  progress: {
    title: "Progress",
    category: "Feedback",
    render: () => <DemoProgress />,
  },
  popconfirm: {
    title: "Popconfirm",
    category: "Feedback",
    render: () => <DemoPopconfirm />,
  },
  result: { title: "Result", category: "Feedback", render: () => <DemoResult /> },
  skeleton: {
    title: "Skeleton",
    category: "Feedback",
    render: () => <DemoSkeleton />,
  },
  anchor: { title: "Anchor", category: "Other", render: () => <DemoAnchor /> },
  segmented: {
    title: "Segmented",
    category: "Other",
    render: () => <DemoSegmented />,
  },
}

export const overviewCategories = [
  "General",
  "Layout",
  "Navigation",
  "Data Entry",
  "Data Display",
  "Feedback",
  "Other",
] as const
