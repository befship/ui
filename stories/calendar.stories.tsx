import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Calendar } from "@/components/ui/calendar"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Calendar",
  component: Calendar,
  tags: ["autodocs"],
} satisfies Meta<typeof Calendar>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {
    defaultValue: new Date(2020, 11, 15),
  },
}

export const NoticeCalendar: Story = {
  render: () => (
    <Calendar
      defaultValue={new Date(2020, 11, 15)}
      dateCellRender={(date) => {
        const day = date.getDate()
        if (day === 8) {
          return (
            <ul className="m-0 list-none space-y-0.5 p-0 text-xs">
              <li className="truncate text-warning">This is warning event</li>
              <li className="truncate">This is very long usual event。。....</li>
            </ul>
          )
        }
        if (day === 10) {
          return (
            <ul className="m-0 list-none p-0 text-xs">
              <li className="truncate text-destructive">This is error event 1.</li>
            </ul>
          )
        }
        return null
      }}
      monthCellRender={(date) =>
        date.getMonth() === 7 ? (
          <span className="text-xs text-warning">Notice</span>
        ) : null
      }
    />
  ),
}

export const Card: Story = {
  args: {
    fullscreen: false,
    defaultValue: new Date(2020, 11, 15),
  },
}

export const YearMode: Story = {
  args: {
    mode: "year",
    defaultValue: new Date(2020, 11, 1),
  },
}

export const Select: Story = {
  render: () => {
    const [value, setValue] = React.useState(new Date(2017, 0, 25))
    return (
      <div className="flex flex-col gap-3">
        <div className="text-sm text-foreground-secondary">
          You selected date:{" "}
          {`${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, "0")}-${String(value.getDate()).padStart(2, "0")}`}
        </div>
        <Calendar
          fullscreen={false}
          value={value}
          onSelect={setValue}
          onChange={setValue}
        />
      </div>
    )
  },
}

export const CustomHeader: Story = {
  render: () => (
    <Calendar
      defaultValue={new Date(2020, 11, 15)}
      headerRender={({ value, type, onChange, onTypeChange }) => (
        <div className="flex items-center justify-between gap-2 border-b border-divider px-3 py-2">
          <span className="text-sm font-medium">Custom header</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="rounded-[2px] border border-border px-2 py-1 text-sm hover:border-primary hover:text-primary"
              onClick={() => onTypeChange(type === "month" ? "year" : "month")}
            >
              {type === "month" ? "Year" : "Month"}
            </button>
            <button
              type="button"
              className="rounded-[2px] border border-border px-2 py-1 text-sm hover:border-primary hover:text-primary"
              onClick={() => onChange(new Date())}
            >
              Today
            </button>
            <span className="text-sm text-foreground-secondary">
              {value.getFullYear()}-{value.getMonth() + 1}
            </span>
          </div>
        </div>
      )}
    />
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
    <OverviewCard title={kitOverviewDemos["calendar"].title}>
      {kitOverviewDemos["calendar"].render()}
    </OverviewCard>
  ),
} as Story
