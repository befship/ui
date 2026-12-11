import type { Meta, StoryObj } from "@storybook/react"

import {
  colorFamilies,
  darkPalette,
  lightPalette,
  productColors,
  type ColorFamilyKey,
} from "@/tokens/colors"

const meta = {
  title: "Foundation/Colors",
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Color conventions distilled from `figma/colors.json` — system-level palettes (12 hues × 10 steps + gray) and product-level Brand / Functional / Neutral.",
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj

function Swatch({
  label,
  hex,
  textLight,
}: {
  label: string
  hex: string
  textLight?: boolean
}) {
  return (
    <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-sm border border-border">
      <div
        className="flex h-14 items-end px-2 pb-1 text-[11px] leading-4"
        style={{
          background: hex,
          color: textLight ? "rgba(255,255,255,0.85)" : "rgba(0,0,0,0.85)",
        }}
      >
        {label}
      </div>
      <div className="truncate bg-white px-2 py-1 font-mono text-[11px] text-foreground-secondary">
        {hex}
      </div>
    </div>
  )
}

function FamilyRow({
  family,
  mode,
}: {
  family: ColorFamilyKey
  mode: "light" | "dark"
}) {
  const metaFamily = colorFamilies.find((f) => f.key === family)!
  const src = mode === "light" ? lightPalette : darkPalette
  const steps = Object.entries(src)
    .filter(([k]) => k.startsWith(family + "-"))
    .sort((a, b) => Number(a[0].split("-")[1]) - Number(b[0].split("-")[1]))

  return (
    <div className="space-y-2">
      <div className="flex items-baseline gap-2">
        <h3 className="m-0 text-sm font-medium text-foreground">
          {metaFamily.name} / {metaFamily.nameZh}
        </h3>
        <span className="text-xs text-foreground-secondary">{metaFamily.mood}</span>
      </div>
      <div className="flex gap-1">
        {steps.map(([token, hex]) => {
          const step = Number(token.split("-")[1])
          const textLight =
            mode === "light" ? step >= 6 : step <= 6 || family === "gray"
          return (
            <Swatch
              key={token}
              label={token}
              hex={hex}
              textLight={textLight}
            />
          )
        })}
      </div>
    </div>
  )
}

export const BasePalettes: Story = {
  name: "Base Color Palettes",
  render: () => (
    <div className="flex max-w-5xl flex-col gap-6">
      <p className="m-0 text-sm text-foreground-secondary">
        System-level light palettes from the Colors page. Brand default is{" "}
        <code>blue-6</code> ({lightPalette["blue-6"]}).
      </p>
      {colorFamilies
        .filter((f) => f.key !== "gray")
        .map((f) => (
          <FamilyRow key={f.key} family={f.key} mode="light" />
        ))}
    </div>
  ),
}

export const NeutralPalette: Story = {
  render: () => (
    <div className="max-w-5xl space-y-4">
      <p className="m-0 text-sm text-foreground-secondary">
        Neutral gray scale (gray-1 … gray-13) used for borders, surfaces, and
        text hierarchy.
      </p>
      <FamilyRow family="gray" mode="light" />
    </div>
  ),
}

export const DarkPalettes: Story = {
  render: () => (
    <div className="flex max-w-5xl flex-col gap-6 rounded-md bg-[#141414] p-6">
      <p className="m-0 text-sm text-white/65">
        Dark-mode derivative palettes from the same Colors page.
      </p>
      {colorFamilies
        .filter((f) => f.key !== "gray")
        .map((f) => (
          <FamilyRow key={f.key} family={f.key} mode="dark" />
        ))}
    </div>
  ),
}

export const ProductLevel: Story = {
  name: "Product-level Colors",
  render: () => {
    const { brand, functional, neutral } = productColors
    return (
      <div className="flex max-w-3xl flex-col gap-8">
        <section className="space-y-3">
          <h3 className="m-0 text-base font-medium">Brand Color</h3>
          <p className="m-0 text-sm text-foreground-secondary">
            Pick plate level 6 as the main color. Ant Design brand is Daybreak
            Blue.
          </p>
          <div className="flex max-w-xs gap-2">
            <Swatch label={brand.token} hex={brand.hex} textLight />
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="m-0 text-base font-medium">Functional Color</h3>
          <div className="flex flex-wrap gap-2">
            {Object.entries(functional).map(([name, item]) => (
              <div key={name} className="w-28 space-y-1">
                <div className="text-xs capitalize text-foreground-secondary">
                  {name}
                </div>
                <Swatch label={item.token} hex={item.hex} textLight />
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="m-0 text-base font-medium">Neutral Color</h3>
          <p className="m-0 text-sm text-foreground-secondary">
            Neutrals use transparency against the page background (WCAG-oriented).
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {Object.entries(neutral).map(([name, value]) => (
              <Swatch key={name} label={name} hex={value} />
            ))}
          </div>
        </section>
      </div>
    )
  },
}
