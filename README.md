# VeilPay — Private payments on BNB Chain, explained

**Track:** AnomaPay — "Onchain Privacy Made Easy" · **Event:** BNB Chain Privacy Hackathon
(Dec 15, 2026 – Jan 15, 2027) · **Prize pool (track):** $10,000
**Author:** Kaiquan Chang (solo, AI-assisted) · **License:** MIT

**Live demo:** <https://guo256330-bit.github.io/veilpay/> ·
**Code:** <https://github.com/guo256330-bit/veilpay>

## What it is

VeilPay is a hands-on web demo that teaches a non-technical person how shielded
payments work on BNB Chain, using AnomaPay's documented model. Instead of a wall of
text about zero-knowledge proofs, the visitor *does* the flow:

1. **Shield (Mint)** — move play-USDC from a public wallet into the shielded pool.
2. **Send privately (Transfer)** — pay another demo person from inside the pool.
3. **Unshield (Burn)** — withdraw back to a public address.
4. **Shielded payment link** — create a claimable private payment (inspired by
   AnomaPay's Shielded Red Envelopes on BNB Chain); whoever opens the link claims it.
5. **"What the public sees" explorer** — every action is logged the way a block
   explorer would record it, with each field tagged **VISIBLE** or **HIDDEN**, plus a
   one-click comparison that sends the same payment *publicly* so the leak is obvious.
6. **Learn section** — the honest hidden-vs-visible table, straight from AnomaPay's
   Privacy Guarantees page, including the caveats (deposits/withdrawals are visible;
   the proving service sees witness data).

The AnomaPay track explicitly welcomes "technical builds, LLM-assisted projects and
non-code entries" whose goal is to make onchain privacy *easier to use or understand*.
VeilPay is the "understand" half: an interactive explainer that a newcomer can finish
in three minutes and walk away actually knowing what a shielded pool hides.

## How the privacy works (per AnomaPay's docs)

AnomaPay is a privacy-preserving payments network built on the Anoma Resource Machine.
Tokens are deposited into a **shielded pool** controlled by the Anoma Protocol Adapter
smart contract (deployed on BNB Smart Chain, Ethereum, Arbitrum, Monad and Stable).
Inside the pool, transfers are authorised by zero-knowledge proofs instead of by
revealing who pays whom. The pool's *total* balance is public; who owns what inside
it is private, known only to each holder. No bridging to a separate privacy chain is
needed, and gas can be paid in the token being spent.

| Fact | Public payment | Shielded (AnomaPay) |
|---|---|---|
| Who sent it | Visible | Hidden — the chain sees the Protocol Adapter, not you |
| Who received it | Visible | Hidden — known only to the sender |
| How much | Visible | Hidden — encrypted in Resource Machine state |
| Your balance | Visible | Hidden — only the pool total is public |
| Deposit into the pool | — | Visible — your address + amount going in |
| Withdrawal from the pool | — | Visible — address + amount coming out |
| Proof-generation service | — | Partial — sees witness data for that tx; cannot move funds |

Sources: <https://docs.anoma.net/anoma-pay-introduction>,
<https://docs.anoma.net/anoma-pay-privacy-guarantees>,
<https://docs.anoma.net/transfers>, <https://anomapay.app/>

## How to run the demo

No build step, no dependencies, no wallet, no keys, no real money.

```bash
cd app
python3 -m http.server 8000
# open http://localhost:8000/
```

Or open `app/index.html` directly in a browser. State is kept in `localStorage`;
"Reset demo" clears it.

## How to demo it (60 seconds)

1. Click **Shield USDC** (default 100) — watch the explorer: the deposit is public.
2. Click **Send privately** (default 25 to Maya) — watch the explorer: sender,
   receiver and amount are all HIDDEN.
3. Click **Compare: send 25 USDC publicly instead** — same payment, everything leaks.
4. Switch to **Maya** — her shielded balance went up, with no public link to you.
5. Create a **shielded payment link**, open it, claim it as Maya.

## Honest limitations — what is real vs simulated

- **Simulated:** the ledger, balances, wallets, "proof generation" progress bar, and
  the payment links all run locally in the browser. No real zero-knowledge proofs are
  generated, no transaction touches any chain, and no real tokens move. The UI says
  so on every screen ("SIMULATION — no real funds").
- **Real:** the privacy model it teaches (what is hidden vs visible, the three
  operations Mint / Transfer / Burn, the caveats) is taken from AnomaPay's published
  documentation, linked throughout. The live testnet check is a real read-only
  `eth_blockNumber` call to the public BSC testnet RPC — it needs no wallet or funds
  and degrades gracefully when the network is unreachable (as it was in the sandbox
  where this was built).
- **Not yet built:** there is no integration with the live AnomaPay app or its SDK
  (`@anomaorg/anoma-app-sdk`), no wallet connection, and no deployment to BSC
  testnet. That is the natural next step (see `SUBMISSION-NOTES.md`); it needs a
  testnet faucet, which can require human verification.

## Files

```
app/
  index.html   — the whole demo page
  styles.css   — dark theme, no frameworks
  app.js       — demo state machine, explorer log, payment links, testnet check
screenshots/
  veilpay-top.png   — hero + persona picker
  veilpay-full.png  — full page after a completed demo run
README.md
SUBMISSION-NOTES.md
LICENSE
```

## Testing

End-to-end tested in headless Chromium (Playwright) on 2026-12-15 after the
latest fixes: **29/29 checks passed** — full flow (shield → private send →
persona switch → unshield → public comparison → payment-link create / self-claim
blocked / claim as Maya → overspend rejection), plus no page JS errors. The live
testnet RPC call still fails inside the sandbox (outbound network to the BSC
testnet seed is blocked there); the app handles it with the intended
"not reachable" message. Re-run with `python3 /tmp/test_veilpay.py` (needs the
Playwright Chromium in the kaggle venv) or just click through it in a browser.
