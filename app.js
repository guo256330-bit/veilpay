/* VeilPay — demo simulation of AnomaPay-style shielded payments on BNB Chain.
   Everything runs locally in the browser. No wallet, no keys, no real chain,
   no real zero-knowledge proofs. The privacy model it teaches follows
   https://docs.anoma.net/anoma-pay-privacy-guarantees */
'use strict';

const LS_KEY = 'veilpay-v1';
const POOL_ADAPTER = '0xAnomaAdapter…BSC'; // display label for the Protocol Adapter

const PEOPLE = [
  { id: 'you',  name: 'You (Alex)',  addr: '0x7a3f9c21e8b44a1d9f02c77a51bd38e6c409c21', emoji: '🧑' },
  { id: 'maya', name: 'Maya (friend)', addr: '0xB41d77e0a2c94f6b18d30a5c96e7f2a1c9d77e0', emoji: '👩' },
];

function defaultState() {
  return {
    active: 'you',
    balances: { you: { pub: 1000, sh: 0 }, maya: { pub: 1000, sh: 0 } },
    log: [],
    intents: {},   // id -> {id, from, amount, message, claimed, claimedBy}
  };
}

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) { const s = JSON.parse(raw); if (s && s.balances && s.balances.you) return s; }
  } catch (e) { /* corrupted storage: start fresh */ }
  return defaultState();
}
function saveState() { try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) {} }

const $ = id => document.getElementById(id);
const short = a => a.slice(0, 6) + '…' + a.slice(-4);
const fmt = n => n.toLocaleString('en-US', { maximumFractionDigits: 2 });
const now = () => new Date().toLocaleTimeString('en-GB');
const me = () => PEOPLE.find(p => p.id === state.active);
const other = () => PEOPLE.find(p => p.id !== state.active);

/* ---------- rendering ---------- */

function renderPersonas() {
  $('personas').innerHTML = PEOPLE.map(p => `
    <button class="persona ${p.id === state.active ? 'active' : ''}" data-id="${p.id}">
      <span class="p-name">${p.emoji} ${p.name}</span><br>
      <span class="p-addr">${short(p.addr)}</span><br>
      <span class="p-role">${p.id === state.active ? '● You are viewing as this person' : 'Click to switch view'}</span>
    </button>`).join('');
  document.querySelectorAll('.persona').forEach(el =>
    el.addEventListener('click', () => { state.active = el.dataset.id; saveState(); renderAll(); }));
  const sel = $('send-recipient');
  sel.innerHTML = `<option value="${other().id}">${other().name} — ${short(other().addr)}</option>`;
}

function renderBalances() {
  const b = state.balances[state.active];
  $('bal-public').textContent = fmt(b.pub) + ' USDC';
  $('bal-shielded').textContent = fmt(b.sh) + ' USDC';
  const pool = state.balances.you.sh + state.balances.maya.sh
    + Object.values(state.intents).filter(i => !i.claimed).reduce((s, i) => s + i.amount, 0);
  $('bal-pool').textContent = fmt(pool) + ' USDC';
}

function field(label, value, visible) {
  const tag = visible ? '<span class="tag-vis">VISIBLE</span>' : '<span class="tag-hid">HIDDEN</span>';
  return `<div class="ex-field"><b>${label} ${tag}</b><code>${value}</code></div>`;
}

function renderLog() {
  const log = $('explorer-log');
  if (!state.log.length) {
    log.innerHTML = '<li class="explorer-empty">No transactions yet — shield some USDC to see the first entry.</li>';
    return;
  }
  log.innerHTML = state.log.slice().reverse().map(e => {
    const cls = e.kind === 'public' ? 'pub' : 'shielded';
    const title = { mint: '⬇ Shield (Mint) — into the pool', transfer: '🛡 Shielded transfer — inside the pool',
      burn: '⬆ Unshield (Burn) — out of the pool', public: '👁 Public transfer — no privacy' }[e.kind];
    return `<li>
      <div class="ex-head"><span class="ex-type ${cls}">${title}</span><span class="ex-time">${e.time} · ${e.tx}</span></div>
      <div class="ex-fields">${e.fields}</div>
      <p class="ex-note">${e.note}</p>
    </li>`;
  }).join('');
}

