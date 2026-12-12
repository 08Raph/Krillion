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

Usage switch (in the panel on Krillion): Low = 1 AI, no fact-check. Medium (default) = 2 AIs + 1 fact-check. High = 3 AIs + 2 fact-checks.
Ranking uses expected value: (confidence squared) x rarity, so a certain, fairly rare answer beats a rare guess.

AI order (best first): Gemini 2.5 Flash, Groq Llama 70B, Cerebras GPT-OSS 120B, Groq GPT-OSS 120B, OpenRouter free models, Gemini Flash-Lite, Groq Qwen, Pollinations, smaller Groq/Cerebras models, then Puter last.
Keys (all optional, free): 3 Groq slots, 2 Gemini slots, 1 Cerebras, 1 OpenRouter. They are stored only in your browser. Re-copy the bookmark after saving keys. "Test my keys" on the site checks each one.
Auto-switch: a rate-limited model is skipped for a bit, a rejected key for 6 hours, a model that no longer exists for a day, and Puter for 12 hours after it runs out of credits. The status line shows what was skipped.
Puter can be turned off with the checkbox in the panel (off by default when you have keys).
overlay.js is the readable bookmark source (the page builds the bookmark from it).
Rare focus: the AI is told to skip the 20 most common answers and only offer deep cuts (rarity 7+); ranking weights rarity heavily but still needs high confidence. Dig deeper asks for 9+.
Think time: slider in the panel, 2 to 10 seconds (default 5). It sets reasoning effort, Gemini thinking budget and the time limit of each call. Puter is capped at 8s.
Extra quality steps: each AI runs at a slightly different temperature, a model's COMMON list also removes answers other models added, and if fewer than 3 good answers survive it automatically digs deeper once.
Niche focus: the AI lists 25 common answers, splits the category into sub-groups, and only picks from the sub-groups the common answers miss. Answers with rarity under 7 are dropped, and fact-checkers flag any that are still common.

Reliability fixes (v2): smaller max_tokens so Groq's per-minute token reservation stops causing false "rate limited"; short automatic retry on 429/network/empty replies; Gemini 3.x models added (2.5 is limited to older keys) and a 403/404 now skips only that model, not the whole key; benches are minutes not hours and are cleared automatically when every AI is benched; one automatic retry before showing an error plus a "Try again" button; 1+ readable answers are accepted; "8/10" style scores parse; the prompt must stay the same for two checks before asking (no cancelled requests). After updating, re-copy the bookmark.

Speed (v3): fastest AIs first (Groq Llama 70B, Cerebras), shorter prompt/output (12 common, 8 candidates, 6-word proofs), lower Gemini thinking, default think 5s, timeout think+7s, only quick rate limits are retried, second round only if fewer than 2 answers.
