import type { Meta, StoryObj } from "@storybook/react"

import { Breadcrumb } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/ui/page-header"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/PageHeader",
  component: PageHeader,
  tags: ["autodocs"],
} satisfies Meta<typeof PageHeader>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {
    ghost: false,
    onBack: () => undefined,
    title: "Title",
    subTitle: "This is a subtitle",
    extra: (
      <>
        <Button>Operation</Button>
        <Button>Operation</Button>
        <Button variant="primary">Primary</Button>
      </>
    ),
  },
}

export const WithBreadcrumb: Story = {
  args: {
    ghost: false,
    title: "Title",
    subTitle: "This is a subtitle",
    breadcrumb: (
      <Breadcrumb
        items={[
          { title: "First-level Menu", href: "/" },
          { title: "Second-level Menu", href: "/2" },
          { title: "Current Page" },
        ]}
      />
    ),
    extra: (
      <>
        <Button>Operation</Button>
        <Button variant="primary">Primary</Button>
      </>
    ),
  },
}

export const WithContent: Story = {
  args: {
    ghost: false,
    onBack: () => undefined,
    title: "Title",
    subTitle: "This is a subtitle",
    extra: <Button variant="primary">Primary</Button>,
    children: (
      <div className="grid gap-2 text-sm text-foreground-secondary">
        <div>
          <span className="text-foreground">Product:</span> Cloud Database
        </div>
        <div>
          <span className="text-foreground">Billing Mode:</span> Prepaid
        </div>
        <div>
          <span className="text-foreground">Order time:</span> 2021-04-24 18:00:00
        </div>
      </div>
    ),
  },
}

export const Transparent: Story = {
  args: {
    ghost: true,
    title: "Title",
    subTitle: "Transparent background (default ghost)",
    className: "border-b border-border",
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
    <OverviewCard title={kitOverviewDemos["page-header"].title}>
      {kitOverviewDemos["page-header"].render()}
    </OverviewCard>
  ),
} as Story
