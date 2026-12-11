import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Avatar } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Icon } from "@/components/ui/icon"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Avatar",
  component: Avatar,
  tags: ["autodocs"],
} satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <Avatar size="large" icon={<Icon name="user" />} />
        <Avatar size="default" icon={<Icon name="user" />} />
        <Avatar size="small" icon={<Icon name="user" />} />
      </div>
      <div className="flex items-center gap-4">
        <Avatar shape="square" size="large" icon={<Icon name="user" />} />
        <Avatar shape="square" size="default" icon={<Icon name="user" />} />
        <Avatar shape="square" size="small" icon={<Icon name="user" />} />
      </div>
    </div>
  ),
}

export const Type: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Avatar icon={<Icon name="user" />} />
      <Avatar>U</Avatar>
      <Avatar
        src="https://api.dicebear.com/7.x/avataaars/svg?seed=BefShip"
        alt="user"
      />
      <Avatar style={{ backgroundColor: "#87d068" }}>U</Avatar>
      <Avatar
        style={{ backgroundColor: "#ffd8bf", color: "#fa541c" }}
        shape="square"
      >
        U
      </Avatar>
    </div>
  ),
}

export const WithBadge: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <Badge count={5}>
        <Avatar shape="square" size="large" />
      </Badge>
      <Badge count={0} showZero>
        <Avatar shape="square" size="large" />
      </Badge>
      <Badge dot>
        <Avatar shape="square" size="large" />
      </Badge>
    </div>
  ),
}

export const AutosetFontSize: Story = {
  render: () => {
    const [gap, setGap] = React.useState(4)
    const [text, setText] = React.useState("USER")
    return (
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="rounded border px-2 py-1 text-sm"
            onClick={() => setText((t) => (t === "USER" ? "U" : "USER"))}
          >
            ChangeUser
          </button>
          <button
            type="button"
            className="rounded border px-2 py-1 text-sm"
            onClick={() => setGap((g) => (g === 4 ? 8 : 4))}
          >
            ChangeGap
          </button>
        </div>
        <Avatar size={64} gap={gap}>
          {text}
        </Avatar>
        <span className="text-sm text-foreground-secondary">
          gap: {gap}, text: {text}
        </span>
      </div>
    )
  },
}

export const CustomSize: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Avatar size={64} icon={<Icon name="user" />} />
      <Avatar size={64}>U</Avatar>
      <Avatar size={64} shape="square">
        U
      </Avatar>
    </div>
  ),
}

export const Group: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Avatar.Group>
        <Avatar
          src="https://api.dicebear.com/7.x/avataaars/svg?seed=A"
          alt="A"
        />
        <Avatar style={{ backgroundColor: "#f56a00" }}>K</Avatar>
        <Avatar
          style={{ backgroundColor: "#87d068" }}
          icon={<Icon name="user" />}
        />
        <Avatar style={{ backgroundColor: "#1890ff" }}>U</Avatar>
      </Avatar.Group>
      <Avatar.Group maxCount={3} size="large">
        <Avatar
          src="https://api.dicebear.com/7.x/avataaars/svg?seed=A"
          alt="A"
        />
        <Avatar style={{ backgroundColor: "#f56a00" }}>K</Avatar>
        <Avatar
          style={{ backgroundColor: "#87d068" }}
          icon={<Icon name="user" />}
        />
        <Avatar style={{ backgroundColor: "#1890ff" }}>U</Avatar>
        <Avatar style={{ backgroundColor: "#ffd8bf", color: "#fa541c" }}>
          C
        </Avatar>
      </Avatar.Group>
      <Avatar.Group size="small" maxCount={2}>
        <Avatar style={{ backgroundColor: "#f56a00" }}>K</Avatar>
        <Avatar style={{ backgroundColor: "#87d068" }}>U</Avatar>
        <Avatar style={{ backgroundColor: "#1890ff" }}>C</Avatar>
      </Avatar.Group>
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
    <OverviewCard title={kitOverviewDemos["avatar"].title}>
      {kitOverviewDemos["avatar"].render()}
    </OverviewCard>
  ),
} as Story
