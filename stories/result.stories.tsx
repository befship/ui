import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { Result } from "@/components/ui/result"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Result",
  component: Result,
  tags: ["autodocs"],
} satisfies Meta<typeof Result>

export default meta
type Story = StoryObj<typeof meta>

export const Success: Story = {
  render: () => (
    <Result
      status="success"
      title="Successfully Purchased Cloud Server ECS!"
      subTitle="Order number: 2017182818828182881 Cloud server configuration takes 1-5 minutes, please wait."
      extra={
        <>
          <Button variant="primary">Go Console</Button>
          <Button variant="secondary">Buy Again</Button>
        </>
      }
    />
  ),
}

export const Info: Story = {
  render: () => (
    <Result
      title="Your operation has been executed"
      extra={<Button variant="primary">Go Console</Button>}
    />
  ),
}

export const Warning: Story = {
  render: () => (
    <Result
      status="warning"
      title="There are some problems with your operation."
      extra={<Button variant="primary">Go Console</Button>}
    />
  ),
}

export const Error: Story = {
  render: () => (
    <Result
      status="error"
      title="Submission Failed"
      subTitle="Please check and modify the following information before resubmitting."
      extra={
        <>
          <Button variant="primary">Go Console</Button>
          <Button variant="secondary">Buy Again</Button>
        </>
      }
    >
      <div className="text-[16px] font-bold text-black/85">
        The content you submitted has the following error:
      </div>
      <ul className="mt-3 mb-0 list-none space-y-2 p-0 text-[14px] leading-[22px] text-black/65">
        <li>Your account has been frozen.</li>
        <li>Your account is not yet eligible to apply.</li>
      </ul>
    </Result>
  ),
}

export const Forbidden: Story = {
  render: () => (
    <Result
      status="403"
      title="403"
      subTitle="Sorry, you are not authorized to access this page."
      extra={<Button variant="primary">Back Home</Button>}
    />
  ),
}

export const NotFound: Story = {
  render: () => (
    <Result
      status="404"
      title="404"
      subTitle="Sorry, the page you visited does not exist."
      extra={<Button variant="primary">Back Home</Button>}
    />
  ),
}

export const ServerError: Story = {
  render: () => (
    <Result
      status="500"
      title="500"
      subTitle="Sorry, something went wrong on server."
      extra={<Button variant="primary">Back Home</Button>}
    />
  ),
}

export const CustomIcon: Story = {
  render: () => (
    <Result
      icon={<Icon name="smile" theme="twoTone" className="size-20" />}
      title="Great, we have done all the operations!"
      extra={<Button variant="primary">Next</Button>}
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
    <OverviewCard title={kitOverviewDemos["result"].title}>
      {kitOverviewDemos["result"].render()}
    </OverviewCard>
  ),
} as Story
