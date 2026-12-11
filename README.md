# Krillion Helper (free)
Upload index.html to a GitHub repo, then Settings -> Pages -> Deploy from branch (main, root).
Open the site on iPad and follow "How to add it on iPad" to install the bookmark.
On krillion.io (or a copycat): tap the bookmark.

How it finds rare answers:
1. The AI first lists the 12 most obvious answers (thrown away), then looks at under-covered sub-groups of the category.
2. Each candidate gets a rarity score (R) and a confidence score (C). Ranking = rarity + confidence, with a bonus when two AIs both give it.
3. Boost mode (default, checkbox in the panel): two AIs run at once and a third fact-checks the top picks (YES keeps, NO removes, UNSURE shows a ?).
4. "Dig deeper" asks for rarity 8+ only and skips answers already shown.
Tier chips are the AI's estimate, not real player data.

AI order (no keys needed): Puter (default, Claude, GPT, Gemini), Pollinations, Puter DeepSeek. The one that worked last goes first; a failed one goes last for 10 minutes.
Optional: add free Gemini and/or Groq keys on the site (stored only in your browser) and they are tried first. Re-copy the bookmark after saving keys.
overlay.js is the readable bookmark source (the page builds the bookmark from it).
