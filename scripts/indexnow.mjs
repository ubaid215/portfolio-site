// scripts/indexnow.mjs
// Tells Bing (and Yandex, Seznam, Naver) that pages changed, so they recrawl in
// minutes instead of days. Bing's index feeds ChatGPT search and Microsoft
// Copilot, so this is the fastest way to get updated pages in front of them.
// Google does not use IndexNow; it reads the sitemap submitted in Search Console.
//
// Run after a deploy goes live:
//   npm run indexnow                 submit every URL in the live sitemap
//   npm run indexnow -- /restaurants /work/restaurant-pos   submit only these paths
//
// The key is public by design: Bing checks it at https://<host>/<key>.txt.

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://ubaiddev.digital").replace(/\/+$/, "")
const KEY = "ab734e53cb943f9e5e2852ae424976db"

async function urlsFromSitemap() {
  const res = await fetch(`${SITE}/sitemap.xml`)
  if (!res.ok) throw new Error(`sitemap.xml returned ${res.status}`)
  const xml = await res.text()
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])
}

async function main() {
  const keyCheck = await fetch(`${SITE}/${KEY}.txt`)
  if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) {
    throw new Error(`Key file ${SITE}/${KEY}.txt is not live yet. Deploy first, then run this again.`)
  }

  const paths = process.argv.slice(2)
  const urlList = paths.length ? paths.map((path) => `${SITE}${path.startsWith("/") ? path : `/${path}`}`) : await urlsFromSitemap()

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
  })

  // 200 = accepted, 202 = accepted and the key is still being verified.
  if (res.status !== 200 && res.status !== 202) {
    throw new Error(`IndexNow returned ${res.status}: ${await res.text()}`)
  }
  console.log(`IndexNow accepted ${urlList.length} URL(s) (HTTP ${res.status}).`)
}

// Set the exit code instead of calling process.exit(): exiting while fetch's
// sockets are still closing crashes Node on Windows (libuv UV_HANDLE_CLOSING).
main().catch((error) => {
  console.error(error.message)
  process.exitCode = 1
})