function renderAll() { renderPersonas(); renderBalances(); renderLog(); checkClaimFromHash(); }

/* ---------- simulated proof progress ---------- */

function runProof(label, done) {
  const box = $('proof-progress');
  box.hidden = false;
  $('proof-label').textContent = label;
  const fill = $('proof-fill');
  let p = 0;
  const t = setInterval(() => {
    p += 4 + Math.random() * 6;
    if (p >= 100) { p = 100; clearInterval(t); setTimeout(() => { box.hidden = true; done(); }, 250); }
    fill.style.width = p + '%';
  }, 120);
  document.querySelectorAll('#demo .btn, .steps .btn').forEach(b => b.disabled = true);
  setTimeout(() => document.querySelectorAll('#demo .btn, .steps .btn').forEach(b => b.disabled = false), 3600);
}

function txid() { return '0x' + Array.from({ length: 8 }, () => '0123456789abcdef'[Math.floor(Math.random() * 16)]).join('') + '…'; }

/* ---------- the three operations ---------- */

function doShield() {
  const amt = Number($('shield-amount').value);
  const msg = $('shield-msg');
  const b = state.balances[state.active];
  if (!amt || amt <= 0) { msg.textContent = 'Enter an amount above 0.'; msg.className = 'step-msg err'; return; }
  if (amt > b.pub) { msg.textContent = `Not enough public USDC — you have ${fmt(b.pub)}.`; msg.className = 'step-msg err'; return; }
  msg.textContent = '';
  runProof('Generating zero-knowledge proof for the deposit… (simulated)', () => {
    b.pub -= amt; b.sh += amt;
    state.log.push({
      kind: 'mint', time: now(), tx: txid(),
      fields: field('From (depositor)', short(me().addr), true)
        + field('Amount in', fmt(amt) + ' USDC', true)
        + field('To', 'Shielded pool (Protocol Adapter)', true)
        + field('Owner inside pool', '— encrypted —', false),
      note: 'The deposit is public: everyone sees your address put ' + fmt(amt) + ' USDC into the pool. ' +
        'But once inside, the funds are no longer tied to you — the pool total is public, who owns what is not.',
    });
    saveState(); renderAll();
    msg.textContent = `✓ ${fmt(amt)} USDC shielded. Your shielded balance is now ${fmt(b.sh)} USDC — only you can see it.`;
    msg.className = 'step-msg ok';
  });
}

function doSend() {
  const amt = Number($('send-amount').value);
  const note = $('send-note').value.trim();
  const msg = $('send-msg');
  const b = state.balances[state.active];
  if (!amt || amt <= 0) { msg.textContent = 'Enter an amount above 0.'; msg.className = 'step-msg err'; return; }
  if (amt > b.sh) { msg.textContent = `Not enough shielded USDC — you have ${fmt(b.sh)}. Shield some first (step 1).`; msg.className = 'step-msg err'; return; }
  msg.textContent = '';
  runProof('Generating zero-knowledge proof for the private transfer… (simulated)', () => {
    b.sh -= amt; state.balances[other().id].sh += amt;
    state.log.push({
      kind: 'transfer', time: now(), tx: txid(),
      fields: field('From', '— hidden —', false)
        + field('To', '— hidden —', false)
        + field('Amount', '— hidden —', false)
        + field('What the chain records', 'Protocol Adapter ↔ Transaction Service', true)
        + (note ? field('Note', 'Private — sender & receiver only', false) : ''),
      note: 'A stranger looking at the chain sees only that the pool did something. Sender, receiver and amount are all hidden. ' +
        'Switch personas above: ' + other().name + ' received the funds, but no public record links the two of you.',
    });
    saveState(); renderAll();
    msg.textContent = `✓ Sent privately. The public record shows nothing about who, whom, or how much.`;
    msg.className = 'step-msg ok';
  });
}

