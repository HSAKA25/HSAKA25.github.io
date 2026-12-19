# Assistant proxy (Cloudflare Worker)

The website cannot keep a secret, so this small Worker holds the Gemini API key and talks to Gemini for it. The facts it answers from are in `../data/portfolio-facts.json` and are bundled when you deploy.

## Before you start

- Create a Gemini API key in Google AI Studio. **Never put it in a file in this repository or paste it into a chat.**
- Create a free Cloudflare account.
- Read the Gemini API terms. On the free tier Google may use and human-review what visitors type, and visitors from the EEA, UK and Switzerland may only be served with billing enabled. The Worker therefore sends those visitors to Basic mode until you set `PAID_TIER = "true"` in `wrangler.toml`.

## Deploy (run these yourself)

```sh
npm i -g wrangler
wrangler login
cd worker
wrangler secret put GEMINI_API_KEY    # paste the key only at this prompt
wrangler deploy
```

If `secret put` asks to create the Worker first, answer yes. `deploy` prints a URL like `https://portfolio-ask.<your-subdomain>.workers.dev`. Paste that URL into `ASK_PROXY_URL` near the top of `ask.js`, then commit and publish the site.

## Test with curl

Replace `URL` with your Worker URL.

```sh
# Should return {"answer":"..."}
curl -i -X POST URL -H "Origin: https://hsaka25.github.io" -H "Content-Type: application/json" \
  -d '{"question":"What has Akash built?"}'

# Should be 403: another website
curl -i -X POST URL -H "Origin: https://example.com" -H "Content-Type: application/json" -d '{"question":"hi"}'

# Should be 405: not a POST
curl -i URL -H "Origin: https://hsaka25.github.io"

# Should be 400: longer than 500 characters
curl -i -X POST URL -H "Origin: https://hsaka25.github.io" -H "Content-Type: application/json" \
  -d "{\"question\":\"$(printf 'a%.0s' $(seq 1 501))\"}"
```

Then run the full question set against it, from the repository root:

```sh
ASK_WORKER_URL=URL node scripts/eval-assistant.mjs
```

## Test on your computer

```sh
cd worker
printf 'GEMINI_API_KEY=' > .dev.vars      # then open .dev.vars and add the key; git ignores this file
wrangler dev                              # serves http://127.0.0.1:8787
```

In another terminal run `python3 -m http.server 8000` from the repository root, set `ASK_PROXY_URL` to `http://127.0.0.1:8787` for the test only, and open `http://localhost:8000`.

## Request and response

`POST` with JSON `{"question": "...", "history": [{"role": "user" | "assistant", "text": "..."}], "mode": "ask" | "match"}`. Only the last 4 history entries are used. The reply is `{"answer": "..."}`, or `{"error": "<code>"}` with status 400, 403, 405, 413, 415, 429, 451, 500 or 502. On any error the website answers in Basic mode.

## Limits

| Limit | Value | Where |
|---|---|---|
| Per IP, per minute | 10 | Rate limiting binding (approximate, counted per Cloudflare location) |
| Per IP, per day (UTC) | 40 | Durable Object |
| All visitors, per day (UTC) | 300 | Durable Object |

The `Origin` check stops other websites from using your Worker from a browser. It cannot stop a script that fakes the header, which is why the limits exist. Also set a quota or budget on the Gemini side.

Cloudflare's documentation does not say whether the rate limiting binding is included in the free plan. If `wrangler deploy` rejects `[[ratelimits]]`, do not just delete it: the Worker refuses all requests without it. Ask for it to be replaced with a Durable Object counter.
