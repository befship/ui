import type { Meta, StoryObj } from "@storybook/react"

import { Image } from "@/components/ui/image"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const src =
  "https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png"

const meta = {
  title: "Components/Image",
  component: Image,
  tags: ["autodocs"],
} satisfies Meta<typeof Image>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {
    width: 200,
    src,
  },
}

export const FaultTolerant: Story = {
  args: {
    width: 200,
    src: "error",
    fallback: src,
  },
}

export const Placeholder: Story = {
  args: {
    width: 200,
    ratio: "16:9",
    src,
    placeholder: true,
  },
}

export const CustomPreview: Story = {
  args: {
    width: 200,
    src,
    preview: {
      src: "https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png",
    },
  },
}

export const PreviewGroup: Story = {
  render: () => (
    <Image.PreviewGroup>
      <div className="flex gap-2">
        <Image width={100} src={src} />
        <Image
          width={100}
          src="https://gw.alipayobjects.com/zos/antfincdn/aPkFc8Sj7n/method-draw-image.svg"
        />
      </div>
    </Image.PreviewGroup>
  ),
}

export const Ratios: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      {(["1:1", "16:9", "4:3", "3:4"] as const).map((ratio) => (
        <div key={ratio} className="w-[160px]">
          <Image src={src} ratio={ratio} width="100%" />
          <div className="mt-1 text-xs text-foreground-secondary">{ratio}</div>
        </div>
      ))}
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
    <OverviewCard title={kitOverviewDemos["image"].title}>
      {kitOverviewDemos["image"].render()}
    </OverviewCard>
  ),
} as Story
