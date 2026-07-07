import asyncio
import httpx
import os
import logging
import requests

from django.core.cache import cache
from django.http import JsonResponse
from hijri_converter import Gregorian


logger = logging.getLogger(__name__)


# ─────────────────────────────────────────────
# METAL RATES
# ─────────────────────────────────────────────

def get_metal_rates(request):
    rates = cache.get('metal_rates_cache')
    if rates:
        logger.info("Récupération des données depuis le cache")
        return JsonResponse(rates)

    try:
        api_key = os.getenv('GOLD_API_KEY')
        if not api_key:
            logger.error("GOLD_API_KEY manquante dans les variables d'environnement")
            return JsonResponse({'error': 'Clé API non configurée'}, status=500)

        headers = {'x-access-token': api_key}
        endpoints = {
            'gold': 'XAU/EUR',
            'silver': 'XAG/EUR',
        }

        rates = {}
        for key, endpoint in endpoints.items():
            resp = requests.get(
                f'https://www.goldapi.io/api/{endpoint}',
                headers=headers,
                timeout=10
            )
            if resp.status_code == 200:
                data = resp.json()
                rates[key] = data.get('price_gram_24k') or 0
            else:
                rates[key] = 0
                logger.warning(f"GoldAPI returned {resp.status_code} for {key}")

        cache.set('metal_rates_cache', rates, 86400)
        logger.info("Appel GoldAPI effectué et mis en cache")

    except requests.RequestException as e:
        logger.error(f"Erreur API GoldAPI: {e}")
        return JsonResponse({'error': 'Impossible de récupérer les prix'}, status=500)

    return JsonResponse(rates)


# ─────────────────────────────────────────────
# RAMADAN YEARS
# ─────────────────────────────────────────────

async def fetch_ramadan_year_async(client: httpx.AsyncClient, hijri_year: int):
    url = f"https://api.aladhan.com/v1/hToGCalendar/9/{hijri_year}"
    try:
        res = await client.get(url, timeout=10)
        res.raise_for_status()
        data = res.json()
        if "data" not in data or not data["data"]:
            return None
        ramadan_days = data["data"]
        return {
            "label": f"Ramadan {hijri_year} AH",
            "start": ramadan_days[0]["gregorian"]["date"],
            "end": ramadan_days[-1]["gregorian"]["date"],
        }
    except Exception as e:
        logger.error(f"Erreur fetch hijri {hijri_year}: {e}")
        return None


def get_ramadan_years(request):
    cache_key = 'zakat_years_cache'
    cached = cache.get(cache_key)
    if cached:
        logger.info("Récupération des années Ramadan depuis le cache")
        return JsonResponse(cached, safe=False)

    current_hijri_year = Gregorian.today().to_hijri().year
    start_hijri = current_hijri_year - 3 

    async def fetch_all():
        async with httpx.AsyncClient() as client:
            tasks = [
                fetch_ramadan_year_async(client, y)
                for y in range(start_hijri, current_hijri_year + 1)
            ]
            return await asyncio.gather(*tasks)

    results = [r for r in asyncio.run(fetch_all()) if r is not None]
    results.reverse()

    cache.set(cache_key, results, 86400)
    logger.info(f"{len(results)} années Ramadan calculées et mises en cache")

    return JsonResponse(results, safe=False)
