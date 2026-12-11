import type { ReactNode } from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Col, Row } from "@/components/ui/grid"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Grid",
  tags: ["autodocs"],
} satisfies Meta

export default meta
type Story = StoryObj

function Box({ children, className }: { children?: ReactNode; className?: string }) {
  return (
    <div
      className={`flex min-h-12 items-center justify-center rounded-sm text-sm text-white ${className ?? "bg-primary"}`}
    >
      {children}
    </div>
  )
}

export const Basic: Story = {
  render: () => (
    <div className="space-y-4">
      <Row>
        <Col span={24}>
          <Box>col-24</Box>
        </Col>
      </Row>
      <Row>
        <Col span={12}>
          <Box className="bg-primary">col-12</Box>
        </Col>
        <Col span={12}>
          <Box className="bg-primary-hover">col-12</Box>
        </Col>
      </Row>
      <Row>
        <Col span={8}>
          <Box>col-8</Box>
        </Col>
        <Col span={8}>
          <Box className="bg-primary-hover">col-8</Box>
        </Col>
        <Col span={8}>
          <Box>col-8</Box>
        </Col>
      </Row>
      <Row>
        <Col span={6}>
          <Box>col-6</Box>
        </Col>
        <Col span={6}>
          <Box className="bg-primary-hover">col-6</Box>
        </Col>
        <Col span={6}>
          <Box>col-6</Box>
        </Col>
        <Col span={6}>
          <Box className="bg-primary-hover">col-6</Box>
        </Col>
      </Row>
    </div>
  ),
}

export const Gutter: Story = {
  render: () => (
    <Row gutter={[16, 16]}>
      {Array.from({ length: 4 }).map((_, i) => (
        <Col span={6} key={i}>
          <Box className={i % 2 ? "bg-primary-hover" : "bg-primary"}>col-6</Box>
        </Col>
      ))}
    </Row>
  ),
}

export const Offset: Story = {
  render: () => (
    <div className="space-y-4">
      <Row>
        <Col span={8}>
          <Box>col-8</Box>
        </Col>
        <Col span={8} offset={8}>
          <Box className="bg-primary-hover">col-8 offset-8</Box>
        </Col>
      </Row>
      <Row>
        <Col span={6} offset={6}>
          <Box>col-6 offset-6</Box>
        </Col>
        <Col span={6} offset={6}>
          <Box className="bg-primary-hover">col-6 offset-6</Box>
        </Col>
      </Row>
    </div>
  ),
}

export const Justify: Story = {
  render: () => (
    <div className="space-y-4">
      {(["start", "center", "end", "space-between", "space-around"] as const).map(
        (justify) => (
          <Row key={justify} justify={justify}>
            <Col span={4}>
              <Box>col-4</Box>
            </Col>
            <Col span={4}>
              <Box className="bg-primary-hover">col-4</Box>
            </Col>
            <Col span={4}>
              <Box>col-4</Box>
            </Col>
          </Row>
        )
      )}
    </div>
  ),
}

export const Responsive: Story = {
  render: () => (
    <Row gutter={16}>
      <Col xs={24} sm={12} md={8} lg={6}>
        <Box>responsive</Box>
      </Col>
      <Col xs={24} sm={12} md={8} lg={6}>
        <Box className="bg-primary-hover">responsive</Box>
      </Col>
      <Col xs={24} sm={12} md={8} lg={6}>
        <Box>responsive</Box>
      </Col>
      <Col xs={24} sm={12} md={8} lg={6}>
        <Box className="bg-primary-hover">responsive</Box>
      </Col>
    </Row>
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
    <OverviewCard title={kitOverviewDemos["grid"].title}>
      {kitOverviewDemos["grid"].render()}
    </OverviewCard>
  ),
} as Story
