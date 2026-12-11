import type { Meta, StoryObj } from "@storybook/react"

import { Button } from "@/components/ui/button"
import { Comment } from "@/components/ui/comment"
import { kitOverviewDemos } from "./_kit/overview-demos"
import { OverviewCard } from "./_kit/overview-card"


const meta = {
  title: "Components/Comment",
  component: Comment,
  tags: ["autodocs"],
} satisfies Meta<typeof Comment>

export default meta
type Story = StoryObj<typeof meta>

const sampleContent = (
  <p className="m-0">
    We supply a series of design principles, practical patterns and high quality
    design resources (Sketch and Axure), to help people create their product
    prototypes beautifully and efficiently.
  </p>
)

export const Basic: Story = {
  args: {
    author: <a href="#han-solo">Han Solo</a>,
    avatar: <span className="flex size-full items-center justify-center bg-primary text-primary-foreground">U</span>,
    content: sampleContent,
    datetime: <span>1 day ago</span>,
    actions: [<span key="reply">Reply to</span>],
  },
}

export const Nested: Story = {
  render: () => (
    <Comment
      author={<a href="#han-solo">Han Solo</a>}
      avatar={
        <span className="flex size-full items-center justify-center bg-primary text-primary-foreground">
          U
        </span>
      }
      content={sampleContent}
      datetime={<span>1 day ago</span>}
      actions={[<span key="reply">Reply to</span>]}
    >
      <Comment
        author={<a href="#han-solo">Han Solo</a>}
        avatar={
          <span className="flex size-full items-center justify-center bg-[#87d068] text-white">
            H
          </span>
        }
        content={<p className="m-0">Nested reply content.</p>}
        datetime={<span>几秒前</span>}
        actions={[<span key="reply">Reply to</span>]}
      />
    </Comment>
  ),
}

export const WithList: Story = {
  render: () => {
    const data = [
      { id: "1", author: "Han Solo", content: "First comment.", datetime: "1 day ago" },
      { id: "2", author: "Han Solo", content: "Second comment.", datetime: "2 days ago" },
    ]
    return (
      <ul className="m-0 flex list-none flex-col gap-4 p-0">
        {data.map((item) => (
          <li key={item.id} className="border-b border-[#f0f0f0] pb-4 last:border-b-0">
            <Comment
              author={<a href={`#${item.id}`}>{item.author}</a>}
              avatar={
                <span className="flex size-full items-center justify-center bg-primary text-primary-foreground">
                  U
                </span>
              }
              content={<p className="m-0">{item.content}</p>}
              datetime={<span>{item.datetime}</span>}
              actions={[
                <span key="reply">Reply to</span>,
                <span key="like">Like</span>,
              ]}
            />
          </li>
        ))}
      </ul>
    )
  },
}

export const ReplyEditor: Story = {
  render: () => (
    <Comment
      avatar={
        <span className="flex size-full items-center justify-center bg-primary text-primary-foreground">
          U
        </span>
      }
      content={
        <div className="flex flex-col gap-2">
          <textarea
            className="min-h-[80px] w-full rounded-sm border border-border px-3 py-2 text-sm outline-none focus-visible:border-primary"
            placeholder="Autosize height based on content lines"
          />
          <div className="flex items-center justify-between text-xs text-foreground-secondary">
            <span>0 / 100</span>
            <Button variant="primary" size="sm">
              Add Comment
            </Button>
          </div>
        </div>
      }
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
    <OverviewCard title={kitOverviewDemos["comment"].title}>
      {kitOverviewDemos["comment"].render()}
    </OverviewCard>
  ),
} as Story
