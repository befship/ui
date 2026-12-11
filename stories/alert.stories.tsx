import type { Meta, StoryObj } from "@storybook/react"

import { Alert } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Alert",
  component: Alert,
  tags: ["autodocs"],
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  render: () => (
    <div className="flex max-w-md flex-col gap-3">
      <Alert message="Success Text" type="success" />
      <Alert message="Info Text" type="info" />
      <Alert message="Warning Text" type="warning" />
      <Alert message="Error Text" type="error" />
    </div>
  ),
}

export const Closable: Story = {
  args: {
    message: "Warning Text Warning Text Warning Text",
    type: "warning",
    closable: true,
  },
}

export const Description: Story = {
  render: () => (
    <div className="flex max-w-md flex-col gap-3">
      <Alert
        message="Success Tips"
        description="Detailed description and advice about successful copywriting."
        type="success"
        showIcon
      />
      <Alert
        message="Informational Notes"
        description="Additional description and information about copywriting."
        type="info"
        showIcon
      />
      <Alert
        message="Warning"
        description="This is a warning notice about copywriting."
        type="warning"
        showIcon
        closable
      />
      <Alert
        message="Error"
        description="This is an error message about copywriting."
        type="error"
        showIcon
      />
    </div>
  ),
}

export const Icon: Story = {
  render: () => (
    <div className="flex max-w-md flex-col gap-3">
      <Alert message="Success Tips" type="success" showIcon />
      <Alert message="Informational Notes" type="info" showIcon />
      <Alert message="Warning" type="warning" showIcon />
      <Alert message="Error" type="error" showIcon />
    </div>
  ),
}

export const CustomCloseText: Story = {
  args: {
    message: "Info Text",
    type: "info",
    closable: true,
    closeText: "Close Now",
  },
}

export const WithAction: Story = {
  render: () => (
    <Alert
      message="Error"
      description="This is an error message about copywriting."
      type="error"
      showIcon
      action={
        <Button size="sm" variant="secondary">
          UNDO
        </Button>
      }
    />
  ),
}

export const Banner: Story = {
  render: () => (
    <div className="flex flex-col gap-0">
      <Alert message="Warning text" banner />
      <Alert message="Info text" type="info" banner showIcon />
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
    <OverviewCard title={kitOverviewDemos["alert"].title}>
      {kitOverviewDemos["alert"].render()}
    </OverviewCard>
  ),
} as Story
