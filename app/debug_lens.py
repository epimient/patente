import json
import asyncio
from app.services import lens_service

async def main():
    try:
        print("Searching for patents...")
        # Simple query
        results = await lens_service.search_patents("biometric sensor", size=1)
        print("Success!")
        if "data" in results and results["data"]:
            patents, total = lens_service.parse_patent_results(results)
            print(f"Total found: {total}")
            print(json.dumps(patents[0], indent=2))
        else:
            print("No data found")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    asyncio.run(main())
