# website-tech-stack-detector-mcp

[![Glama](https://glama.ai/mcp/servers/Abdul-Basit-Zahid/website-tech-stack-detector-mcp/badges/score.svg)](https://glama.ai/mcp/servers/Abdul-Basit-Zahid/website-tech-stack-detector-mcp)

Looks for signs of a short list of common web technologies in a website's home page and response headers. A free, open-source MCP server for Claude Desktop, Cursor and other MCP clients.

Results come from the website at the time you ask. If it cannot be read, you get an error. No example data is substituted.

## Install

This package is **not on npm**. Do not use `npx website-tech-stack-detector-mcp`: a package of that name on npm would not be this project.

```bash
git clone https://github.com/Abdul-Basit-Zahid/website-tech-stack-detector-mcp.git
cd website-tech-stack-detector-mcp
npm install
npm run build
```

Then add it to your MCP client's config, using the full path to the folder:

```json
{
  "mcpServers": {
    "website-tech-stack-detector-mcp": {
      "command": "node",
      "args": ["/full/path/to/website-tech-stack-detector-mcp/dist/index.js"]
    }
  }
}
```

## Tools

| Tool | What it does | Inputs |
|---|---|---|
| `detect_tech_stack` | List technologies whose signs appear on a site's home page. Covers a small set and can miss or misread some. | `url` |
| `detect_ecommerce_platform` | Show shop-platform and payment signs found on the home page. | `url` |
| `detect_marketing_tools` | Show analytics, advertising, email and chat signs found on the home page. | `url` |

## Limits

- It obeys the site's robots.txt and identifies itself as an automated tool. A ruled-out page gives an error.
- A small set of signatures (about 30), far fewer than commercial detectors.
- Only the home page HTML and headers are checked. Scripts are not run.
- "Not found" does not mean the site does not use it. Detections are pattern matches and can be wrong.

## License

MIT © 2026 Abdul-Basit-Zahid. The license covers this code, not the data it reads.
