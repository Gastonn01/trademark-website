import { execFileSync } from "child_process"
import fs from "fs"

const DATE_PATTERNS = [
  /dateModified=["'](\d{4}-\d{2}-\d{2})["']/,
  /datePublished=["'](\d{4}-\d{2}-\d{2})["']/,
]

function fromSource(filePath: string): Date | null {
  try {
    const source = fs.readFileSync(filePath, "utf8")
    for (const pattern of DATE_PATTERNS) {
      const match = source.match(pattern)
      if (match?.[1]) return new Date(`${match[1]}T00:00:00Z`)
    }
  } catch {
    return null
  }
  return null
}

function fromGit(filePath: string): Date | null {
  try {
    const iso = execFileSync("git", ["log", "-1", "--format=%cI", "--", filePath], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim()
    if (iso) return new Date(iso)
  } catch {
    return null
  }
  return null
}

function fromMtime(filePath: string): Date | null {
  try {
    return fs.statSync(filePath).mtime
  } catch {
    return null
  }
}

/** Prefer article dates, then git history, then filesystem mtime. */
export function lastModifiedForFile(filePath: string): Date {
  return fromSource(filePath) ?? fromGit(filePath) ?? fromMtime(filePath) ?? new Date("2026-11-09T00:00:00Z")
}
