// Cloudflare Worker. Configura COUNTRY_API_KEY como secreto del Worker.
const origin = "https://ijs09-dev.github.io"

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url)
    if (request.headers.get("Origin") !== origin) return new Response(null, { status: 403 })
    const headers = { "Access-Control-Allow-Origin": origin, "Content-Type": "application/json" }
    const error = status => new Response("{}", { status, headers })
    if (request.method !== "GET" || url.pathname !== "/api/countries") return error(404)
    const offset = url.searchParams.get("offset")
    if (url.searchParams.get("limit") !== "100" || !["0", "100", "200", "300"].includes(offset)) return error(400)
    if (!env.COUNTRY_API_KEY) return error(503)

    const query = "?limit=100&offset=" + offset
    const key = new Request(url.origin + url.pathname + query)
    const cache = caches.default
    const cached = await cache.match(key)
    if (cached) return cached
    const upstream = await fetch("https://api.restcountries.com/countries/v5" + query, {
      headers: { Authorization: "Bearer " + env.COUNTRY_API_KEY },
      redirect: "error"
    })
    if (!upstream.ok) return error(upstream.status)
    const response = new Response(upstream.body, {
      headers: { ...headers, "Cache-Control": "public, max-age=3600" }
    })
    ctx.waitUntil(cache.put(key, response.clone()))
    return response
  }
}
