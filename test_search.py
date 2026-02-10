import asyncio
import httpx

async def main():
    try:
        url = "http://localhost:8000/api/v1/patents/search"
        params = {"q": "biometric sensor", "size": 3}
        print(f"Testing GET {url} with params {params}")
        
        async with httpx.AsyncClient() as client:
            response = await client.get(url, params=params)
            
            print(f"Status: {response.status_code}")
            if response.status_code == 200:
                data = response.json()
                print(f"Total: {data.get('total')}")
                print(f"Results: {len(data.get('results'))}")
                if data.get('results'):
                    print(f"First parsed result title: {data['results'][0].get('title')}")
            else:
                print(f"Error: {response.text}")

    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    asyncio.run(main())
