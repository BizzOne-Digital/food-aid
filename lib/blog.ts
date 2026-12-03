/**
 * Blog posts live in code (reviewed health content, not admin-editable).
 * Inline text supports **bold** and [label](/href).
 */
export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "alert"; text: string }
  | { type: "cta"; text: string }
  | { type: "table"; head: string[]; rows: string[][] };

export type BlogPost = {
  slug: string;
  title: string; // <title>
  description: string;
  h1: string;
  excerpt: string;
  datePublished: string; // YYYY-MM-DD
  dateModified: string;
  readMinutes: number;
  image: string;
  imageAlt: string;
  body: BlogBlock[];
  faqs: { question: string; answer: string }[];
  disclaimer: string;
  sources: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "ingrown-toenail-care-calgary",
    title: "Ingrown Toenail: Causes, Care and When to Get Help",
    description:
      "Ingrown toenail? Learn the causes, safe home care, warning signs of infection and when to see a foot care nurse or doctor in Calgary. Mobile visits available.",
    h1: "Ingrown Toenail: Causes, Safe Home Care and When to See a Foot Care Nurse in Calgary",
    excerpt:
      "What causes an ingrown toenail, what you can safely do at home, which warning signs mean you should not wait, and how a foot care nurse can help.",
    datePublished: "2026-12-04",
    dateModified: "2026-12-04",
    readMinutes: 8,
    image: "/images/img3.webp",
    imageAlt: "Foot care nurse examining a client's toenail for an ingrown nail",
    body: [
      {
        type: "p",
        text: "It starts as a small ache at the corner of your toenail. A day or two later the skin is red, the nail edge feels like it is digging in, and even a sock or a gentle bump makes you wince. That is a classic ingrown toenail, and it is one of the most common reasons people look for foot care.",
      },
      {
        type: "p",
        text: "Most mild cases can be eased at home, but some need professional help quickly. This guide explains what causes an ingrown toenail, what you can safely do yourself, which warning signs mean you should not wait, and how a foot care nurse can help.",
      },
      { type: "h2", text: "What is an ingrown toenail?" },
      {
        type: "p",
        text: "An ingrown toenail happens when the edge of the nail grows into the soft skin beside it instead of over it. It most often affects the big toe. The skin around it becomes sore, red and swollen, and it can sometimes become infected.",
      },
      { type: "h2", text: "What causes ingrown toenails?" },
      {
        type: "ul",
        items: [
          "**Cutting nails too short or with rounded corners.** The skin can fold over the nail edge, and the nail then grows into it.",
          "**Shoes that are too tight or narrow.** Pressure pushes the nail edge into the skin.",
          "**Picking or tearing nails.** This leaves rough edges that dig in.",
          "**Injury.** Stubbing a toe or dropping something on it can change the way the nail grows.",
          "**Curved or thick nails.** Some people are simply more likely to get them, and they tend to run in families.",
          "**Sweaty feet and poor foot hygiene.** They soften the skin and raise the chance of infection.",
        ],
      },
      { type: "h2", text: "Signs and symptoms" },
      {
        type: "ul",
        items: [
          "Pain or tenderness at the side of the nail, especially when it is pressed.",
          "Redness and swelling of the skin beside the nail.",
          "Hardness or warmth around the area.",
          "In more advanced cases, fluid or pus, and skin that grows over the nail.",
        ],
      },
      {
        type: "alert",
        text: "**See a doctor promptly, and do not rely on home care, if you have:** diabetes, poor circulation or numb toes; pus or yellow or green drainage; spreading redness, warmth or red streaks; a fever; or pain that is getting worse. People with diabetes or circulation problems can get serious infections from a small nail problem, so professional care is the safe choice.",
      },
      { type: "h2", text: "Safe home care for a mild ingrown toenail" },
      {
        type: "p",
        text: "If the toe is only mildly sore, there is no sign of infection, and you do not have diabetes or circulation problems, these steps are commonly recommended by health sources such as Harvard Health, Cleveland Clinic and the NHS:",
      },
      {
        type: "ol",
        items: [
          "**Soak the foot in warm water.** About 15 to 20 minutes, a few times a day, can ease soreness and soften the skin. Test the water with your elbow first.",
          "**Dry the foot well,** especially between the toes.",
          "**Wear roomy shoes or open sandals.** Take pressure off the toe while it heals.",
          "**Keep the toe clean.** Wash gently with soap and water every day.",
          "**Take over-the-counter pain relief if needed,** following the package directions.",
          "**Leave the nail alone.** Do not pick, tear or dig at the nail or skin, and do not try to cut out the corner yourself.",
        ],
      },
      {
        type: "p",
        text: "If there is no improvement within two to three days, or it gets worse, stop home care and get professional advice.",
      },
      { type: "h2", text: "How to cut your toenails to prevent ingrown nails" },
      {
        type: "ul",
        items: [
          "Cut straight across, not curved at the corners.",
          "Do not cut too short. The nail should stay about level with the tip of the toe.",
          "File any sharp edges gently.",
          "Use clean, sharp nail clippers made for toenails.",
          "Trim after a bath or shower, when the nail is softer.",
        ],
      },
      {
        type: "p",
        text: "If your nails are thick, curved or hard to reach, or your eyesight or flexibility makes trimming difficult, it is safer to have a trained foot care nurse do it.",
      },
      { type: "h2", text: "Choose shoes that protect your toes" },
      {
        type: "ul",
        items: [
          "Leave about a thumb's width of space between your longest toe and the end of the shoe.",
          "Choose a toe box wide enough for your toes to spread.",
          "Avoid tight socks and pointed shoes.",
          "Check your shoes for fit when your feet are slightly swollen, such as later in the day.",
        ],
      },
      { type: "h2", text: "What can a foot care nurse do for an ingrown toenail?" },
      {
        type: "p",
        text: "A foot care nurse is a licensed nurse with additional training in foot care. For mild, uninfected ingrown nails, a nurse can:",
      },
      {
        type: "ul",
        items: [
          "Assess the nail, the surrounding skin and your circulation.",
          "Safely trim and shape the nail, and gently relieve pressure from the nail edge.",
          "Care for thick, curved or involuted nails that tend to cause the problem.",
          "Show you how to trim and care for your nails to prevent a repeat.",
          "Advise you on footwear and daily foot checks.",
        ],
      },
      {
        type: "p",
        text: "If there are signs of infection, or the nail needs medical treatment, the nurse will advise you to see your doctor or a podiatrist.",
      },
      { type: "h2", text: "Foot care nurse vs doctor or podiatrist" },
      {
        type: "table",
        head: ["", "Foot care nurse", "Doctor or podiatrist"],
        rows: [
          ["Best for", "Mild, uninfected nail problems, routine and preventive care", "Infection, repeated or severe ingrown nails, nail procedures"],
          ["Care", "Trimming, shaping, relieving pressure, advice", "Diagnosis, antibiotics, minor procedures to lift or partly remove a nail"],
          ["Where", "Often mobile, at home or in care", "Usually a clinic or hospital"],
        ],
      },
      { type: "h2", text: "Mobile foot care for ingrown nails in Calgary" },
      {
        type: "p",
        text: "Foot Aid is a mobile foot care nurse service in Calgary and surrounding areas, including Airdrie, Chestermere, Cochrane, Okotoks and Strathmore. We come to your home, care facility or hospital, so you do not have to travel on a sore toe. Each visit begins with an assessment of your feet, skin, nails and circulation, followed by gentle care with clean, properly prepared instruments. Most visits take 45 to 60 minutes, and no doctor's referral is needed. Learn more about our [ingrown nail care](/ingrown-toenail-care-calgary), or read about [who we are](/about).",
      },
      {
        type: "cta",
        text: "**New clients receive a free foot assessment and 20% off their first treatment visit.** [Book online](/booking) or call or text +1 587-707-1099.",
      },
    ],
    faqs: [
      {
        question: "What is the fastest way to relieve an ingrown toenail?",
        answer:
          "For a mild case without infection, warm soaks several times a day and roomy shoes usually ease the pain. If there is no improvement in two to three days, or it gets worse, get professional advice.",
      },
      {
        question: "Can I cut out an ingrown toenail myself?",
        answer:
          "It is not recommended. Digging at the nail corner can push the edge deeper and cause infection. Leave it to a trained professional.",
      },
      {
        question: "How do I know if my ingrown toenail is infected?",
        answer:
          "Signs include increasing redness, warmth, swelling, pus or drainage, spreading redness and fever. See a doctor right away if you notice any of these.",
      },
      {
        question: "Should people with diabetes treat an ingrown toenail at home?",
        answer:
          "No. People with diabetes, circulation problems or numb feet should get professional care promptly, because even a small nail problem can become a serious infection.",
      },
      {
        question: "Can a foot care nurse treat an ingrown toenail?",
        answer:
          "A foot care nurse can care for mild, uninfected ingrown nails and help prevent them. They will refer you to a doctor or podiatrist if there is infection or you need a medical procedure.",
      },
      {
        question: "How can I prevent ingrown toenails?",
        answer:
          "Cut nails straight across and not too short, wear shoes with enough toe room, avoid picking at nails, and have thick or curved nails trimmed by a professional.",
      },
    ],
    disclaimer:
      "This article is general information and does not replace advice from your doctor. If you have signs of infection, diabetes, circulation problems or severe pain, contact your health-care provider.",
    sources:
      "Harvard Health (Foot health: what to do about an ingrown toenail), Cleveland Clinic (How to get rid of ingrown toenails), Mayo Clinic (Ingrown toenails: diagnosis and treatment), NHS (Ingrown toenail), HealthLink BC (Ingrown toenail), Healthline (Ingrown toenail). Service details from myfootaid.com.",
  },
];

export const blogPostBySlug = (slug: string) => BLOG_POSTS.find((p) => p.slug === slug);

export const formatPostDate = (d: string) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
