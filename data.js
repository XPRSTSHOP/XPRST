/* ════════════════════════════════════════════════════════
   XPRST — SITE DATA
   ────────────────────────────────────────────────────────
   THIS IS THE ONLY FILE YOU NEED TO EDIT.
   Change contact info, prices, FAQ, and add designs here.
   ════════════════════════════════════════════════════════ */

const SITE = {

  // ── CONTACT ──────────────────────────────────────────
  instagram: "@xprst_shop",              // your handle, no @
  facebook:  "www.facebook.com/xprste",         // your page slug
  email:     "xprstshop@gmail.com",      // ← change me
  location:  "Durham, NC",
  hours:     "9am–11pm ET",

  // ── PRICING ──────────────────────────────────────────
  // Change these numbers. They show up on the site.
  plans: [
    {
      name: "Single Print",
      price: "$28",
      note:  "One design, front or back",
      featured: false,
      includes: [
        "Text, graphic, or both sides",
        "Design + mockup included",
        "Black · White · Navy · Heather",
        "Sizes S – 3XL",
        "Free pickup · +$6 shipping"
      ]
    },
    {
      name: "Front + Back",
      price: "$42",
      note:  "Two designs, one garment",
      featured: true,
      badge: "Most ordered",
      includes: [
        "Two separate prints",
        "Or one full-coverage front",
        "Design + mockup included",
        "Black · White · Navy · Heather",
        "Sizes S – 3XL",
        "Free pickup · +$8 shipping"
      ]
    },
    {
      name: "Hoodie",
      price: "$48",
      note:  "Heavyweight 18500 blank",
      featured: false,
      includes: [
        "$62 for front + back",
        "Thick, warm, the keep-on kind",
        "Black · Navy · Sport Grey",
        "Sizes S – 3XL",
        "48–72h turn · +$9 shipping"
      ]
    }
  ],

  priceNote: "Ordering 5 or more? Group rate applies — DM me the headcount and I'll quote it. Bands, crews, teams, family reunions, that one uncle's birthday.",

  // ── FAQ ──────────────────────────────────────────────
  faq: [
    {
      q: "What do I actually send you?",
      a: "Whatever you've got. A phrase typed out. A screenshot. A photo from your camera roll. A drawing on paper — photograph it. A link to something that's close to what you're thinking. Half-formed is fine, that's usually the better version."
    },
    {
      q: "How long does it really take?",
      a: "Mockups come back within about 2 hours during normal hours. Once you approve, it's 48 hours to done for single prints, 72 for hoodies. If I'm slammed or waiting on a blank I'll tell you upfront instead of going quiet."
    },
    {
      q: "What if I hate the mockup?",
      a: "Change it. Different font, different size, different placement, different wording — I redo it free until you like it. Nothing gets pressed until you say go, so there's no risk in asking for changes."
    },
    {
      q: "How do I wash it so it doesn't crack?",
      a: "Cold water. Inside out. Tumble dry low or hang dry, never hot. No bleach, no ironing directly on the print. Do that and the press will outlive the shirt. Ignore it and you'll know why in three weeks."
    },
    {
      q: "Do you ship outside North Carolina?",
      a: "Yes — all 50 states. Shipping is $6 for a single tee, $8 for front+back, $9 for a hoodie, and it adds 2–4 days. If you're local to Durham, Chapel Hill, Raleigh, or Hillsborough, pickup is free and instant."
    }
  ]
};


/* ════════════════════════════════════════════════════════
   YOUR DESIGNS
   ────────────────────────────────────────────────────────
   To add a design:
     1. Drop the photo in  assets/designs/  named  013.jpg
     2. Copy one block below and paste it at the TOP
     3. Change the values. Save. Push. Done.

   type values allowed:  "text" | "graphic" | "hoodie"
   ════════════════════════════════════════════════════════ */

