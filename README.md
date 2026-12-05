# `tibia-json`

This repository tracks the following upstream TibiaWiki pages that produce JSON in hacky ways:

- [`https://tibia.fandom.com/wiki/User:Mathias/test/achievementsjson`](https://tibia.fandom.com/wiki/User:Mathias/test/achievementsjson)
- [`https://tibia.fandom.com/wiki/User:Mathias/test/bestiaryjson`](https://tibia.fandom.com/wiki/User:Mathias/test/bestiaryjson)
- [`https://tibia.fandom.com/wiki/User:Mathias/test/bosstiaryjson`](https://tibia.fandom.com/wiki/User:Mathias/test/bosstiaryjson)
- [`https://tibia.fandom.com/wiki/User:Mathias/test/soulcoresjson`](https://tibia.fandom.com/wiki/User:Mathias/test/soulcoresjson)

The JSON isn’t exactly nicely formatted, but it’s what the wiki can output without much hassle. The idea is that scripts can use the data to massage it into whatever format they need.

## Update the data

This repository ~~and its GitHub Action~~ collect the latest snapshots of these data sets.

Unfortunately, ever since TibiaWiki enabled Cloudflare, the automated GitHub Action no longer works. Instead, `fetch.mjs` uses [Chrome’s remote debugging auto-connect feature](https://developer.chrome.com/blog/chrome-devtools-mcp-debug-your-browser-session) to connect to your active Chrome session. The update process is as follows:

1. In Chrome (version 144 or later), enable remote debugging at `chrome://inspect/#remote-debugging`.
2. Run `npm run build` and allow the remote debugging connection when Chrome prompts. (Set `CHROME_CHANNEL` to `chrome-beta`, `chrome-dev`, or `chrome-canary` if you use a non-stable Chrome channel.)
3. Commit and push the changes.
