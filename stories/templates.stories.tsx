/**
 * Page templates from figma/templates.json (Ant Design Pro kit pages).
 */
import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Alert } from "@/components/ui/alert"
import { Avatar } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Form } from "@/components/ui/form"
import { Icon } from "@/components/ui/icon"
import { Input } from "@/components/ui/input"
import { InputNumber } from "@/components/ui/input-number"
import { Layout } from "@/components/ui/layout"
import { List } from "@/components/ui/list"
import { Menu } from "@/components/ui/menu"
import { PageHeader } from "@/components/ui/page-header"
import { Progress } from "@/components/ui/progress"
import { Radio } from "@/components/ui/radio"
import { Select } from "@/components/ui/select"
import { Space } from "@/components/ui/space"
import { Statistic } from "@/components/ui/statistic"
import { Tag } from "@/components/ui/tag"
import { Typography } from "@/components/ui/typography"

const meta = {
  title: "Figma/Templates",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Template & Pages demos from `figma/templates.json` — rebuilt with library components for Storybook review.",
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj

const siderItems = [
  { key: "dashboard", icon: <Icon name="dashboard" size="sm" />, label: "Dashboard" },
  { key: "form", icon: <Icon name="form" size="sm" />, label: "Form", children: [
    { key: "basic-form", label: "Basic Form" },
    { key: "step-form", label: "Step Form" },
    { key: "advanced-form", label: "Advanced Form" },
  ]},
  { key: "list", icon: <Icon name="table" size="sm" />, label: "List", children: [
    { key: "search-table", label: "Search Table" },
    { key: "search-list", label: "Search List" },
  ]},
  { key: "profile", icon: <Icon name="profile" size="sm" />, label: "Profile" },
  { key: "result", icon: <Icon name="check-circle" size="sm" />, label: "Result" },
  { key: "exception", icon: <Icon name="warning" size="sm" />, label: "Exception" },
  { key: "account", icon: <Icon name="user" size="sm" />, label: "Account" },
]

function ProShell({
  selectedKeys,
  breadcrumb,
  title,
  children,
}: {
  selectedKeys: string[]
  breadcrumb: { title: string }[]
  title: string
  children: React.ReactNode
}) {
  return (
    <Layout className="min-h-[640px] bg-layout-body">
      <Layout.Header className="flex !h-12 items-center justify-between !px-4">
        <div className="flex items-center gap-3 text-white">
          <div className="flex size-8 items-center justify-center rounded bg-primary text-sm font-semibold">
            A
          </div>
          <span className="text-base font-medium">Ant Design Pro</span>
        </div>
        <Space className="text-white/85" size="middle">
          <Icon name="search" />
          <Badge count={11} size="small">
            <Icon name="bell" className="text-white" />
          </Badge>
          <Space size={8}>
            <Avatar size="small" style={{ background: "#1890ff" }}>
              S
            </Avatar>
            <span className="text-sm">Serati Ma</span>
          </Space>
        </Space>
      </Layout.Header>
      <Layout>
        <Layout.Sider width={208} theme="dark" className="min-h-[592px]">
          <Menu
            theme="dark"
            mode="inline"
            selectedKeys={selectedKeys}
            defaultOpenKeys={["form", "list"]}
            items={siderItems}
            className="border-0"
          />
        </Layout.Sider>
        <Layout>
          <div className="bg-white px-6 pt-4">
            <Breadcrumb items={breadcrumb} className="mb-2" />
            <PageHeader ghost={false} className="!px-0 !pt-0" title={title} />
          </div>
          <Layout.Content className="m-6 mt-0">{children}</Layout.Content>
        </Layout>
      </Layout>
    </Layout>
  )
}

export const BasicForm: Story = {
  name: "Basic Form",
  render: () => {
    const [form] = Form.useForm()
    return (
      <ProShell
        selectedKeys={["basic-form"]}
        breadcrumb={[
          { title: "Home" },
          { title: "Form" },
          { title: "Basic Form" },
        ]}
        title="Basic Form"
      >
        <Card>
          <Form
            form={form}
            labelCol={7}
            wrapperCol={10}
            onFinish={console.log}
            initialValues={{ public: "public", weight: "1" }}
          >
            <Form.Item
              label="Title"
              name="title"
              rules={[{ required: true, message: "Please enter a title" }]}
            >
              <Input placeholder="Give the target a name" />
            </Form.Item>
            <Form.Item
              label="Start and end date"
              name="date"
              rules={[{ required: true }]}
            >
              <Input placeholder="Start date ~ End date" />
            </Form.Item>
            <Form.Item
              label="Goal description"
              name="goal"
              rules={[{ required: true }]}
            >
              <Input.TextArea
                rows={4}
                placeholder="Please enter your goals"
              />
            </Form.Item>
            <Form.Item label="Metrics" name="standard" rules={[{ required: true }]}>
              <Input.TextArea rows={3} placeholder="Please enter metrics" />
            </Form.Item>
            <Form.Item label="Client" name="client">
              <Input placeholder="Please describe your customer" />
            </Form.Item>
            <Form.Item label="Invites" name="invites">
              <Input placeholder="@member" />
            </Form.Item>
            <Form.Item label="Weights" name="weight">
              <InputNumber min={0} max={100} className="w-full" addonAfter="%" />
            </Form.Item>
            <Form.Item label="Target public" name="public">
              <Radio.Group
                options={[
                  { label: "Public", value: "public" },
                  { label: "Partially public", value: "partial" },
                  { label: "Private", value: "private" },
                ]}
              />
            </Form.Item>
            <Form.Item className="ml-[29%]">
              <Space>
                <Button variant="primary" type="submit">
                  Submit
                </Button>
                <Button>Save</Button>
              </Space>
            </Form.Item>
          </Form>
        </Card>
      </ProShell>
    )
  },
}

export const StepForm: Story = {
  name: "Step Form",
  render: () => {
    const [step, setStep] = React.useState(0)
    const steps = ["Fill transfer info", "Confirm transfer", "Finished"]
    return (
      <ProShell
        selectedKeys={["step-form"]}
        breadcrumb={[
          { title: "Home" },
          { title: "Form" },
          { title: "Step Form" },
        ]}
        title="Step Form"
      >
        <Card>
          <div className="mx-auto mb-8 flex max-w-xl justify-between">
            {steps.map((label, i) => (
              <div key={label} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className={
                    i <= step
                      ? "flex size-8 items-center justify-center rounded-full bg-primary text-white"
                      : "flex size-8 items-center justify-center rounded-full border border-border text-foreground-secondary"
                  }
                >
                  {i < step ? <Icon name="check" className="size-4" /> : i + 1}
                </div>
                <span className="text-sm">{label}</span>
              </div>
            ))}
          </div>
          {step === 0 && (
            <Form
              labelCol={6}
              wrapperCol={12}
              className="mx-auto max-w-xl"
              initialValues={{
                account: "antd",
                receiver: "test@example.com",
                amount: 500,
              }}
              onFinish={() => setStep(1)}
            >
              <Form.Item label="Payment account" name="account" rules={[{ required: true }]}>
                <Select
                  options={[
                    { value: "antd", label: "antd@example.com" },
                    { value: "test", label: "test@example.com" },
                  ]}
                />
              </Form.Item>
              <Form.Item label="Receiver" name="receiver" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
              <Form.Item label="Transfer amount" name="amount" rules={[{ required: true }]}>
                <InputNumber className="w-full" addonBefore="¥" min={1} />
              </Form.Item>
              <Form.Item className="ml-[25%]">
                <Button variant="primary" type="submit">
                  Next
                </Button>
              </Form.Item>
            </Form>
          )}
          {step === 1 && (
            <div className="mx-auto max-w-md space-y-4 text-center">
              <Alert
                type="info"
                showIcon
                message="Confirm transfer information"
                description="Make sure the account and amount are correct."
              />
              <Space>
                <Button onClick={() => setStep(0)}>Prev</Button>
                <Button variant="primary" onClick={() => setStep(2)}>
                  Submit
                </Button>
              </Space>
            </div>
          )}
          {step === 2 && (
            <div className="mx-auto max-w-md space-y-4 py-8 text-center">
              <Icon name="check-circle" theme="filled" className="size-16 text-success" />
              <Typography.Title level={3}>Transfer successful</Typography.Title>
              <Button variant="primary" onClick={() => setStep(0)}>
                Buy again
              </Button>
            </div>
          )}
        </Card>
      </ProShell>
    )
  },
}

export const AdvancedForm: Story = {
  name: "Advanced Form",
  render: () => (
    <ProShell
      selectedKeys={["advanced-form"]}
      breadcrumb={[
        { title: "Home" },
        { title: "Form" },
        { title: "Advanced Form" },
      ]}
      title="Advanced Form"
    >
      <Space direction="vertical" size="large" className="w-full">
        <Card title="Warehouse management">
          <Form layout="vertical">
            <div className="grid gap-4 md:grid-cols-3">
              <Form.Item label="Warehouse name" name="name" rules={[{ required: true }]}>
                <Input placeholder="Please enter" />
              </Form.Item>
              <Form.Item label="Warehouse domain" name="url" rules={[{ required: true }]}>
                <Input addonBefore="http://" addonAfter=".com" placeholder="Please enter" />
              </Form.Item>
              <Form.Item label="Warehouse manager" name="owner" rules={[{ required: true }]}>
                <Select
                  placeholder="Please select"
                  options={[
                    { value: "xiao", label: "Fu Xiaoxiao" },
                    { value: "hu", label: "Zhou Maomao" },
                  ]}
                />
              </Form.Item>
            </div>
          </Form>
        </Card>
        <Card title="Task management">
          <Form layout="vertical">
            <div className="grid gap-4 md:grid-cols-2">
              <Form.Item label="Task name" name="task" rules={[{ required: true }]}>
                <Input placeholder="Please enter" />
              </Form.Item>
              <Form.Item label="Task description" name="desc">
                <Input.TextArea rows={2} placeholder="Please enter" />
              </Form.Item>
            </div>
          </Form>
        </Card>
        <div className="sticky bottom-0 flex justify-end gap-2 border-t border-border bg-white/90 p-4 backdrop-blur">
          <Button>Cancel</Button>
          <Button variant="primary">Submit</Button>
        </div>
      </Space>
    </ProShell>
  ),
}

export const AccountLogin: Story = {
  name: "Account Login",
  parameters: { layout: "centered" },
  render: () => (
    <div className="flex min-h-[640px] w-full items-center justify-center bg-layout-body">
      <Card className="w-[368px] shadow-sm">
        <div className="mb-6 text-center">
          <Typography.Title level={2} className="!mb-1">
            Ant Design
          </Typography.Title>
          <Typography.Text hierarchy="secondary">
            Ant Design Pro
          </Typography.Text>
        </div>
        <Form
          layout="vertical"
          initialValues={{ remember: true }}
          onFinish={console.log}
        >
          <Form.Item
            name="username"
            rules={[{ required: true, message: "Please input username" }]}
          >
            <Input
              size="lg"
              prefix={<Icon name="user" className="text-foreground-secondary" />}
              placeholder="username: admin or user"
            />
          </Form.Item>
          <Form.Item
            name="password"
            rules={[{ required: true, message: "Please input password" }]}
          >
            <Input.Password
              size="lg"
              prefix={<Icon name="lock" className="text-foreground-secondary" />}
              placeholder="password: ant.design"
            />
          </Form.Item>
          <div className="mb-4 flex items-center justify-between">
            <Form.Item name="remember" valuePropName="checked" className="!mb-0">
              <Checkbox>Remember me</Checkbox>
            </Form.Item>
            <a className="text-sm text-primary">Forgot your password?</a>
          </div>
          <Button variant="primary" type="submit" size="lg" className="w-full">
            Sign In
          </Button>
        </Form>
        <div className="mt-4 text-sm text-foreground-secondary">
          Quick Sign-in:{" "}
          <Space>
            <Icon name="github" />
            <Icon name="google" />
          </Space>
        </div>
        <div className="mt-3 text-sm">
          <a className="text-primary">Sign Up</a>
        </div>
      </Card>
    </div>
  ),
}

export const SearchTable: Story = {
  name: "Search Table",
  render: () => {
    const data = Array.from({ length: 5 }).map((_, i) => ({
      key: String(i),
      name: `TradeCode ${i}`,
      status: i % 2 ? "Running" : "Closed",
      progress: 20 + i * 15,
    }))
    return (
      <ProShell
        selectedKeys={["search-table"]}
        breadcrumb={[
          { title: "Home" },
          { title: "List" },
          { title: "Search Table" },
        ]}
        title="Search Table"
      >
        <Card>
          <Form layout="inline" className="mb-4 flex flex-wrap gap-3">
            <Form.Item label="Rule name" name="name">
              <Input placeholder="please enter" />
            </Form.Item>
            <Form.Item label="Status" name="status">
              <Select
                className="w-36"
                allowClear
                placeholder="please select"
                options={[
                  { value: "running", label: "Running" },
                  { value: "closed", label: "Closed" },
                ]}
              />
            </Form.Item>
            <Form.Item>
              <Space>
                <Button variant="primary">Query</Button>
                <Button>Reset</Button>
              </Space>
            </Form.Item>
          </Form>
          <div className="mb-3">
            <Button variant="primary">
              <Icon name="plus" />
              New
            </Button>
          </div>
          <List
            header={
              <div className="grid grid-cols-4 gap-2 text-sm font-medium">
                <span>Rule name</span>
                <span>Status</span>
                <span>Progress</span>
                <span>Action</span>
              </div>
            }
            dataSource={data}
            renderItem={(item) => (
              <List.Item>
                <div className="grid w-full grid-cols-4 items-center gap-2 text-sm">
                  <span>{item.name}</span>
                  <Tag color={item.status === "Running" ? "blue" : "default"}>
                    {item.status}
                  </Tag>
                  <Progress percent={item.progress} size="small" />
                  <a className="text-primary">Config</a>
                </div>
              </List.Item>
            )}
          />
        </Card>
      </ProShell>
    )
  },
}

export const Workplace: Story = {
  render: () => (
    <ProShell
      selectedKeys={["dashboard"]}
      breadcrumb={[
        { title: "First-level Menu" },
        { title: "Second-level Menu" },
        { title: "Current Page" },
      ]}
      title="Workplace"
    >
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2" title="Ongoing Projects" extra={<a>All Projects</a>}>
          <List
            grid={{ gutter: 16, column: 2 }}
            dataSource={[
              "Antd",
              "Ant Design Pro",
              "Ant Design Mobile",
              "Ant Design Angular",
              "Ant Design Vue",
              "Ant Design React",
            ]}
            renderItem={(item) => (
              <List.Item>
                <Card size="small" title={item}>
                  Science is a way of thinking much more than it is a body of knowledge.
                </Card>
              </List.Item>
            )}
          />
        </Card>
        <Space direction="vertical" size="middle" className="w-full">
          <Card title="Quick start">
            <div className="grid grid-cols-2 gap-2">
              {["Action One", "Action Two", "Action Three", "Action Four", "Action Five", "Action Six"].map(
                (a) => (
                  <Button key={a} variant="dashed" className="justify-start">
                    {a}
                  </Button>
                )
              )}
            </div>
          </Card>
          <Card title="XX Index">
            <Progress type="dashboard" percent={78} />
          </Card>
        </Space>
      </div>
    </ProShell>
  ),
}

export const Analysis: Story = {
  render: () => (
    <ProShell
      selectedKeys={["dashboard"]}
      breadcrumb={[{ title: "Dashboard" }, { title: "Analysis" }]}
      title="Analysis"
    >
      <div className="mb-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card>
          <Statistic title="Total Sales" prefix="¥" value={126560} />
          <div className="mt-2 text-xs text-foreground-secondary">
            WoW Change 12% · DoD Change 11%
          </div>
          <div className="mt-3 border-t border-divider pt-2 text-sm">
            Daily Sales ￥12,423
          </div>
        </Card>
        <Card>
          <Statistic title="Visits" value={8846} />
          <div className="mt-3 border-t border-divider pt-2 text-sm">
            Daily Visits 1,234
          </div>
        </Card>
        <Card>
          <Statistic title="Payments" value={6560} />
          <div className="mt-3 border-t border-divider pt-2 text-sm">
            Conversion Rate 60%
          </div>
        </Card>
        <Card>
          <Statistic title="Operational Effect" value={78} suffix="%" />
          <Progress percent={78} showInfo={false} className="mt-3" />
        </Card>
      </div>
      <Card title="Stores Sales Trend" className="mb-4">
        <div className="flex h-48 items-end gap-2 px-2">
          {[40, 65, 48, 80, 55, 72, 90, 60, 70, 85, 50, 75].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t bg-primary/70"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </Card>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Online Top Search">
          <Space size="large" className="mb-4">
            <Statistic title="Search Users" value={12321} />
            <Statistic title="Per Capita Search" value={2.7} />
          </Space>
          <List
            size="small"
            dataSource={[
              "Keyword A",
              "Keyword B",
              "Keyword C",
              "Keyword D",
              "Keyword E",
            ]}
            renderItem={(item, index) => (
              <List.Item>
                <Space>
                  <Badge
                    count={index + 1}
                    style={{
                      background: index < 3 ? "#314659" : "#f0f0f0",
                      color: index < 3 ? "#fff" : "rgba(0,0,0,0.65)",
                    }}
                  />
                  {item}
                </Space>
              </List.Item>
            )}
          />
        </Card>
        <Card title="The Proportion Of Sales">
          <List
            size="small"
            dataSource={[
              { name: "Elit mauris", pct: "28.79%" },
              { name: "Mauris non", pct: "21.04%" },
              { name: "Egestas facilisis", pct: "19.73%" },
              { name: "Tellus, at", pct: "14.83%" },
              { name: "Pharetra, donec", pct: "7.80%" },
            ]}
            renderItem={(item) => (
              <List.Item
                actions={[<span key="p">{item.pct}</span>]}
              >
                {item.name}
              </List.Item>
            )}
          />
        </Card>
      </div>
    </ProShell>
  ),
}

export const Monitor: Story = {
  render: () => (
    <ProShell
      selectedKeys={["dashboard"]}
      breadcrumb={[{ title: "Dashboard" }, { title: "Monitor" }]}
      title="Monitor"
    >
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2" title="Real-Time Trading Activity">
          <Statistic
            title="Total transactions today"
            prefix="$"
            value={124543233}
            className="mb-6"
          />
          <div className="grid grid-cols-3 gap-4">
            <Statistic title="Sales target completion rate" value={92} suffix="%" />
            <div>
              <div className="text-sm text-foreground-secondary">
                Remaining time of activity
              </div>
              <div className="text-2xl font-medium">47:57:12</div>
            </div>
            <Statistic title="Total transactions per second" prefix="$" value={234} />
          </div>
        </Card>
        <Card title="Activity forecast">
          <Progress type="dashboard" percent={92} />
          <Typography.Paragraph className="mt-4 text-center text-foreground-secondary">
            Objective Evaluation — On track to meet expectations
          </Typography.Paragraph>
        </Card>
      </div>
    </ProShell>
  ),
}
