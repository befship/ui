import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { Typography } from "@/components/ui/typography"

export function App() {
  return (
    <div className="min-h-screen bg-background p-10 space-y-8">
      <header>
        <Typography.Title level={2}>@befship/ui</Typography.Title>
        <Typography.Paragraph type="secondary">
          Ant Design Open Source kit → shadcn. Prefer{" "}
          <Typography.Text code>npm run storybook</Typography.Text> for previews.
        </Typography.Paragraph>
      </header>

      <section className="space-y-3">
        <Typography.Title level={5}>Icon</Typography.Title>
        <div className="flex gap-3 text-xl">
          <Icon name="search" />
          <Icon name="heart" theme="filled" className="text-destructive" />
          <Icon name="loading" spin />
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-medium text-muted-foreground">Variants</h2>
        <div className="flex flex-wrap gap-3 items-center">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Default</Button>
          <Button variant="dashed">Dashed</Button>
          <Button variant="text">Text</Button>
          <Button variant="link">Link</Button>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-medium text-muted-foreground">Danger</h2>
        <div className="flex flex-wrap gap-3 items-center">
          <Button variant="primary" danger>
            Primary
          </Button>
          <Button variant="secondary" danger>
            Default
          </Button>
          <Button variant="dashed" danger>
            Dashed
          </Button>
          <Button variant="text" danger>
            Text
          </Button>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-medium text-muted-foreground">Sizes / states</h2>
        <div className="flex flex-wrap gap-3 items-center">
          <Button size="sm" variant="primary">
            Small
          </Button>
          <Button variant="primary">Medium</Button>
          <Button size="lg" variant="primary">
            Large
          </Button>
          <Button variant="primary" loading>
            Loading
          </Button>
          <Button variant="primary" disabled>
            Disabled
          </Button>
        </div>
      </section>

      <section className="rounded-md bg-zinc-800 p-6 space-y-3">
        <h2 className="text-sm font-medium text-white/70">Ghost (dark bg)</h2>
        <div className="flex flex-wrap gap-3 items-center">
          <Button variant="primary" ghost>
            Primary Ghost
          </Button>
          <Button variant="secondary" ghost>
            Default Ghost
          </Button>
        </div>
      </section>
    </div>
  )
}
