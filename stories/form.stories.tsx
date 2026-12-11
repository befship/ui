import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Form } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { InputNumber } from "@/components/ui/input-number"
import { Checkbox } from "@/components/ui/checkbox"
import { Radio } from "@/components/ui/radio"
import { Button } from "@/components/ui/button"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Form",
  component: Form,
  tags: ["autodocs"],
} satisfies Meta<typeof Form>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  render: () => {
    const [form] = Form.useForm()
    return (
      <Form
        form={form}
        name="basic"
        labelCol={6}
        wrapperCol={14}
        initialValues={{ remember: true }}
        onFinish={(values) => console.log("Success:", values)}
        onFinishFailed={(info) => console.log("Failed:", info)}
        className="max-w-xl"
      >
        <Form.Item
          label="Username"
          name="username"
          rules={[{ required: true, message: "Please input your username!" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Password"
          name="password"
          rules={[{ required: true, message: "Please input your password!" }]}
        >
          <Input.Password />
        </Form.Item>
        <Form.Item name="remember" valuePropName="checked" className="ml-[25%]">
          <Checkbox>Remember me</Checkbox>
        </Form.Item>
        <Form.Item className="ml-[25%]">
          <Button variant="primary" type="submit">
            Submit
          </Button>
        </Form.Item>
      </Form>
    )
  },
}

export const Layouts: Story = {
  render: () => {
    const [layout, setLayout] = React.useState<"horizontal" | "vertical" | "inline">(
      "horizontal"
    )
    return (
      <div className="flex flex-col gap-4">
        <Radio.Group
          optionType="button"
          value={layout}
          onChange={(e) => setLayout(e.target.value as typeof layout)}
          options={[
            { label: "Horizontal", value: "horizontal" },
            { label: "Vertical", value: "vertical" },
            { label: "Inline", value: "inline" },
          ]}
        />
        <Form layout={layout} className="max-w-xl">
          <Form.Item label="Field A" name="a" rules={[{ required: true }]}>
            <Input placeholder="input placeholder" />
          </Form.Item>
          <Form.Item label="Field B" name="b">
            <Input placeholder="input placeholder" />
          </Form.Item>
          <Form.Item>
            <Button variant="primary" type="submit">
              Submit
            </Button>
          </Form.Item>
        </Form>
      </div>
    )
  },
}

export const ValidateStatus: Story = {
  render: () => (
    <Form layout="vertical" className="max-w-md">
      <Form.Item label="Error" validateStatus="error" help="Something went wrong">
        <Input defaultValue="unavailable" />
      </Form.Item>
      <Form.Item label="Warning" validateStatus="warning" help="Should be careful" hasFeedback>
        <Input defaultValue="Warning" />
      </Form.Item>
      <Form.Item label="Validating" validateStatus="validating" hasFeedback help="Checking...">
        <Input defaultValue="Validating" />
      </Form.Item>
      <Form.Item label="Success" validateStatus="success" hasFeedback>
        <Input defaultValue="Success" />
      </Form.Item>
      <Form.Item label="Optional" optional help="Help text from Figma">
        <InputNumber className="w-full" />
      </Form.Item>
    </Form>
  ),
}

export const InlineLogin: Story = {
  render: () => (
    <Form layout="inline" onFinish={console.log}>
      <Form.Item
        name="username"
        rules={[{ required: true, message: "Please input username" }]}
      >
        <Input prefix="U" placeholder="Username" />
      </Form.Item>
      <Form.Item
        name="password"
        rules={[{ required: true, message: "Please input password" }]}
      >
        <Input.Password placeholder="Password" />
      </Form.Item>
      <Form.Item>
        <Button variant="primary" type="submit">
          Log in
        </Button>
      </Form.Item>
    </Form>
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
    <OverviewCard title={kitOverviewDemos["form"].title}>
      {kitOverviewDemos["form"].render()}
    </OverviewCard>
  ),
} as Story
