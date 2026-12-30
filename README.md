# IndiaCos MCP

Official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

- MCP URL: `https://indiacos.com/mcp`
- Transport: Streamable HTTP
- Auth: OAuth or Bearer API key. Rs 50 free credit, then Rs 0.40 per successful call.
- Docs: https://indiacos.com/api
- Guide: https://indiacos.com/llms.txt
- OpenAPI / API: https://indiacos.com/api/v1/openapi.json
- Live version: 2.1.0

## Connect

```json
{
  "mcpServers": {
    "indiacos": {
      "url": "https://indiacos.com/mcp"
    }
  }
}
```

Claude Code:

```bash
claude mcp add --transport http indiacos https://indiacos.com/mcp
```

## What it does

MCP for Indian companies, LLPs, GST, PAN, directors, court cases, trade marks and patents: 33.2 lakh companies, 93.1 lakh GST registrations. 32 tools, v2.1.0. Rs 0.40 a call.

This repository is a listing and starter wrapper. The server itself runs at the URL above.

## Registry

Official MCP Registry name: `com.indiacos/mcp`
