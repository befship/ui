import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Button } from "@/components/ui/button"
import { message } from "@/components/ui/message"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


function MessageDemo() {
  const [api, contextHolder] = message.useMessage()

  return (
    <div className="flex flex-wrap gap-2">
      {contextHolder}
      <Button
        onClick={() => {
          api.info("This is a normal message")
        }}
      >
        Display normal message
      </Button>
      <Button
        onClick={() => {
          api.success("This is a success message")
        }}
      >
        Success
      </Button>
      <Button
        onClick={() => {
          api.error("This is an error message")
        }}
      >
        Error
      </Button>
      <Button
        onClick={() => {
          api.warning("This is a warning message")
        }}
      >
        Warning
      </Button>
      <Button
        onClick={() => {
          void api.loading("Action in progress..", 2.5).then(() => {
            api.success("Loading finished", 2.5)
          })
        }}
      >
        Display a loading indicator
      </Button>
      <Button
        onClick={() => {
          api.open({
            type: "loading",
            content: "Loading...",
            key: "updatable",
            duration: 0,
          })
          window.setTimeout(() => {
            api.open({
              type: "success",
              content: "Loaded!",
              key: "updatable",
              duration: 2,
            })
          }, 1500)
        }}
      >
        Update Message Content
      </Button>
    </div>
  )
}

const meta = {
  title: "Components/Message",
  tags: ["autodocs"],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  render: () => <MessageDemo />,
}

export const StaticApi: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button onClick={() => message.info("Static info")}>message.info</Button>
      <Button onClick={() => message.success("Static success")}>
        message.success
      </Button>
      <Button onClick={() => message.error("Static error")}>message.error</Button>
      <Button onClick={() => message.warning("Static warning")}>
        message.warning
      </Button>
      <Button onClick={() => message.loading("Static loading", 2)}>
        message.loading
      </Button>
    </div>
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
    <OverviewCard title={kitOverviewDemos["message"].title}>
      {kitOverviewDemos["message"].render()}
    </OverviewCard>
  ),
} as Story
