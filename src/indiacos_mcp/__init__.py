"""Starter helper for the hosted IndiaCos MCP server."""

MCP_URL = "https://indiacos.com/mcp"
DOCS = "https://indiacos.com/api"


def main() -> None:
    print("IndiaCos is a hosted MCP server.")
    print("Add this URL in Claude, ChatGPT, Cursor or any Streamable HTTP client:")
    print(MCP_URL)
    print("Docs:", DOCS)


if __name__ == "__main__":
    main()