const DESIGNS = [

  {
    id: "001",
    file: "assets/designs/001.jpeg",
    title: "Overthinking Club",
    type: "text",
    garment: "Black tee · front",
    story: "Client wanted the exact thing running in their head, word for word.",
    featured: true
  },
  {
    id: "002",
    file: "assets/designs/002.jpeg",
    title: "No Thoughts",
    type: "graphic",
    garment: "White tee · full front",
    story: "Hand-drawn on a receipt, then cleaned up for the press.",
    featured: true
  },
  {
    id: "003",
    file: "assets/designs/003.jpeg",
    title: "Loud Quiet",
    type: "text",
    garment: "Navy tee · chest",
    story: "Two words that don't go together, worn by someone who does.",
    featured: true
  },

  // ↓ Copy this block to add new designs ↓
  //
  // {
  //   id: "004",
  //   file: "assets/designs/004.jpg",
  //   title: "Design Name",
  //   type: "text",
  //   garment: "Black tee · front",
  //   story: "One line about how this idea got here.",
  //   featured: false
  // },
{
    id: "004",
    file: "assets/designs/004.jpeg",
    title: "Loud Quiet",
    type: "text",
    garment: "Navy tee · chest",
    story: "Two words that don't go together, worn by someone who does.",
    featured: true
  },
   {
    id: "005",
    file: "assets/designs/005.jpeg",
    title: "Loud Quiet",
    type: "text",
    garment: "Navy tee · chest",
    story: "Two words that don't go together, worn by someone who does.",
    featured: true
  },
   {
    id: "006",
    file: "assets/designs/006.jpeg",
    title: "Loud Quiet",
    type: "text",
    garment: "Navy tee · chest",
    story: "Two words that don't go together, worn by someone who does.",
    featured: true
  },
   {
    id: "007",
    file: "assets/designs/007.jpeg",
    title: "Loud Quiet",
    type: "text",
    garment: "Navy tee · chest",
    story: "Two words that don't go together, worn by someone who does.",
    featured: true
  },
   {
    id: "008",
    file: "assets/designs/008.jpeg",
    title: "Loud Quiet",
    type: "text",
    garment: "Navy tee · chest",
    story: "Two words that don't go together, worn by someone who does.",
    featured: true
  },
   {
    id: "009",
    file: "assets/designs/009.jpeg",
    title: "Loud Quiet",
    type: "text",
    garment: "Navy tee · chest",
    story: "Two words that don't go together, worn by someone who does.",
    featured: true
  },
   {
    id: "010",
    file: "assets/designs/010.jpeg",
    title: "Loud Quiet",
    type: "text",
    garment: "Navy tee · chest",
    story: "Two words that don't go together, worn by someone who does.",
    featured: true
  },
   {
    id: "011",
    file: "assets/designs/011.jpeg",
    title: "Loud Quiet",
    type: "text",
    garment: "Navy tee · chest",
    story: "Two words that don't go together, worn by someone who does.",
    featured: true
  },
   {
    id: "012",
    file: "assets/designs/012.jpeg",
    title: "Loud Quiet",
    type: "text",
    garment: "Navy tee · chest",
    story: "Two words that don't go together, worn by someone who does.",
    featured: true
  },
   {
    id: "013",
    file: "assets/designs/013.jpeg",
    title: "Loud Quiet",
    type: "text",
    garment: "Navy tee · chest",
    story: "Two words that don't go together, worn by someone who does.",
    featured: true
  },
   {
    id: "014",
    file: "assets/designs/014.jpeg",
    title: "Loud Quiet",
    type: "text",
    garment: "Navy tee · chest",
    story: "Two words that don't go together, worn by someone who does.",
    featured: true
  },
   {
    id: "015",
    file: "assets/designs/015.jpeg",
    title: "Loud Quiet",
    type: "text",
    garment: "Navy tee · chest",
    story: "Two words that don't go together, worn by someone who does.",
    featured: true
  },
   {
    id: "016",
    file: "assets/designs/016.jpeg",
    title: "Loud Quiet",
    type: "text",
    garment: "Navy tee · chest",
    story: "Two words that don't go together, worn by someone who does.",
    featured: true
  },
   {
    id: "017",
    file: "assets/designs/017.jpeg",
    title: "Loud Quiet",
    type: "text",
    garment: "Navy tee · chest",
    story: "Two words that don't go together, worn by someone who does.",
    featured: true
  },
   {
    id: "018",
    file: "assets/designs/018.jpeg",
    title: "Loud Quiet",
    type: "text",
    garment: "Navy tee · chest",
    story: "Two words that don't go together, worn by someone who does.",
    featured: true
  },
   {
    id: "019",
    file: "assets/designs/019.jpeg",
    title: "Loud Quiet",
    type: "text",
    garment: "Navy tee · chest",
    story: "Two words that don't go together, worn by someone who does.",
    featured: true
  },
   {
    id: "020",
    file: "assets/designs/020.jpeg",
    title: "Loud Quiet",
    type: "text",
    garment: "Navy tee · chest",
    story: "Two words that don't go together, worn by someone who does.",
    featured: true
  },
   {
    id: "021",
    file: "assets/designs/021.jpeg",
    title: "Loud Quiet",
    type: "text",
    garment: "Navy tee · chest",
    story: "Two words that don't go together, worn by someone who does.",
    featured: true
  },
   

];


/* ════════════════════════════════════════════════════════
   TICKER TEXT (the scrolling strip)
   ════════════════════════════════════════════════════════ */
const TICKER = [
  "Free mockup before you pay",
  "48-hour turnaround",
  "No minimums",
  "Ships all 50 states",
  "Unlimited revisions",
  "Custom or nothing"
];
