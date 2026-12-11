import type { Meta, StoryObj } from "@storybook/react"

import { OverviewCard, OverviewSection } from "./_kit/overview-card"
import {
  kitOverviewDemos,
  overviewCategories,
} from "./_kit/overview-demos"

const meta = {
  title: "Figma/Components Overview",
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Component sticker demos from `figma/component-overview.json`. Each tile also lives as **Kit Overview** under the matching Components/* story.",
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj

function CategoryGallery({ category }: { category: string }) {
  const entries = Object.values(kitOverviewDemos).filter(
    (d) => d.category === category
  )
  return (
    <OverviewSection title={category}>
      {entries.map((d) => (
        <OverviewCard key={d.title} title={d.title}>
          {d.render()}
        </OverviewCard>
      ))}
    </OverviewSection>
  )
}

export const All: Story = {
  render: () => (
    <div className="flex flex-col gap-10">
      {overviewCategories.map((category) => (
        <CategoryGallery key={category} category={category} />
      ))}
    </div>
  ),
}

export const General: Story = {
  render: () => <CategoryGallery category="General" />,
}

export const Layout: Story = {
  render: () => <CategoryGallery category="Layout" />,
}

export const Navigation: Story = {
  render: () => <CategoryGallery category="Navigation" />,
}

export const DataEntry: Story = {
  name: "Data Entry",
  render: () => <CategoryGallery category="Data Entry" />,
}

export const DataDisplay: Story = {
  name: "Data Display",
  render: () => <CategoryGallery category="Data Display" />,
}

export const Feedback: Story = {
  render: () => <CategoryGallery category="Feedback" />,
}

export const Other: Story = {
  render: () => <CategoryGallery category="Other" />,
}