function doUnshield() {
  const amt = Number($('unshield-amount').value);
  const msg = $('unshield-msg');
  const b = state.balances[state.active];
  if (!amt || amt <= 0) { msg.textContent = 'Enter an amount above 0.'; msg.className = 'step-msg err'; return; }
  if (amt > b.sh) { msg.textContent = `Not enough shielded USDC — you have ${fmt(b.sh)}.`; msg.className = 'step-msg err'; return; }
  msg.textContent = '';
  runProof('Generating zero-knowledge proof for the withdrawal… (simulated)', () => {
    b.sh -= amt; b.pub += amt;
    state.log.push({
      kind: 'burn', time: now(), tx: txid(),
      fields: field('From', 'Shielded pool', true)
        + field('To (withdrawal address)', short(me().addr), true)
        + field('Amount out', fmt(amt) + ' USDC', true)
        + field('Where it came from inside the pool', '— hidden —', false),
      note: 'Privacy ends at the pool’s edge: the withdrawal address and amount are visible again. ' +
        'That is why the private middle step matters — the link between your deposit and this withdrawal is broken.',
    });
    saveState(); renderAll();
    msg.textContent = `✓ ${fmt(amt)} USDC back in your public wallet. Anyone can now see this withdrawal — but not what happened inside the pool.`;
    msg.className = 'step-msg ok';
  });
}

function doPublicDemo() {
  const b = state.balances[state.active];
  const amt = 25;
  const msg = $('public-msg');
  if (b.pub < amt) {
    msg.textContent = 'Not enough public USDC for the comparison (needs 25). Unshield some first.';
    msg.className = 'step-msg err';
    return;
  }
  msg.textContent = ''; msg.className = 'step-msg';
  b.pub -= amt; state.balances[other().id].pub += amt;
  state.log.push({
    kind: 'public', time: now(), tx: txid(),
    fields: field('From', short(me().addr), true)
      + field('To', short(other().addr), true)
      + field('Amount', fmt(amt) + ' USDC', true)
      + field('Asset', 'USDC on BNB Smart Chain', true),
    note: 'This is the same 25 USDC sent WITHOUT the pool. Everything is public: who paid, who got paid, and how much. ' +
      'Anyone who knows either address can now follow both wallets’ full histories. That is the problem the shielded flow solves.',
  });
  saveState(); renderAll();
}

/* ---------- shielded payment links ---------- */

function makeId() { return Array.from({ length: 10 }, () => 'abcdefghjkmnpqrstuvwxyz23456789'[Math.floor(Math.random() * 31)]).join(''); }

function doCreateLink() {
  const amt = Number($('link-amount').value);
  const message = $('link-message').value.trim() || 'A private gift';
  const msg = $('link-msg');
  const b = state.balances[state.active];
  if (!amt || amt <= 0) { msg.textContent = 'Enter an amount above 0.'; msg.className = 'step-msg err'; return; }
  if (amt > b.sh) { msg.textContent = `Not enough shielded USDC — you have ${fmt(b.sh)}. Shield some first (step 1).`; msg.className = 'step-msg err'; return; }
  const id = makeId();
  b.sh -= amt;
  state.intents[id] = { id, from: state.active, amount: amt, message, claimed: false, claimedBy: null };
  state.log.push({
    kind: 'transfer', time: now(), tx: txid(),
    fields: field('From', '— hidden —', false) + field('To', '— hidden (link holder) —', false)
      + field('Amount', '— hidden —', false)
      + field('What the chain records', 'Protocol Adapter ↔ Transaction Service', true),
    note: `A shielded payment link was created for ${fmt(amt)} USDC. The funds sit in the pool until someone opens the link and claims them.`,
  });
  saveState(); renderAll();
  const url = location.href.split('#')[0] + '#claim=' + id;
  $('link-output').hidden = false;
  $('link-url').textContent = url;
  $('link-status').textContent = `${fmt(amt)} USDC locked in this link · created by ${me().name} · not claimed yet`;
  msg.textContent = '✓ Link created. The funds left your shielded balance and wait inside the pool.';
  msg.className = 'step-msg ok';
}

