import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { Upload, type UploadFile } from "@/components/ui/upload"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Upload",
  component: Upload,
  tags: ["autodocs"],
} satisfies Meta<typeof Upload>

export default meta
type Story = StoryObj<typeof meta>

export const ClickToUpload: Story = {
  render: () => (
    <Upload beforeUpload={() => false} multiple>
      <Button variant="secondary">
        <Icon name="upload" className="size-4" />
        Click to Upload
      </Button>
    </Upload>
  ),
}

export const DefaultFiles: Story = {
  render: () => {
    const [fileList, setFileList] = React.useState<UploadFile[]>([
      {
        uid: "1",
        name: "xxx.png",
        status: "done",
        url: "https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png",
      },
      {
        uid: "2",
        name: "yyy.png",
        status: "uploading",
        percent: 50,
      },
      {
        uid: "3",
        name: "zzz.png",
        status: "error",
      },
    ])
    return (
      <Upload
        fileList={fileList}
        beforeUpload={() => false}
        onChange={({ fileList: next }) => setFileList(next)}
      />
    )
  },
}

export const Picture: Story = {
  render: () => (
    <Upload
      listType="picture"
      beforeUpload={() => false}
      defaultFileList={[
        {
          uid: "1",
          name: "image.png",
          status: "done",
          url: "https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png",
          thumbUrl:
            "https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png",
        },
        {
          uid: "2",
          name: "error.png",
          status: "error",
        },
      ]}
    />
  ),
}

export const PictureCard: Story = {
  render: () => {
    const [fileList, setFileList] = React.useState<UploadFile[]>([
      {
        uid: "1",
        name: "image.png",
        status: "done",
        url: "https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png",
        thumbUrl:
          "https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png",
      },
    ])
    return (
      <Upload
        listType="picture-card"
        fileList={fileList}
        maxCount={3}
        accept="image/*"
        beforeUpload={() => false}
        onChange={({ fileList: next }) => setFileList(next)}
      />
    )
  },
}

export const Drag: Story = {
  render: () => (
    <Upload type="drag" multiple beforeUpload={() => false} />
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
    <OverviewCard title={kitOverviewDemos["upload"].title}>
      {kitOverviewDemos["upload"].render()}
    </OverviewCard>
  ),
} as Story
