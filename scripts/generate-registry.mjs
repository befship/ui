#!/usr/bin/env node
/**
 * Generate root registry.json for shadcn GitHub registry (befship/ui).
 * Do not confuse with src/icons/registry.json (glyph catalog).
 *
 * Usage: node scripts/generate-registry.mjs
 */

import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, "..")
const OWNER_REPO = "befship/ui"
const SCHEMA = "https://ui.shadcn.com/schema/registry.json"

function titleCase(kebab) {
  return kebab
    .split("-")
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join("")
}

function parseLlmsDescriptions(llmsPath) {
  /** @type {Map<string, string>} */
  const map = new Map()
  if (!fs.existsSync(llmsPath)) return map
  const text = fs.readFileSync(llmsPath, "utf8")
  for (const line of text.split("\n")) {
    // - [Button](./components/button/llm.txt): Trigger an operation — ...
    const m = line.match(/^- \[([^\]]+)\]\(\.\/components\/([^/]+)\/llm\.txt\):\s*(.+)\s*$/)
    if (!m) continue
    const [, title, kebab, desc] = m
    map.set(kebab, desc.trim())
    map.set(title.toLowerCase(), desc.trim())
  }
  return map
}

function scanComponent(filePath) {
  const text = fs.readFileSync(filePath, "utf8")
  const name = path.basename(filePath, ".tsx")

  /** @type {Set<string>} */
  const localDeps = new Set()
  for (const m of text.matchAll(/from\s+["']\.\/([a-z0-9-]+)["']/g)) {
    if (m[1] !== name) localDeps.add(m[1])
  }

  /** @type {Set<string>} */
  const npmDeps = new Set()
  for (const m of text.matchAll(/from\s+["'](@radix-ui\/[^"']+)["']/g)) {
    npmDeps.add(m[1].split("/")[0] + "/" + m[1].split("/")[1])
  }
  if (/from\s+["']class-variance-authority["']/.test(text)) {
    npmDeps.add("class-variance-authority")
  }

  const usesUtils = /@\/lib\/utils/.test(text)
  const usesIcon =
    name === "icon" ||
    /from\s+["']\.\/icon["']/.test(text) ||
    /@\/icons\//.test(text)
  const usesColors = /@\/tokens\/colors/.test(text)

  return { name, localDeps, npmDeps, usesUtils, usesIcon, usesColors }
}

function ghDep(name) {
  return `${OWNER_REPO}/${name}`
}

function main() {
  const descriptions = parseLlmsDescriptions(path.join(root, "llms.txt"))
  const uiDir = path.join(root, "src/components/ui")
  const files = fs
    .readdirSync(uiDir)
    .filter((f) => f.endsWith(".tsx"))
    .sort()

  /** @type {object[]} */
  const items = []

  // Foundations
  items.push({
    name: "utils",
    type: "registry:lib",
    title: "Utils",
    description: "cn() helper — clsx + tailwind-merge",
    dependencies: ["clsx", "tailwind-merge"],
    files: [
      {
        path: "src/lib/utils.ts",
        type: "registry:lib",
      },
    ],
  })

  items.push({
    name: "colors",
    type: "registry:lib",
    title: "Colors",
    description:
      descriptions.get("colors") ||
      "System palettes + product Brand / Functional / Neutral tokens",
    files: [
      {
        path: "src/tokens/colors.ts",
        type: "registry:lib",
      },
    ],
  })

  items.push({
    name: "styles",
    type: "registry:theme",
    title: "Styles",
    description:
      "Ant Design kit CSS variables and Tailwind theme (import into your app CSS)",
    files: [
      {
        path: "src/styles.css",
        type: "registry:file",
        target: "~/src/styles/befship-ui.css",
      },
    ],
  })

  // UI components
  for (const file of files) {
    const scanned = scanComponent(path.join(uiDir, file))
    const { name, localDeps, npmDeps, usesUtils, usesIcon, usesColors } =
      scanned

    /** @type {string[]} */
    const registryDependencies = []
    if (name !== "utils" && usesUtils) {
      registryDependencies.push(ghDep("utils"))
    }
    if (name !== "icon" && usesIcon) {
      registryDependencies.push(ghDep("icon"))
    }
    if (usesColors) {
      registryDependencies.push(ghDep("colors"))
    }
    for (const dep of [...localDeps].sort()) {
      // icon is already handled; avoid duplicate
      if (dep === "icon" && usesIcon) continue
      registryDependencies.push(ghDep(dep))
    }

    /** @type {object} */
    const item = {
      name,
      type: "registry:ui",
      title: titleCase(name),
      description:
        descriptions.get(name) ||
        descriptions.get(titleCase(name).toLowerCase()) ||
        `${titleCase(name)} component from Ant Design Open Source kit`,
      files: [
        {
          path: `src/components/ui/${file}`,
          type: "registry:ui",
        },
      ],
    }

    if (name === "icon") {
      item.files.push(
        {
          path: "src/icons/registry.json",
          type: "registry:file",
          target: "~/src/icons/registry.json",
        },
        {
          path: "src/icons/names.json",
          type: "registry:file",
          target: "~/src/icons/names.json",
        }
      )
      item.registryDependencies = [ghDep("utils")]
      item.dependencies = ["class-variance-authority"]
    } else {
      if (npmDeps.size) {
        item.dependencies = [...npmDeps].sort()
      }
      if (registryDependencies.length) {
        item.registryDependencies = [...new Set(registryDependencies)].sort()
      }
    }

    items.push(item)
  }

  // Ensure icon description from llms
  const iconItem = items.find((i) => i.name === "icon")
  if (iconItem && descriptions.get("icon")) {
    iconItem.description = descriptions.get("icon")
  }

  const registry = {
    $schema: SCHEMA,
    name: "befship-ui",
    homepage: "https://github.com/befship/ui",
    items,
  }

  const outPath = path.join(root, "registry.json")
  fs.writeFileSync(outPath, JSON.stringify(registry, null, 2) + "\n", "utf8")
  console.log(
    `Wrote ${outPath} (${items.length} items: foundations + ${files.length} UI)`
  )
}

main()
