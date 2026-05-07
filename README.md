# Hub 2 — Renovation Cost Blog

**Working domain:** `kosrenovate.my` (alternates: `renokira.com`, `harga-reno.my`)
**Status:** Phase 3 — not started (waiting for Hub 1 traction)
**Priority:** P1

---

## Why this hub

- Malaysians obsessively Google cost before contacting any contractor. Keywords like *"kos renovate rumah teres"*, *"harga renovate dapur"*, *"renovation cost Malaysia 2026"*, *"kabinet dapur harga"* have huge consistent volume.
- Almost no authoritative Malaysian site owns this — dominated by forum threads (Lowyat, Reddit r/malaysia) and thin contractor blogs.
- Bottom-funnel intent: anyone searching cost is 30–90 days from hiring.

---

## Information architecture

```
/                                          → homepage (pillar: "Renovation Cost Malaysia")
/calculator/                               → interactive cost estimator (lead magnet)
/cost/                                     → pillar: cost guides by house type
   /kos-renovate-rumah-teres-setingkat/
   /kos-renovate-rumah-teres-dua-tingkat/
   /kos-renovate-kondo/
   /kos-renovate-semi-d/
/dapur/                                    → pillar: kitchen renovation costs
   /harga-kabinet-dapur-malaysia/
   /kos-renovate-dapur-budget/
   /kos-renovate-dapur-premium/
/bilik-air/                                → pillar: bathroom renovation costs
/loan/                                     → renovation financing guides
   /renovation-loan-malaysia-comparison/
   /kwsp-account-2-renovation/
/hidden-costs/                             → buyer-protection content
/about/, /contact/
```

---

## 15 cornerstone articles (launch batch)

### Pillar pages (4)
1. Berapa Kos Renovate Rumah di Malaysia 2026? (Complete Guide)
2. Renovation Cost Per Square Foot Malaysia (with real quotes)
3. Harga Kabinet Dapur Malaysia — Full Price Table & Breakdown
4. Renovation Loan Malaysia — Bank Comparison

### Cluster: House types (4)
5. Kos Renovate Rumah Teres Setingkat — Budget vs Premium
6. Kos Renovate Rumah Teres Dua Tingkat
7. Kos Renovate Kondo (Cyberjaya, KLCC, PJ ranges)
8. Kos Renovate Semi-D — What RM200k–RM500k Actually Buys

### Cluster: Rooms (4)
9. Kos Renovate Dapur — RM10k vs RM30k vs RM60k breakdown
10. Kos Renovate Bilik Air — Tile, Plumbing, Fittings
11. Kos Plaster Ceiling Malaysia (per sqft)
12. Kos Wiring Rumah Malaysia (per point)

### Cluster: Hidden costs & financing (3)
13. Hidden Renovation Costs Nobody Tells You
14. KWSP Account 2 for Renovation — Step by Step
15. SST on Renovation Services — What You Actually Pay

> Heavy use of **price tables** (FAQ + Table schema) — Google rewards these with rich snippets in MY.

---

## Lead magnets

- **Interactive Renovation Cost Estimator** (calculator on `/calculator/`) — email-gated PDF result
- **Free Renovation Cost Spreadsheet** (Google Sheet) — email gated
- **WhatsApp bot:** "Hantar pelan rumah anda, kami anggar kos free" → routed to BINA+ for serious leads

---

## CTA strategy (BINA+ funnel)

| Surface | CTA | Link type |
|---|---|---|
| Article body (1× contextual) | Varied anchor | **Follow** |
| Article-end CTA box | "These are estimates. For an exact, fixed-price quote — BINA+ does free site visits in Klang Valley." | Follow |
| Calculator results page | "Want a real quote based on your home? Talk to BINA+" | Follow |
| Sidebar (sitewide) | Brand mention only | NoFollow or omit |

Per the anti-PBN policy in [`../seo-strategy.md`](../seo-strategy.md): max 1 follow link to BINA+ per page.

---

## Tech stack

- **Astro 5+** + **Tailwind** + **MDX**
- **Calculator:** lightweight Vue/Svelte island (only JS on the calculator page)
- **Hosting:** Vercel (different account than Hub 1)
- **Analytics:** Plausible (separate property)
- **Email:** Buttondown (separate list)

---

## Build checklist (Phase 3)

- [ ] Wait for Hub 1 to hit ≥ 1,000 monthly organic visitors
- [ ] Domain purchase (different registrar than Hub 1)
- [ ] Astro scaffold in `seo-hub-renovation-cost/site/`
- [ ] Cost calculator component (BM + EN)
- [ ] 4 pillar pages
- [ ] First 4 cluster articles with real price tables
- [ ] FAQ + HowTo + Table schema everywhere
- [ ] hreflang BM/EN
- [ ] Deploy
- [ ] GSC + Bing verify
- [ ] Soft launch on Lowyat / Reddit r/malaysia (genuine helpful answers, not spam)

---

## Performance targets

- Lighthouse mobile: ≥ 95 (≥ 90 on calculator page due to JS island)
- LCP < 2.0s, INP < 200ms, CLS < 0.05
