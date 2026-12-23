# XPRST

**Wear what's on your mind.**

Custom heat-pressed T-shirts and hoodies, pressed by hand in Durham, North Carolina.

**You bring the idea. I press it.** Free mockup before you pay · 48 - 72 hour turnaround · no minimums · ships all 50 states.

> ### 🌐 [See the full gallery, pricing & process →](https://xprstshop.github.io/XPRST/)
>
> ### 📩 [Order by DM on Instagram](https://instagram.com/) · [Facebook](https://facebook.com/) · [Email](mailto:you@gmail.com)

---

## What this is

XPRST is a one-person custom print shop. Not a store with a catalog — a **service**.

You've got a phrase. A drawing. A joke only your people get. A memory you want on your chest instead of rotting in a notes app. Send it over and it gets pressed onto something you'll actually wear.

The name has multiple meanings:

- **Expressed** — you put a thought into the world
- **X-Pressed** — I put it on fabric

Same motion, different medium.

It's not a factory. It's a room, a press, a cutting table, and a stack of blanks. Every shirt that leaves it passes through two hands.

---

## How an order works

| # | Step | What happens | Time |
|---|------|--------------|------|
| **01** | **You send the idea** | DM me a word, a paragraph, a screenshot, a photo, a sketch on a napkin. Half-formed is fine — that's usually the better version. | — |
| **02** | **I build a mockup** | I turn it into a real design on the real garment: right font, placement, and size. You see exactly what you're getting. | 1 Day |
| **03** | **You say go** | Hate the font? Wrong size? Change it. Unlimited revisions, free, until it's right. **Nothing is pressed until you approve.** | whenever |
| **04** | **I press & ship** | Heat-pressed, hand-inspected, packed. Local pickup is free. Everything else goes out same-or-next business day. | 48 - 72 hours |

---

## What to expect

### Pricing

Every price includes the design work, the mockup, and the revisions. You're paying for the garment and the press time — not for my hours on your idea.

| Option | Price | Notes |
|--------|-------|-------|
| **Single Print** | **$30** | One design, front or back. Text, graphic, or both sides |
| **Front + Back** | **$45** | Two separate prints, or one full-coverage front |
| **Hoodie** | **$50** | Heavyweight 18500 blank. **$65** for front + back |
| **Bulk (5+)** | *quoted* | Group rate — send the headcount and I'll price it |

**Sizes:** Infant – 5XL · **Colours:** Black, White, Navy, Heather (hoodies: Black, Navy, Sport Grey) or you can choose your own color

### Turnaround

- **Mockup:** back within a day during normal hours
- **Single print:** 48 - 72 hours from your approval
- **Hoodie:** 48 – 72 hours
- **Bulk orders:** 5 – 7 days
- If I'm slammed or waiting on a blank, **you'll be told upfront** instead of going quiet

### Revisions

Unlimited, free, before print. Different font, different size, different placement, different wording. Nothing gets pressed until you say go — so there's no risk in asking for changes.

### Shipping & pickup

| Method | Cost | Time |
|--------|------|------|
| Pickup (Durham / Chapel Hill / Raleigh) | Free | Instant on approval |
| Single tee, shipped | $6 | 2–4 business days |
| Front + back, shipped | $8 | 2–4 business days |
| Hoodie, shipped | $9 | 2–4 business days |

Ships from Durham, NC to all 50 states.

### Care — how to keep it from cracking

**Cold water. Inside out. Tumble dry low or hang dry, never hot. No bleach. Don't iron directly on the print.**

Do that and the press outlives the shirt. Ignore it and you'll know why in three weeks.

---

## What I need from you

That's it, honestly:

- Your idea — any format, any quality
- Garment colour and size
- Placement (front / back / chest / sleeves)
- Shipping address, or a pickup time

That's the entire intake form.

---

## Good fit · Bad fit

**Good fit:** you have a specific idea and want it made properly, fast, by someone you can message directly.

**Bad fit:** you want 500 units at $3 each, a full brand identity built from scratch, or a design done for you with no input. I'm not that shop.

---

## The designs

**The full gallery lives on the site, not here.**

👉 **[xprstshop.github.io/XPRST](https://xprstshop.github.io/XPRST/)**

Every piece in that archive started as a DM. Filter by text, graphic, or hoodie. Tap any build to read how the idea got there.

Nothing on the site is a template. Yours would be new.

---

## Contact

| Channel | Handle |
|---------|--------|
| 📸 Instagram | [@yourhandle](https://instagram.com/) |
| 👤 Facebook | [your page](https://facebook.com/) |
| ✉️ Email | [you@gmail.com](mailto:you@gmail.com) |
| 📍 Location | Durham, NC · ships nationwide |
| 🕘 Replies | 9am–11pm ET, usually within a couple hours |

---

<br>

## Maintaining this site

<sub>Everything below is for whoever edits this repo — usually me, at 11pm.</sub>

The site is plain HTML/CSS/JS. No framework, no build step, no dependencies except Google Fonts. GitHub Pages serves it.

### Add a design

1. Drop the photo in `assets/designs/` named `013.jpg`
2. Open `data.js`
3. Copy an existing block, paste it at the **top** of the `DESIGNS` array
4. Change `id`, `file`, `title`, `type`, `garment`, `story`
5. Commit to `main`

Site updates in ~30 seconds.

### Change prices, contact info, or FAQ

**Everything business-facing lives in `data.js` under `SITE`.** No other file needs touching.

> ⚠️ **Sync trap:** the pricing table in this README is a duplicate of `SITE.plans`. If you change a price in `data.js`, change it here too, or the two drift apart.

### Image rules

| Location | Ratio | Max size |
|----------|-------|----------|
| `assets/designs/` | 3:4 portrait | 200KB |
| `assets/process/` | 4:3 landscape | 150KB |
| `assets/story/` | 4:5 portrait | 250KB |
| `assets/brand/` | transparent PNG | 50KB |

Compress at [tinypng.com](https://tinypng.com) before uploading. Slow images kill conversions from Facebook traffic, and 100% of traffic here comes from Facebook.

### Naming is strict

- 3-digit zero-padded: `001.jpg`, **not** `1.jpg` or `01.jpg`
- Lowercase: `.jpg`, **not** `.JPG` or `.jpeg`
- No spaces

One `1.JPG` and that design silently fails to load.

---

<p align="center"><sub>© 2026 XPRST · Durham, NC · every build is custom</sub></p>
