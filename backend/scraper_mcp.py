import asyncio
import httpx
from bs4 import BeautifulSoup
from mcp.server import Server
from mcp.types import Tool, TextContent, CallToolRequest

# Initialize the MCP Server
app = Server("WebScraperMCP")

@app.call_tool()
async def call_tool(name: str, arguments: dict) -> list[TextContent]:
    if name != "scrape_website":
        raise ValueError(f"Unknown tool: {name}")

    url = arguments.get("url")
    if not url:
        raise ValueError("URL argument is required")

    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(url, timeout=10.0)
            response.raise_for_status()
            
        soup = BeautifulSoup(response.text, 'html.parser')
        
        # Remove script and style elements
        for script_or_style in soup(["script", "style"]):
            script_or_style.extract()
            
        text = soup.get_text(separator=' ')
        # Clean up whitespace
        lines = (line.strip() for line in text.splitlines())
        chunks = (phrase.strip() for line in lines for phrase in line.split("  "))
        text = '\n'.join(chunk for chunk in chunks if chunk)
        
        return [TextContent(type="text", text=text[:10000])] # Limit to 10k chars
    except Exception as e:
        return [TextContent(type="text", text=f"Error scraping {url}: {str(e)}")]

@app.list_tools()
async def list_tools() -> list[Tool]:
    return [
        Tool(
            name="scrape_website",
            description="Fetches a website and returns its text content (useful for scraping)",
            inputSchema={
                "type": "object",
                "properties": {
                    "url": {
                        "type": "string",
                        "description": "The URL of the website to scrape",
                    }
                },
                "required": ["url"],
            }
        )
    ]

async def main():
    # Use standard stdio communication for the MCP server
    from mcp.server.stdio import stdio_server
    
    async with stdio_server() as (read_stream, write_stream):
        await app.run(
            read_stream,
            write_stream,
            app.create_initialization_options()
        )

if __name__ == "__main__":
    asyncio.run(main())
