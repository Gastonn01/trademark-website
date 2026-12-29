import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..")
const blogDir = path.join(root, "app", "blog")
const outFile = path.join(root, "lib", "blog-article-slugs.generated.ts")

const slugs = fs
  .readdirSync(blogDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && !entry.name.startsWith("_") && !entry.name.startsWith("["))
  .filter((entry) => fs.existsSync(path.join(blogDir, entry.name, "page.tsx")))
  .map((entry) => entry.name)
  .sort((a, b) => a.localeCompare(b))

const contents = `/** Generated from app/blog directories that contain page.tsx. Do not edit by hand. */
export const BLOG_ARTICLE_SLUGS = new Set<string>([
${slugs.map((slug) => `  ${JSON.stringify(slug)},`).join("\n")}
])
`

fs.writeFileSync(outFile, contents)
console.log(`Wrote ${slugs.length} blog article slugs to lib/blog-article-slugs.generated.ts`)
