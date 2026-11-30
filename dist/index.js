#!/usr/bin/env node
import { serve } from './kit.js';
import { detectWebsiteTechStack } from './detector.js';
const tools = [
    {
        "name": "detect_tech_stack",
        "description": "List technologies whose signs appear on a site's home page. Covers a small set and can miss or misread some.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "url": {
                    "type": "string",
                    "description": "Website URL or domain."
                }
            },
            "required": [
                "url"
            ]
        }
    },
    {
        "name": "detect_ecommerce_platform",
        "description": "Show shop-platform and payment signs found on the home page.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "url": {
                    "type": "string",
                    "description": "Website URL or domain."
                }
            },
            "required": [
                "url"
            ]
        }
    },
    {
        "name": "detect_marketing_tools",
        "description": "Show analytics, advertising, email and chat signs found on the home page.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "url": {
                    "type": "string",
                    "description": "Website URL or domain."
                }
            },
            "required": [
                "url"
            ]
        }
    }
];
async function handle(tool, args) {
    const found = await detectWebsiteTechStack(String(args.url));
    if (!found.success)
        return found;
    const note = 'Pattern matches on the home page only. Something not listed may still be in use.';
    if (tool === 'detect_tech_stack')
        return { success: true, website: found.websiteUrl, technologies: found.technologies, note };
    const wanted = tool === 'detect_ecommerce_platform' ? /commerce|payment/i : /analytics|advertising|marketing|chat|session|customer|tag/i;
    return { success: true, website: found.websiteUrl, matches: found.technologies.filter((t) => wanted.test(t.category)), note };
}
await serve('website-tech-stack-detector-mcp', '2.0.0', tools, handle);
