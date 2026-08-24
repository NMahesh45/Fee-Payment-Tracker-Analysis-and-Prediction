import { readFile } from "node:fs/promises"
import { join } from "node:path"

// Serve the original FeeLedger HTML file verbatim at the site root.
// The HTML is kept byte-for-byte unchanged in content/index.html.
export const dynamic = "force-static"

export async function GET() {
  const html = await readFile(join(process.cwd(), "content", "index.html"), "utf-8")
  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
    },
  })
}
