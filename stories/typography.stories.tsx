import type { Meta, StoryObj } from "@storybook/react"

import { Typography } from "@/components/ui/typography"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Typography",
  tags: ["autodocs"],
} satisfies Meta

export default meta
type Story = StoryObj

export const Overview: Story = {
  render: () => (
    <div className="max-w-2xl space-y-4">
      <Typography.Title level={1}>Introduction</Typography.Title>
      <Typography.Paragraph>
        In the process of internal desktop applications development, many
        different design specs and implementations would be involved, which
        might cause designers and developers difficulties and duplication and
        reduce the efficiency of development.
      </Typography.Paragraph>
      <Typography.Title level={2}>Guidelines and Resources</Typography.Title>
      <Typography.Paragraph>
        We supply a series of design principles, practical patterns and high
        quality design resources to help people create their product prototypes
        beautifully and efficiently.
      </Typography.Paragraph>
      <div className="space-x-3">
        <Typography.Text>Primary</Typography.Text>
        <Typography.Text hierarchy="secondary">Secondary</Typography.Text>
        <Typography.Text hierarchy="link">Link text</Typography.Text>
        <Typography.Link href="https://ant.design" target="_blank">
          Ant Design
        </Typography.Link>
      </div>
    </div>
  ),
}

export const TitleLevels: Story = {
  render: () => (
    <div className="space-y-2">
      <Typography.Title level={1}>h1. Ant Design</Typography.Title>
      <Typography.Title level={2}>h2. Ant Design</Typography.Title>
      <Typography.Title level={3}>h3. Ant Design</Typography.Title>
      <Typography.Title level={4}>h4. Ant Design</Typography.Title>
      <Typography.Title level={5}>h5. Ant Design</Typography.Title>
    </div>
  ),
}

export const TextTreatments: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Typography.Text>Ant Design (default)</Typography.Text>
      <Typography.Text hierarchy="secondary">Ant Design (secondary)</Typography.Text>
      <Typography.Text mark>Ant Design (mark)</Typography.Text>
      <Typography.Text code>Ant Design (code)</Typography.Text>
      <Typography.Text keyboard>Ant Design (keyboard)</Typography.Text>
      <Typography.Text underline>Ant Design (underline)</Typography.Text>
      <Typography.Text delete>Ant Design (delete)</Typography.Text>
      <Typography.Text strong>Ant Design (strong)</Typography.Text>
      <Typography.Text italic>Ant Design (italic)</Typography.Text>
      <Typography.Text disabled>Ant Design (disabled)</Typography.Text>
      <Typography.Text copyable>Copyable text line</Typography.Text>
      <Typography.Text bullet>Bullet list item</Typography.Text>
    </div>
  ),
}

export const Ellipsis: Story = {
  render: () => (
    <Typography.Paragraph ellipsis={{ rows: 2 }} className="max-w-md">
      Ant Design, a design language for background applications, is refined by
      Ant UED Team. Ant Design, a design language for background applications,
      is refined by Ant UED Team. Ant Design, a design language for background
      applications, is refined by Ant UED Team.
    </Typography.Paragraph>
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
    <OverviewCard title={kitOverviewDemos["typography"].title}>
      {kitOverviewDemos["typography"].render()}
    </OverviewCard>
  ),
} as Story
