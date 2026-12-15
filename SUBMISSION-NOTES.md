# Submission notes — VeilPay (AnomaPay track, BNB Chain Privacy Hackathon)

**Status (2026-12-15): working draft built and browser-tested. NOT yet submitted.
Nothing here has been registered, posted, or uploaded anywhere.**

## What exists now

- Working demo app in `app/` (static HTML/CSS/JS, no dependencies). Tested end to end
  in headless Chromium: shield → private send → unshield → public comparison →
  shielded payment link create/claim → validation. See README.md "Testing".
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
| 1 | **GitHub repo** (public) with this code | Maren (can do) | Create `guo256330-bit/veilpay` (or similar), push `app/`, `README.md`, `SUBMISSION-NOTES.md`, MIT LICENSE. |
| 2 | **App website** (deployed, public URL) | Maren (can do) | Deploy `app/` to GitHub Pages / Netlify / Vercel — static only, no backend needed. |
| 3 | **HackQuest registration** + track selection | **kai** (account) | Register at the HackQuest page above, pick the AnomaPay track. Needs kai's HackQuest account; do not create accounts for kai. |
| 4 | **X post introducing the product** | **kai** (needs his X account) | Draft the post text now; kai posts it from his own X account. No X account was created by the agent. |
| 5 | **Video pitch** | Maren can record the screen; kai decides | Screen-record the 60-second demo flow (see README), add a short voiceover or captions. ~1–3 min. No AI-video shortcut claimed — it is a real recording of the real demo. |
| 6 | Submit the four links on HackQuest | kai (final click) | Deadline **Jan 15, 2027 23:59 UTC** (Jan 16, 07:59 Beijing). |

## Optional upgrades before submission (nice, not required)

- **Real AnomaPay integration:** wire the demo to the live AnomaPay SDK
  (`@anomaorg/anoma-app-sdk`, Mint/Transfer/Burn via `TransferBuilder` + proving
  backend) on BSC testnet, so at least the Shield step is a real shielded deposit.
  Needs BSC testnet faucet funds (tBNB); if the faucet needs human verification,
  that step needs kai. Keep the simulation as a fallback mode.
- **Deploy first, then record the video** against the live URL (judges click the link).
- **X post draft** (for kai to post): "Your salary shouldn't be public. VeilPay is a
  3-minute interactive demo of shielded payments on BNB Chain — shield, send privately,
  and see exactly what the chain can (and can't) see. Built for the AnomaPay track of
  the @BNBCHAIN Privacy Hackathon. [link] #BNBChain #AnomaPay" — adapt freely.

## What kai would need to do personally

1. Register on HackQuest and select the AnomaPay track (his account).
2. Post the X introduction from his X account (or approve the draft text).
3. Possibly: testnet faucet human verification, if we pursue the real-integration
   upgrade. Nothing else — no money, no mainnet, no private keys, no real-name
   verification is involved in this entry.
