import asyncio
import httpx
from app.services import lens_service, ai_service

async def main():
    try:
        query = "Un dispositivo portátil que utiliza sensores biométricos para monitorear la salud cardíaca en tiempo real mediante inteligencia artificial"
        print(f"Testing with query: {query}")
        
        # 1. Search
        print("1. Searching Lens.org...")
        raw_results = await lens_service.search_patents(query, size=3)
        patents, total = lens_service.parse_patent_results(raw_results)
        print(f"   Found {total} patents. Retrieved {len(patents)}.")
        
        # 2. Analyze
        print("2. Analyzing with AI...")
        analysis = await ai_service.analyze_patent_risk(query, patents)
        
        print("\n--- Risk Analysis ---")
        print(f"Risk Level: {analysis.get('risk_level')}")
        print(f"Explanation: {analysis.get('explanation')}")
        print("\n--- Summaries ---")
        for p in analysis.get('patent_summaries', []):
            print(f"- {p.get('lens_id')}: {p.get('summary')}")

    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    asyncio.run(main())
