import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Button } from "@/components/ui/button"
import { notification } from "@/components/ui/notification"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


function NotificationDemo() {
  const [api, contextHolder] = notification.useNotification()

  return (
    <div className="flex flex-wrap gap-2">
      {contextHolder}
      <Button
        onClick={() => {
          api.open({
            message: "Notification Title",
            description:
              "This is the content of the notification. This is the content of the notification.",
          })
        }}
      >
        Open the notification box
      </Button>
      <Button
        onClick={() => {
          api.open({
            message: "Notification Title",
            description: "I will never close automatically. I will only close when clicked.",
            duration: 0,
          })
        }}
      >
        Duration 0
      </Button>
      <Button
        onClick={() => {
          api.success({
            message: "Success",
            description: "This is a success notification.",
          })
        }}
      >
        Success
      </Button>
      <Button
        onClick={() => {
          api.info({
            message: "Info",
            description: "This is an info notification.",
          })
        }}
      >
        Info
      </Button>
      <Button
        onClick={() => {
          api.warning({
            message: "Warning",
            description: "This is a warning notification.",
          })
        }}
      >
        Warning
      </Button>
      <Button
        onClick={() => {
          api.error({
            message: "Error",
            description: "This is an error notification.",
          })
        }}
      >
        Error
      </Button>
      <Button
        onClick={() => {
          api.open({
            message: "Notification Title",
            description: "Appears from bottomLeft.",
            placement: "bottomLeft",
          })
        }}
      >
        bottomLeft
      </Button>
      <Button
        onClick={() => {
          api.open({
            message: "Notification Title",
            description: "With custom button.",
            btn: (
              <Button size="sm" variant="primary">
                Confirm
              </Button>
            ),
          })
        }}
      >
        Custom button
      </Button>
    </div>
  )
}

const meta = {
  title: "Components/Notification",
  tags: ["autodocs"],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  render: () => <NotificationDemo />,
}

export const StaticApi: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button
        onClick={() =>
          notification.open({
            message: "Static open",
            description: "Opened via notification.open",
          })
        }
      >
        notification.open
      </Button>
      <Button
        onClick={() =>
          notification.success({
            message: "Static success",
            description: "Opened via notification.success",
          })
        }
      >
        notification.success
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
    <OverviewCard title={kitOverviewDemos["notification"].title}>
      {kitOverviewDemos["notification"].render()}
    </OverviewCard>
  ),
} as Story
