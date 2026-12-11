import type { Meta, StoryObj } from "@storybook/react"
import { useMemo, useState } from "react"

import { Icon, listIcons } from "@/components/ui/icon"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Icon",
  component: Icon,
  tags: ["autodocs"],
  args: {
    name: "search",
    theme: "outlined",
    size: "lg",
  },
  argTypes: {
    theme: { control: "select", options: ["outlined", "filled", "twoTone"] },
    size: {
      control: "select",
      options: ["xs", "sm", "default", "md", "lg", "xl"],
    },
  },
} satisfies Meta<typeof Icon>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {}

export const Themes: Story = {
  render: () => (
    <div className="flex gap-6 text-2xl text-foreground">
      <div className="flex flex-col items-center gap-2">
        <Icon name="heart" theme="outlined" size="xl" />
        <span className="text-xs text-muted-foreground">outlined</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Icon name="heart" theme="filled" size="xl" className="text-destructive" />
        <span className="text-xs text-muted-foreground">filled</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Icon name="heart" theme="twoTone" size="xl" twoToneColor="#1890ff" />
        <span className="text-xs text-muted-foreground">twoTone</span>
      </div>
    </div>
  ),
}

export const Spin: Story = {
  args: { name: "loading", spin: true, size: "xl" },
}

function Gallery() {
  const [theme, setTheme] = useState<"outlined" | "filled" | "twoTone">("outlined")
  const [q, setQ] = useState("")
  const names = useMemo(() => {
    const all = listIcons(theme)
    const query = q.trim().toLowerCase()
    return query ? all.filter((n) => n.includes(query)) : all
  }, [theme, q])

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3 items-center">
        <select
          className="border border-border rounded-[2px] px-2 py-1 text-sm"
          value={theme}
          onChange={(e) => setTheme(e.target.value as typeof theme)}
        >
          <option value="outlined">Outlined ({listIcons("outlined").length})</option>
          <option value="filled">Filled ({listIcons("filled").length})</option>
          <option value="twoTone">Two Tone ({listIcons("twoTone").length})</option>
        </select>
        <input
          className="border border-border rounded-[2px] px-2 py-1 text-sm min-w-[200px]"
          placeholder="Filter icons…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <span className="text-xs text-muted-foreground">{names.length} shown</span>
      </div>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(88px,1fr))] gap-2">
        {names.map((name) => (
          <div
            key={name}
            className="flex flex-col items-center gap-2 rounded-[2px] border border-border p-3 text-foreground hover:border-primary"
            title={name}
          >
            <Icon name={name} theme={theme} size="lg" />
            <span className="text-[10px] text-muted-foreground truncate w-full text-center">
              {name}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export const AllIcons: Story = {
  render: () => <Gallery />,
  parameters: { layout: "fullscreen" },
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
    <OverviewCard title={kitOverviewDemos["icon"].title}>
      {kitOverviewDemos["icon"].render()}
    </OverviewCard>
  ),
} as Story
