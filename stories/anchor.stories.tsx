import type { Meta, StoryObj } from "@storybook/react"

import { Anchor } from "@/components/ui/anchor"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const sectionClass = "mb-8 scroll-mt-4 rounded border border-black/10 bg-white p-6"
const items = [
  {
    key: "1",
    href: "#part-1",
    title: "Part 1",
  },
  {
    key: "2",
    href: "#part-2",
    title: "Part 2",
    children: [
      { key: "2-1", href: "#part-2-1", title: "Part 2-1" },
      { key: "2-2", href: "#part-2-2", title: "Part 2-2" },
    ],
  },
  {
    key: "3",
    href: "#part-3",
    title: "Part 3",
  },
]

function DemoSections() {
  return (
    <div className="min-w-0 flex-1">
      <div id="part-1" className={sectionClass}>
        <h3 className="mb-2 text-lg font-medium">Part 1</h3>
        <p className="text-sm text-black/65">
          Content for part 1. Scroll the page to see the anchor highlight update.
        </p>
        <div className="h-40" />
      </div>
      <div id="part-2" className={sectionClass}>
        <h3 className="mb-2 text-lg font-medium">Part 2</h3>
        <p className="text-sm text-black/65">Content for part 2.</p>
        <div className="h-24" />
      </div>
      <div id="part-2-1" className={sectionClass}>
        <h3 className="mb-2 text-lg font-medium">Part 2-1</h3>
        <p className="text-sm text-black/65">Nested section.</p>
        <div className="h-32" />
      </div>
      <div id="part-2-2" className={sectionClass}>
        <h3 className="mb-2 text-lg font-medium">Part 2-2</h3>
        <p className="text-sm text-black/65">Nested section.</p>
        <div className="h-32" />
      </div>
      <div id="part-3" className={sectionClass}>
        <h3 className="mb-2 text-lg font-medium">Part 3</h3>
        <p className="text-sm text-black/65">Content for part 3.</p>
        <div className="h-48" />
      </div>
    </div>
  )
}

const meta = {
  title: "Components/Anchor",
  component: Anchor,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
} satisfies Meta<typeof Anchor>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  render: () => (
    <div className="flex gap-8">
      <Anchor items={items} className="w-40 shrink-0" />
      <DemoSections />
    </div>
  ),
}

export const Static: Story = {
  render: () => (
    <div className="flex gap-8">
      <Anchor affix={false} className="w-40 shrink-0">
        <Anchor.Link href="#part-1" title="Part 1" />
        <Anchor.Link href="#part-2" title="Part 2">
          <Anchor.Link href="#part-2-1" title="Part 2-1" />
          <Anchor.Link href="#part-2-2" title="Part 2-2" />
        </Anchor.Link>
        <Anchor.Link href="#part-3" title="Part 3" />
      </Anchor>
      <DemoSections />
    </div>
  ),
}

export const Horizontal: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <Anchor direction="horizontal" items={items} affix={false} />
      <DemoSections />
    </div>
  ),
}

export const OffsetTop: Story = {
  render: () => (
    <div className="flex gap-8">
      <Anchor items={items} offsetTop={24} targetOffset={24} className="w-40 shrink-0" />
      <DemoSections />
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
    <OverviewCard title={kitOverviewDemos["anchor"].title}>
      {kitOverviewDemos["anchor"].render()}
    </OverviewCard>
  ),
} as Story
