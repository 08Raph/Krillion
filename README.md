# Krillion Helper (free, v4)
Upload index.html (and overlay.js, README.md) to a GitHub repo, then Settings -> Pages -> Deploy from branch (main, root).
Open the site on iPad, tap "Copy bookmark code" (or "Copy no-login bookmark"), and follow "How to add it on iPad".
On krillion.io (or a copycat): tap the bookmark. Tap the bookmark again to close it.

## What is new in v4
1. **Web search for answers.** For every prompt it looks for answer sheets that list it (thewordfinder.com for today, yesterday and the latest dive, beebom.com, plus a DuckDuckGo/Bing search for "krillion <prompt> one in a krillion answer"). Answers found there are shown first with their real tier (One in a Krillion, Deep Cut, Rare) and a 🌐 chip. Plankton, Schooler and Too Clever answers on those sheets are treated as common and never suggested. It also reads the top Wikipedia results as notes for the AI.
2. **Uses the website you are on.** It reads hints shown on the page (first letter, "5 letters", "two words", "avoid ...") and any list on the page whose heading matches the prompt. Hints and related text go to the AI; related lists show as tap-to-fill chips under the answers ("On this page"). Turn it off with the checkbox in the settings.
3. **No-login mode.** Source switch in the panel (gear icon): Auto = your keys, then free no-login AI. No login = no keys and no accounts (web search + Pollinations, which needs no key). Keys = only your keys (plus Puter if allowed). Web only = no AI at all. The site also has a separate "Copy no-login bookmark" with no keys inside, safe to share.
4. **Better AI prompt.** It now describes how Krillion really scores (answer sheet built from dictionaries and encyclopedias, rarity = unfamiliarity, "Too Clever" trap) so it avoids famous "obscure" picks and invented answers.
5. **No-AI fallback.** If no AI answers and no answer site lists the prompt, it picks lesser-known entries (shorter articles) from the best matching Wikipedia "List of ..." page and labels them as unchecked guesses.
6. **Cleaner panel.** Settings are behind the gear, a refresh button re-runs the search, cached answers last 6 hours, and the panel remembers where you dragged it.
7. **Try it on the site.** Paste a prompt in "Try it here" and tap "Find answers here" to run the helper without the bookmark.
8. Puter is now off by default everywhere because it needs a Puter login (tick it in the settings to allow it).

## Things to know
- The game page cannot read other websites directly, so web search goes through public relay sites (allorigins.win, corsproxy.io, codetabs.com). The prompt text and the answer-site pages pass through them. Turn web search off in the settings if you do not want that. If all relays are down you just get the AI answers.
- Pollinations (the no-key AI) may rate limit or start asking for a key. Then it is skipped automatically and web answers still show.
- Answer sites only have a prompt once someone has published it, so a brand new prompt may find nothing online; the AI picks still appear.
- The bookmark code is about 52 KB. If your device refuses to paste it, use "Try it here" on the site instead.
- index.html contains a minified copy of overlay.js. overlay.js is the readable source; if you edit it, the minified copy in index.html needs rebuilding.

## How the AI finds rare answers (unchanged core)
1. The AI first lists the 12 most obvious answers (thrown away), then looks at under-covered sub-groups of the category.
2. Each candidate gets a rarity score (R) and a confidence score (C). Ranking = (confidence squared) x rarity, plus bonuses when two AIs agree or a fact-checker says YES. Web-found answers rank by their real tier.
3. Usage switch: Low = 1 AI, no fact-check. Medium (default) = 2 AIs + 1 fact-check. High = 3 AIs + 2 fact-checks. No-login mode runs one AI.
4. "Dig deeper" asks for rarity 9+ only and skips answers already shown. If fewer than 2 good answers survive it digs deeper once automatically.
5. Tier chips on AI answers are estimates (marked with ?), not real player data. Chips with 🌐 come from a real answer sheet.

## AI order (best first, only those you have keys for)
Groq Llama 70B, Cerebras GPT-OSS 120B, Gemini 3.8 / 2.5 Flash, Groq GPT-OSS 120B, OpenRouter free models, Gemini Flash-Lite, Groq Qwen, Pollinations (no key), smaller Groq/Cerebras models, then Puter (only if you tick it).
Keys (all optional, free): 3 Groq slots, 2 Gemini slots, 1 Cerebras, 1 OpenRouter. Stored only in your browser; re-copy the bookmark after saving keys. "Test my keys" on the site checks each one.
Auto-switch: a rate-limited model is skipped for a bit, a rejected key for 30 minutes, a model that no longer exists for a day. The status line shows what was skipped.
Think time slider: 2 to 10 seconds (default 5) sets reasoning effort, Gemini thinking budget and the time limit of each call.
