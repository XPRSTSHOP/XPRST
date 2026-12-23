# XPRST — Wear What's On Your Mind

Custom heat-pressed tees and hoodies. You bring the idea, I press it.
Durham, NC · ships nationwide.

**Live:** [https://knightkar.github.io/xprst/](https://knightkar.github.io/XPRST/)

---

## How to add a design (2 minutes)

1. Photo goes in `assets/designs/` — name it `013.jpg`
2. Open `data.js`
3. Copy an existing block, paste it at the **top** of the `DESIGNS` array
4. Change `id`, `file`, `title`, `type`, `garment`, `story`
5. Save → commit → push

```bash
git add . && git commit -m "add design 013" && git push
