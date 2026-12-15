# Submission notes — VeilPay (AnomaPay track, BNB Chain Privacy Hackathon)

**Status (2026-12-15): working entry built, browser-tested 29/29, repo public and
app deployed. NOT yet submitted to HackQuest. Nothing has been registered,
posted, or uploaded to HackQuest or X.**

- **Codebase:** <https://github.com/guo256330-bit/veilpay> (public, main branch
  commit `c8e8d5847aae972fcce00b095813e5cd5486261b`)
- **App website:** <https://guo256330-bit.github.io/veilpay/> (GitHub Pages,
  `gh-pages` branch, status "built", verified HTTP 200 + assets serving)

## What exists now

- Working demo app in `app/` (static HTML/CSS/JS, no dependencies). Re-tested end
  to end in headless Chromium on 2026-12-15 after fixes: **29/29 checks passed**
  (shield → private send → persona switch → unshield → public comparison →
  payment-link create / self-claim blocked / claim as Maya → validation). See
  README.md "Testing". Screenshots in `screenshots/`.
- `README.md` with the concept, the privacy model with sources, run instructions,
  and honest limitations.

## Hackathon facts (verified 2026-12-15)

- Event: BNB Chain Privacy Hackathon, online, Dec 15, 2026 12:00 UTC – Jan 15, 2027 23:59 UTC.
  Judging ends Jan 22, 2027. $65,000 total base prizes across 9 tracks.
- Track: **AnomaPay — "Onchain Privacy Made Easy", $10,000.** Challenge (per BNB Chain blog):
  *"Use AnomaPay to make onchain privacy easier to use or understand. Technical builds,
  LLM-assisted projects and non-code entries are welcome."*
- HackQuest event page: <https://www.hackquest.io/hackathons/BNB-Privacy-Hackathon>
  — "Every HackQuest submission must include all four links below, along with any
  requirements for the selected track": project codebase, app website, X post
  introducing the product, video pitch.
- Announcement: <https://www.bnbchain.org/en/blog/introducing-the-bnb-chain-privacy-hackathon-with-65-000-in-base-prizes>
- AnomaPay docs: <https://docs.anoma.net/anoma-pay-introduction>,
  <https://docs.anoma.net/anoma-pay-privacy-guarantees>, <https://docs.anoma.net/transfers>
  (live on BNB Smart Chain; app at <https://anomapay.app/>).

## Still missing for submission

| # | Item | Owner | Notes |
|---|------|-------|-------|
| 1 | **GitHub repo** (public) with this code | ✅ DONE 2026-12-15 | <https://github.com/guo256330-bit/veilpay> — `app/`, `README.md`, `SUBMISSION-NOTES.md`, `LICENSE`, `screenshots/`. Main commit `c8e8d5847aae972fcce00b095813e5cd5486261b`. |
| 2 | **App website** (deployed, public URL) | ✅ DONE 2026-12-15 | <https://guo256330-bit.github.io/veilpay/> — GitHub Pages from `gh-pages` branch (commit `2797bd69d828be912a003f1a0adb9e50f918b1c8`), status "built", verified live. |
| 3 | **HackQuest registration** + track selection | **kai** (account) | Register at the HackQuest page above, pick the AnomaPay track. Needs kai's HackQuest account; do not create accounts for kai. |
| 4 | **X post introducing the product** | **kai** (needs his X account) | Draft the post text now; kai posts it from his own X account. No X account was created by the agent. |
| 5 | **Video pitch** | Maren can record the screen; kai decides | Screen-record the 60–90s demo flow in the outline below against the live URL. Real recording of the real demo, narrated or captioned. No AI-video shortcut claimed. **No rule found stating the pitch must show a human on camera** — the BNB blog and HackQuest page only say "a video pitch" is required; the outline below works as a narrated screen recording, and kai can add a face intro if he wants. |
| 6 | Submit the four links on HackQuest | kai (final click) | Deadline **Jan 15, 2027 23:59 UTC** (Jan 16, 07:59 Beijing). |

## Optional upgrades before submission (nice, not required)

- **Real AnomaPay integration:** NOT done — blocked, not just deferred. Two
  blockers: (1) the sandbox cannot reach the BSC testnet RPC at all (outbound
  POST to the testnet seed is policy-blocked; the app's own live check fails
  the same way), so no testnet deployment or faucet use is possible from here;
  (2) the AnomaPay SDK's proving backend/indexer needs credentials from Heliax
  ("contact Heliax for credentials" in the docs), which is a human step. The
  simulation remains the entry; it is honest about that everywhere.
- **Deploy first, then record the video** against the live URL (judges click the link). ✅ Deployed — record against <https://guo256330-bit.github.io/veilpay/>.
- **X post draft** (for kai to post, with the live link):

> Your salary shouldn't be public. 🔒
>
> VeilPay is a 3-minute interactive demo of shielded payments on BNB Chain — shield, send privately, and see exactly what the chain can (and can't) see.
>
> Built for the AnomaPay track of the @BNBCHAIN Privacy Hackathon.
> 👉 https://guo256330-bit.github.io/veilpay/
>
> #BNBChain #AnomaPay #Privacy

## Video pitch outline (60–90 seconds, screen recording of the live site)

Record against <https://guo256330-bit.github.io/veilpay/> — no AI video, no
face on camera needed unless the judges want it; the pitch is a narrated
screen recording. Script:
1. (0–10s) Hook: "On a public chain, anyone can see your salary. Watch what a shielded payment hides." Show the hero.
2. (10–30s) Click **Shield USDC** (100) — point at the explorer: deposit is VISIBLE, owner inside the pool HIDDEN.
3. (30–50s) Click **Send privately** (25 to Maya) — explorer shows sender, receiver and amount all HIDDEN. Switch to Maya: her shielded balance rose, with no public link.
4. (50–65s) Click **Compare: send publicly** — same 25 USDC, everything leaks. "That's the difference."
5. (65–80s) Create a shielded payment link, switch to Maya, claim it. Close on the Learn table: what stays private, what doesn't — "privacy ends at the pool's edge, and VeilPay shows you exactly where."
6. End card: VeilPay · AnomaPay track · BNB Chain Privacy Hackathon · link on screen.

## What kai would need to do personally

1. Register on HackQuest and select the AnomaPay track (his account).
2. Post the X introduction from his X account (or approve the draft text).
3. Possibly: testnet faucet human verification, if we pursue the real-integration
   upgrade. Nothing else — no money, no mainnet, no private keys, no real-name
   verification is involved in this entry.
