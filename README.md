# website-tech-stack-detector-mcp

[![smithery badge](https://smithery.ai/badge/website-tech-stack-detector-mcp)](https://smithery.ai/server/website-tech-stack-detector-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![MCP](https://img.shields.io/badge/MCP-1.6.0-green.svg)](https://modelcontextprotocol.io/)

Website Technology Stack Detector MCP Server for Claude & Cursor. Detect CMS, frameworks, e-commerce, and analytics. Built for **Claude Desktop**, **Cursor IDE**, **Windsurf**, and **Cline**.

---

## ⚡ Quick Start

### 1. Claude Desktop Setup
Add the following to your `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "website-tech-stack-detector-mcp": {
      "command": "npx",
      "args": ["-y", "website-tech-stack-detector-mcp"]
    }
  }
}
```

### 2. Cursor IDE Setup
Navigate to **Cursor Settings** > **Features** > **MCP Servers** > **Add New MCP Server**:
- **Name**: `website-tech-stack-detector-mcp`
- **Type**: `command`
- **Command**: `npx -y website-tech-stack-detector-mcp`

---

## 🛠️ Available MCP Tools

| Tool | Description | Key Parameters |
|---|---|---|
| `detect_tech_stack` | Analyze any website domain to identify frontend frameworks, backend technologies, CMS, and analytics. | `url` |
| `detect_ecommerce_platform` | Identify if a site runs on Shopify, WooCommerce, Magento, BigCommerce, or custom cart. | `url` |
| `detect_marketing_tools` | Detect marketing automation, CRM widgets, pixels, and tracking tags. | `url` |


---

## 🚀 Cloud Scaling & Enterprise Usage

Need automated cloud scheduling, bulk processing, or webhook integration?
Use the companion Apify Actor:
👉 **[website-tech-stack-detector-mcp on Apify](https://apify.com/abzalp/website-tech-stack-detector)**

---

## 📄 License
MIT © 2026 Abdul-Basit-Zahid
