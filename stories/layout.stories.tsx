import type { CSSProperties } from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Layout } from "@/components/ui/layout"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Layout",
  tags: ["autodocs"],
} satisfies Meta

export default meta
type Story = StoryObj

const siderStyle: CSSProperties = {
  lineHeight: "120px",
  textAlign: "center",
  color: "#fff",
}

const headerStyle: CSSProperties = {
  textAlign: "center",
  color: "#fff",
}

const contentStyle: CSSProperties = {
  textAlign: "center",
  minHeight: 120,
  lineHeight: "120px",
  background: "#fff",
}

const footerStyle: CSSProperties = {
  textAlign: "center",
}

export const HeaderContentFooter: Story = {
  name: "Header-Content-Footer",
  render: () => (
    <Layout className="min-h-[280px]">
      <Layout.Header style={headerStyle}>Header</Layout.Header>
      <Layout.Content style={contentStyle}>Content</Layout.Content>
      <Layout.Footer style={footerStyle}>
        Ant Design ©2018 Created by Ant UED
      </Layout.Footer>
    </Layout>
  ),
}

export const Sider: Story = {
  render: () => (
    <Layout className="min-h-[280px]">
      <Layout.Header style={headerStyle}>Header</Layout.Header>
      <Layout>
        <Layout.Sider width={200} style={siderStyle}>
          Sider
        </Layout.Sider>
        <Layout.Content style={contentStyle}>Content</Layout.Content>
      </Layout>
      <Layout.Footer style={footerStyle}>Footer</Layout.Footer>
    </Layout>
  ),
}

export const SideFirst: Story = {
  name: "Sider-Header-Content",
  render: () => (
    <Layout className="min-h-[320px]">
      <Layout.Sider collapsible defaultCollapsed={false} style={siderStyle}>
        Sider
      </Layout.Sider>
      <Layout>
        <Layout.Header style={headerStyle}>Header</Layout.Header>
        <Layout.Content style={contentStyle}>Content</Layout.Content>
        <Layout.Footer style={footerStyle}>Footer</Layout.Footer>
      </Layout>
    </Layout>
  ),
}

export const ResponsiveSider: Story = {
  render: () => (
    <Layout className="min-h-[280px]">
      <Layout.Sider
        breakpoint="lg"
        collapsedWidth={0}
        collapsible
        style={siderStyle}
      >
        Sider
      </Layout.Sider>
      <Layout>
        <Layout.Header style={headerStyle}>Header</Layout.Header>
        <Layout.Content style={contentStyle}>Content</Layout.Content>
      </Layout>
    </Layout>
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
    <OverviewCard title={kitOverviewDemos["layout"].title}>
      {kitOverviewDemos["layout"].render()}
    </OverviewCard>
  ),
} as Story
