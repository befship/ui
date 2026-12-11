import type { CSSProperties } from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Carousel } from "@/components/ui/carousel"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const contentStyle: CSSProperties = {
  margin: 0,
  height: 160,
  color: "#fff",
  lineHeight: "160px",
  textAlign: "center",
  background: "#364d79",
}

const meta = {
  title: "Components/Carousel",
  component: Carousel,
  tags: ["autodocs"],
} satisfies Meta<typeof Carousel>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  render: () => (
    <Carousel>
      <div>
        <h3 style={contentStyle}>1</h3>
      </div>
      <div>
        <h3 style={contentStyle}>2</h3>
      </div>
      <div>
        <h3 style={contentStyle}>3</h3>
      </div>
      <div>
        <h3 style={contentStyle}>4</h3>
      </div>
    </Carousel>
  ),
}

export const Position: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      {(["top", "bottom", "left", "right"] as const).map((pos) => (
        <div key={pos}>
          <div className="mb-2 text-sm text-foreground-secondary">{pos}</div>
          <Carousel
            dotPosition={pos}
            style={
              pos === "left" || pos === "right" ? { height: 160 } : undefined
            }
          >
            <div>
              <h3 style={{ ...contentStyle, background: "#364d79" }}>1</h3>
            </div>
            <div>
              <h3 style={{ ...contentStyle, background: "#364d79" }}>2</h3>
            </div>
            <div>
              <h3 style={{ ...contentStyle, background: "#364d79" }}>3</h3>
            </div>
            <div>
              <h3 style={{ ...contentStyle, background: "#364d79" }}>4</h3>
            </div>
          </Carousel>
        </div>
      ))}
    </div>
  ),
}

export const Autoplay: Story = {
  render: () => (
    <Carousel autoplay>
      <div>
        <h3 style={contentStyle}>1</h3>
      </div>
      <div>
        <h3 style={contentStyle}>2</h3>
      </div>
      <div>
        <h3 style={contentStyle}>3</h3>
      </div>
      <div>
        <h3 style={contentStyle}>4</h3>
      </div>
    </Carousel>
  ),
}

export const Fade: Story = {
  render: () => (
    <Carousel effect="fade" autoplay>
      <div>
        <h3 style={{ ...contentStyle, background: "#364d79" }}>1</h3>
      </div>
      <div>
        <h3 style={{ ...contentStyle, background: "#364d79" }}>2</h3>
      </div>
      <div>
        <h3 style={{ ...contentStyle, background: "#364d79" }}>3</h3>
      </div>
    </Carousel>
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
    <OverviewCard title={kitOverviewDemos["carousel"].title}>
      {kitOverviewDemos["carousel"].render()}
    </OverviewCard>
  ),
} as Story
