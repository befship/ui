import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Button } from "@/components/ui/button"
import { Modal } from "@/components/ui/modal"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Modal",
  component: Modal,
  tags: ["autodocs"],
} satisfies Meta<typeof Modal>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false)
    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>
          Open Modal
        </Button>
        <Modal
          title="Basic Modal"
          closable={{ "aria-label": "Custom Close Button" }}
          open={open}
          onOk={() => setOpen(false)}
          onCancel={() => setOpen(false)}
        >
          <p>Some contents...</p>
          <p>Some contents...</p>
          <p>Some contents...</p>
        </Modal>
      </>
    )
  },
}

export const AsyncClose: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false)
    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>
          Open Modal with async logic
        </Button>
        <Modal
          open={open}
          title="Title"
          onOk={() =>
            new Promise<void>((resolve) => {
              setTimeout(() => {
                resolve()
                setOpen(false)
              }, 2000)
            })
          }
          onCancel={() => setOpen(false)}
        >
          <p className="m-0">
            The modal will close after the promise resolves.
          </p>
        </Modal>
      </>
    )
  },
}

export const CustomFooter: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false)
    const [loading, setLoading] = React.useState(false)
    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>
          Open Modal with customized footer
        </Button>
        <Modal
          open={open}
          title="Title"
          onCancel={() => setOpen(false)}
          footer={
            <div className="flex justify-end gap-2">
              <Button onClick={() => setOpen(false)}>Return</Button>
              <Button
                variant="primary"
                loading={loading}
                onClick={() => {
                  setLoading(true)
                  setTimeout(() => {
                    setLoading(false)
                    setOpen(false)
                  }, 2000)
                }}
              >
                Submit
              </Button>
            </div>
          }
        >
          <p className="m-0">Custom footer button bar.</p>
        </Modal>
      </>
    )
  },
}

export const ConfirmMethods: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button
        onClick={() =>
          Modal.confirm({
            title: "Do you want to delete these items?",
            content: "Some descriptions",
            onOk() {
              return new Promise((resolve, reject) => {
                setTimeout(Math.random() > 0.5 ? resolve : reject, 1000)
              }).catch(() => undefined)
            },
          })
        }
      >
        Confirm
      </Button>
      <Button
        onClick={() =>
          Modal.info({
            title: "This is a notification message",
            content: "Some descriptions...",
          })
        }
      >
        Info
      </Button>
      <Button
        onClick={() =>
          Modal.success({
            title: "This is a success message",
            content: "Some descriptions...",
          })
        }
      >
        Success
      </Button>
      <Button
        onClick={() =>
          Modal.error({
            title: "This is an error message",
            content: "Some descriptions...",
          })
        }
      >
        Error
      </Button>
      <Button
        onClick={() =>
          Modal.warning({
            title: "This is a warning message",
            content: "Some descriptions...",
          })
        }
      >
        Warning
      </Button>
      <Button onClick={() => Modal.destroyAll()}>destroyAll</Button>
    </div>
  ),
}

export const Centered: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open centered</Button>
        <Modal
          open={open}
          centered
          title="Centered"
          onOk={() => setOpen(false)}
          onCancel={() => setOpen(false)}
        >
          <p className="m-0">Vertically centered modal.</p>
        </Modal>
      </>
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
    <OverviewCard title={kitOverviewDemos["modal"].title}>
      {kitOverviewDemos["modal"].render()}
    </OverviewCard>
  ),
} as Story