function checkClaimFromHash() {
  const m = location.hash.match(/^#claim=([a-z0-9]+)$/);
  const box = $('claim-box');
  if (!m) { box.hidden = true; return; }
  const intent = state.intents[m[1]];
  if (!intent) { box.hidden = false; $('claim-text').textContent = 'This link is unknown in this browser — links only work where they were created (demo limitation).'; $('btn-claim').disabled = true; return; }
  box.hidden = false;
  $('btn-claim').disabled = intent.claimed;
  if (intent.claimed) {
    $('claim-text').textContent = `This link was already claimed by ${PEOPLE.find(p => p.id === intent.claimedBy).name}. A shielded link can only be spent once.`;
    $('claim-msg').textContent = '';
  } else if (intent.from === state.active) {
    // You cannot claim your own link: that would defeat the point (and in the
    // real flow the link is meant for someone else). Switch persona to claim.
    $('claim-text').textContent = `“${intent.message}” — ${fmt(intent.amount)} USDC is waiting in the shielded pool. You created this link, so switch to ${other().name} above to claim it as the recipient.`;
    $('claim-msg').textContent = '';
    $('btn-claim').disabled = true;
  } else {
    $('claim-text').textContent = `“${intent.message}” — ${fmt(intent.amount)} USDC is waiting for you in the shielded pool. Claiming as ${me().name} (${short(me().addr)}). Nobody watching the chain will see who claimed it, or how much.`;
    $('claim-msg').textContent = '';
  }
}

function doClaim() {
  const m = location.hash.match(/^#claim=([a-z0-9]+)$/);
  if (!m) return;
  const intent = state.intents[m[1]];
  const msg = $('claim-msg');
  if (!intent || intent.claimed) return;
  if (intent.from === state.active) {
    msg.textContent = 'You created this link — switch persona to claim it as the recipient.';
    msg.className = 'step-msg err';
    return;
  }
  intent.claimed = true; intent.claimedBy = state.active;
  state.balances[state.active].sh += intent.amount;
  state.log.push({
    kind: 'transfer', time: now(), tx: txid(),
    fields: field('From', '— hidden —', false) + field('To', '— hidden (link claim) —', false)
      + field('Amount', '— hidden —', false)
      + field('What the chain records', 'Protocol Adapter ↔ Transaction Service', true),
    note: `A shielded payment link was claimed. ${fmt(intent.amount)} USDC moved inside the pool to the claimer — no public trace of who or how much.`,
  });
  saveState(); renderAll();
  msg.textContent = `✓ Claimed privately. ${fmt(intent.amount)} USDC is now in your shielded balance.`;
  msg.className = 'step-msg ok';
}

/* ---------- live testnet check (read-only, best effort) ---------- */

async function doNetCheck() {
  const el = $('net-status');
  el.textContent = 'Asking the BNB Smart Chain testnet…';
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 8000);
    const res = await fetch('https://data-seed-prebsc-1-s1.binance.org:8545', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'eth_blockNumber', params: [] }),
      signal: ctrl.signal,
    });
    clearTimeout(t);
    const data = await res.json();
    const block = parseInt(data.result, 16);
    el.textContent = `✓ Live: BSC testnet (chain 97) is reachable — latest block ${block.toLocaleString('en-US')}. The demo itself still runs as a local simulation; no funds were used.`;
  } catch (e) {
    el.textContent = 'Testnet RPC is not reachable from this browser right now (network or CORS). The demo does not need it — everything above is a local simulation.';
  }
}

/* ---------- misc ---------- */

function escapeHtml(s) { return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

$('btn-shield').addEventListener('click', doShield);
$('btn-send').addEventListener('click', doSend);
$('btn-unshield').addEventListener('click', doUnshield);
$('btn-public-demo').addEventListener('click', doPublicDemo);
$('btn-create-link').addEventListener('click', doCreateLink);
$('btn-claim').addEventListener('click', doClaim);
$('btn-netcheck').addEventListener('click', doNetCheck);
$('btn-copy-link').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('link-url').textContent); $('btn-copy-link').textContent = 'Copied ✓'; }
  catch (e) { $('btn-copy-link').textContent = 'Select & copy'; }
});
$('reset-demo').addEventListener('click', () => {
  if (!confirm('Reset the demo? Balances, links and the explorer log will be cleared.')) return;
  state = defaultState(); saveState();
  history.replaceState(null, '', location.pathname);
  ['shield-msg', 'send-msg', 'unshield-msg', 'link-msg', 'claim-msg', 'public-msg'].forEach(id => { $(id).textContent = ''; });
  $('link-output').hidden = true;
  renderAll();
});
window.addEventListener('hashchange', checkClaimFromHash);

renderAll();
