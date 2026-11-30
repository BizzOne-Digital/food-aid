// Content for the dedicated service pages (/services/[slug]) and location pages (/locations/[town]).
// Each page has its own copy; pages are not clones with a swapped keyword.

export type Faq = { question: string; answer: string };

export type ServiceLanding = {
  slug: string;
  /** Service records (admin) this page covers; the first one supplies the photo and care tips. */
  serviceSlugs: string[];
  bookingService: string;
  name: string;
  title: string;
  h1: string;
  description: string;
  imageAlt: string;
  intro: string[];
  whoFor: string[];
  visit: string[];
  careTips: string[];
  faqs: Faq[];
  related: string[];
};

export const SERVICE_PAGES: ServiceLanding[] = [
  {
    slug: "diabetic-foot-care-calgary",
    serviceSlugs: ["diabetic-foot-care"],
    bookingService: "Diabetic Foot Care",
    name: "Diabetic Foot Care",
    title: "Diabetic Foot Care at Home in Calgary | Foot Aid",
    h1: "Diabetic Foot Care in Calgary",
    description:
      "Mobile diabetic foot care in Calgary. Nail and skin care and foot checks at home, in a facility or hospital. Free assessment for new clients.",
    imageAlt: "Nurse checking a diabetic client's foot for early warning signs",
    intro: [
      "Diabetes can quietly change how your feet feel and heal. Reduced sensation means a small cut, blister or pressure spot can go unnoticed, and slower circulation means it may take longer to heal. Regular, careful foot care is one of the simplest ways to stay ahead of these problems.",
      "Foot Aid brings that care to you. Our foot care nurse visits your home, care residence or hospital room anywhere in Calgary and the surrounding area, so you never have to travel to a clinic to keep your feet healthy.",
    ],
    whoFor: [
      "Adults living with type 1 or type 2 diabetes who want regular, professional nail and skin care",
      "People who have lost some feeling in their feet or have poor circulation",
      "Anyone who finds it hard to see, reach or safely trim their own toenails",
      "Families arranging care for a parent with diabetes at home or in a residence",
      "Patients in hospital or recovering at home who need foot care during their stay",
    ],
    visit: [
      "We start with a full foot check: skin condition, nails, colour, temperature, pulses and sensation, along with a review of your health history and medications.",
      "Nails are trimmed straight across and filed smooth with clean, properly prepared instruments, taking extra care around the nail edges.",
      "Corns, calluses and thick skin are gently reduced to lower pressure points that can lead to skin breakdown.",
      "We look closely between the toes and on the soles for cracks, redness or early warning signs, and moisturize where the skin is dry (never between the toes).",
      "You receive simple, practical advice for daily checks at home and a suggested schedule for your next visit. If we see anything that needs medical attention, we will tell you clearly and recommend you contact your doctor.",
    ],
    careTips: [
      "Check your feet every day, including the soles and between the toes. A mirror helps, or ask a family member.",
      "Wash your feet daily in warm (not hot) water and dry well, especially between the toes.",
      "Never walk barefoot, indoors or outside, and check inside your shoes before putting them on.",
      "Do not use corn plasters, sharp tools or chemical treatments on your feet.",
      "Contact your doctor promptly if you notice a sore that is not healing, new swelling, redness or a change in colour.",
    ],
    faqs: [
      {
        question: "How often should someone with diabetes have professional foot care?",
        answer:
          "It depends on your feet, your nails and your overall health. Many clients book every 6 to 8 weeks. Your nurse will suggest a schedule after your first assessment.",
      },
      {
        question: "Can you treat a foot wound or ulcer?",
        answer:
          "No. Open wounds and ulcers need medical care. If we find one, we will advise you to see your doctor or wound care team right away and can work alongside their plan for routine nail and skin care.",
      },
      {
        question: "Do you visit diabetic clients in hospital?",
        answer:
          "Yes. We provide bedside foot care in hospitals as well as at home, in retirement residences and in long-term care across Calgary and nearby communities.",
      },
    ],
    related: ["senior-foot-care-calgary", "thick-toenail-care-calgary", "corn-and-callus-care-calgary"],
  },
  {
    slug: "senior-foot-care-calgary",
    serviceSlugs: ["senior-foot-care"],
    bookingService: "Senior Foot Care",
    name: "Senior Foot Care",
    title: "Senior Foot Care at Home in Calgary | Foot Aid",
    h1: "Senior Foot Care in Calgary",
    description:
      "Gentle mobile foot care for Calgary seniors at home or in residence. Nail care, corn and callus care and foot checks. Free assessment for new clients.",
    imageAlt: "Foot care nurse caring for a senior client's feet at home",
    intro: [
      "With age, toenails often thicken, skin becomes thinner and more fragile, and bending down to reach your feet gets harder. Many seniors stop trimming their own nails simply because it is no longer safe or comfortable to do so.",
      "Foot Aid offers patient, respectful senior foot care that comes to you. Our nurse visits private homes, retirement residences, assisted living and long-term care in Calgary and the surrounding towns, so comfortable feet never depend on getting to an appointment.",
    ],
    whoFor: [
      "Seniors living at home who can no longer reach or trim their own toenails",
      "Residents of retirement homes, assisted living and long-term care",
      "Older adults with thick, curved or brittle nails, corns or calluses",
      "Seniors with diabetes, arthritis or circulation concerns who need extra care",
      "Adult children and caregivers arranging regular care for a parent",
    ],
    visit: [
      "Your nurse arrives at the agreed time and sets up in a comfortable chair or at the bedside. We bring everything we need.",
      "We check your feet, skin, nails and circulation, and ask about any pain, falls or changes you have noticed.",
      "Nails are trimmed and filed to a safe, comfortable length. Thick nails are carefully reduced so they no longer press against shoes.",
      "Corns, calluses and dry, cracked skin are treated gently, followed by moisturizing.",
      "We share easy tips for footwear and daily care, and can keep family members updated if you would like us to.",
    ],
    careTips: [
      "Wear supportive, well-fitting shoes or slippers with a closed back to lower the risk of falls.",
      "Keep feet clean and dry, and moisturize the heels and soles (not between the toes).",
      "Do not cut thick or curved nails yourself; ask for help instead.",
      "Tell your nurse about any new pain, swelling or changes in colour or temperature.",
    ],
    faqs: [
      {
        question: "Can you visit my parent in their retirement residence?",
        answer:
          "Yes. We visit retirement residences, assisted living and long-term care facilities. Let us know the residence and room details when you book.",
      },
      {
        question: "My parent uses a wheelchair or stays in bed. Is that a problem?",
        answer:
          "Not at all. Care can be given in a wheelchair, recliner or at the bedside. Just mention any mobility needs in the booking form.",
      },
      {
        question: "Can family members be present during the visit?",
        answer: "Yes. Family members and caregivers are welcome to stay, ask questions and learn how to support daily foot care.",
      },
    ],
    related: ["diabetic-foot-care-calgary", "thick-toenail-care-calgary", "corn-and-callus-care-calgary"],
  },
  {
    slug: "ingrown-toenail-care-calgary",
    serviceSlugs: ["ingrown-nail-care"],
    bookingService: "Ingrown Nail Care",
    name: "Ingrown Toenail Care",
    title: "Ingrown Toenail Care in Calgary | Foot Aid",
    h1: "Ingrown Toenail Care in Calgary",
    description:
      "Safe, professional ingrown toenail care from a mobile foot care nurse in Calgary. We come to you. Free assessment for new clients.",
    imageAlt: "Close view of ingrown toenail care being performed by a foot care nurse",
    intro: [
      "An ingrown toenail happens when the edge of the nail grows into the skin beside it. It often starts with mild tenderness and can quickly become painful, red and swollen, making shoes and walking uncomfortable.",
      "Foot Aid's foot care nurse treats ingrown and painful nail edges at your home, care facility or hospital bed in Calgary and the surrounding area. Early, gentle care can relieve pressure and help stop the problem from coming back.",
    ],
    whoFor: [
      "Anyone with a tender, red or painful nail edge, usually on the big toe",
      "People whose ingrown nails keep coming back",
      "Clients who trim nails too short or round off the corners",
      "People with curved or involuted nails that press into the skin",
      "Clients with diabetes or poor circulation, who should not treat nails themselves",
    ],
    visit: [
      "We assess the nail, the surrounding skin and your circulation, and check for signs of infection.",
      "The offending nail edge is gently trimmed and the nail groove cleaned using clean, properly prepared instruments.",
      "The nail is filed smooth so there are no sharp spikes left to dig in.",
      "We explain how to trim your nails safely and recommend footwear that will not squeeze your toes.",
      "If there are signs of infection, we will advise you to see your doctor. For nails that keep curling in, we may suggest Onyfix nail correction.",
    ],
    careTips: [
      "Trim toenails straight across and not too short. Avoid rounding off the corners.",
      "Wear shoes with a roomy toe box, and avoid tight socks.",
      "Do not dig into the corner of the nail or try to remove the edge yourself.",
      "See your doctor if the toe becomes very swollen, hot, or starts to drain pus.",
    ],
    faqs: [
      {
        question: "Is ingrown toenail care painful?",
        answer:
          "Most clients feel immediate relief once pressure is removed. The area can be tender, so your nurse works slowly and checks in with you throughout.",
      },
      {
        question: "Will my ingrown nail come back?",
        answer:
          "It can, especially if nails are cut short or shoes are tight. Good trimming habits help, and for nails that keep curling into the skin, Onyfix correction can guide the nail to grow flatter.",
      },
      {
        question: "Can you treat an infected ingrown toenail?",
        answer:
          "Infection needs medical assessment. We will check the toe and advise you to see your doctor if it looks infected, then help with nail care once it has settled.",
      },
    ],
    related: ["onyfix-calgary", "thick-toenail-care-calgary", "diabetic-foot-care-calgary"],
  },
  {
    slug: "thick-toenail-care-calgary",
    serviceSlugs: ["thickened-nail-care"],
    bookingService: "Thickened Nail Care",
    name: "Thick Toenail Care",
    title: "Thick Toenail Care in Calgary | Foot Aid",
    h1: "Thick Toenail Care in Calgary",
    description:
      "Safe reduction of thick, hard or discoloured toenails by a mobile foot care nurse in Calgary. Home, facility or hospital visits.",
    imageAlt: "Nurse reducing a thick, discoloured toenail with clean instruments",
    intro: [
      "Thick, yellow or discoloured toenails are common, especially as we get older. They can be hard to cut with ordinary clippers, press painfully against shoes and even lift away from the nail bed.",
      "Foot Aid's nurse safely files and reduces thick toenails to relieve pressure and make them easier to manage. Visits take place at your home, care residence or hospital in Calgary and the surrounding communities. Nails trimmed by a licensed Advanced Foot Care Nurse.",
    ],
    whoFor: [
      "People with thick, hard or discoloured toenails that are difficult to cut",
      "Clients whose nails press against their shoes or cause pain when walking",
      "Seniors and adults with arthritis, poor eyesight or limited reach",
      "People with diabetes or circulation concerns who should not cut thick nails themselves",
      "Anyone with nails that have changed after an injury or a fungal infection",
    ],
    visit: [
      "We examine each nail and the skin around it, and ask how long the change has been there.",
      "Thick nails are carefully trimmed and then filed down layer by layer to a comfortable thickness.",
      "Edges are smoothed so nails do not catch on socks or press into the skin.",
      "Any debris under the nail is gently cleared, and calluses or corns are treated if needed.",
      "We share practical care tips and let you know if a change in the nail should be checked by your doctor.",
    ],
    careTips: [
      "Nails can thicken with age, pressure from tight shoes, injury, fungal infection or poor circulation.",
      "Wear shoes with enough room for your toes, and change your socks every day.",
      "Keep your feet clean and dry, especially between the toes.",
      "Do not try to cut very thick nails yourself or use sharp tools at home.",
      "See your doctor if a nail becomes painful, red, swollen or starts to lift.",
    ],
    faqs: [
      {
        question: "Can thick toenails go back to normal?",
        answer:
          "Regular reduction keeps thick nails comfortable and manageable, but the cause often remains. If a fungal infection is suspected, your doctor can advise on treatment options.",
      },
      {
        question: "How often should thick nails be reduced?",
        answer: "Most clients book every 6 to 10 weeks, depending on how quickly their nails grow. Your nurse will suggest a schedule.",
      },
      {
        question: "Does filing a thick nail hurt?",
        answer: "No. Filing is done gradually and gently. Most clients find it comfortable and feel relief straight away when they put their shoes back on.",
      },
    ],
    related: ["senior-foot-care-calgary", "diabetic-foot-care-calgary", "ingrown-toenail-care-calgary"],
  },
  {
    slug: "onyfix-calgary",
    serviceSlugs: ["onyfix-correction", "involuted-nail-care"],
    bookingService: "Onyfix Correction",
    name: "Onyfix Nail Correction",
    title: "Onyfix Nail Correction in Calgary | Foot Aid",
    h1: "Onyfix Nail Correction in Calgary",
    description:
      "Onyfix nail correction for curved, involuted or ingrown nails, offered by a mobile foot care nurse in Calgary. Painless and non-invasive.",
    imageAlt: "Onyfix brace applied to a toenail to guide healthier growth",
    intro: [
      "Some toenails curve downward at the sides, pinching the skin and leading to repeated ingrown nails. These are called involuted or pincer nails. Trimming relieves the pain for a while, but the curve stays and the problem returns.",
      "Onyfix is a gentle, non-invasive nail correction system. A thin composite brace is applied to the surface of the nail and, as the nail grows, it guides it to grow flatter. Foot Aid's nurse provides involuted nail care and Onyfix correction at your home or care facility in Calgary and nearby towns.",
    ],
    whoFor: [
      "People with curved, involuted or pincer-shaped toenails",
      "Clients whose ingrown toenails keep coming back after trimming",
      "Anyone who wants to avoid nail surgery and prefers a non-invasive option",
      "Adults of all ages, including active people and those on their feet all day",
    ],
    visit: [
      "We assess the shape and thickness of the nail and the skin around it to confirm Onyfix is suitable for you.",
      "The nail is cleaned, gently trimmed and prepared. Painful edges of an involuted nail are relieved first.",
      "The Onyfix brace is applied to the nail surface and shaped to fit. There are no needles and no cutting into the skin.",
      "You can walk, shower and wear normal shoes right after the visit.",
      "Because correction follows the natural growth of the nail, results build over several months. Your nurse will explain what to expect and when to return.",
    ],
    careTips: [
      "Keep nails trimmed straight across and not too short between visits.",
      "Avoid tight, narrow shoes that squeeze the toes.",
      "Do not pick at or try to remove the brace yourself.",
      "Contact us if the toe becomes red, swollen or painful between visits.",
    ],
    faqs: [
      {
        question: "Is Onyfix painful?",
        answer: "No. The brace sits on top of the nail. There are no injections, no cutting and no recovery time.",
      },
      {
        question: "How long does Onyfix take to work?",
        answer:
          "Toenails grow slowly, so correction happens gradually over several months. Many clients notice less pressure early on as the nail edges start to lift away from the skin.",
      },
      {
        question: "What is the difference between an ingrown and an involuted nail?",
        answer:
          "An ingrown nail digs into the skin at one edge. An involuted nail curves down along its length, often on both sides. Involuted nails commonly cause repeated ingrown edges, which is where Onyfix can help.",
      },
    ],
    related: ["ingrown-toenail-care-calgary", "thick-toenail-care-calgary", "senior-foot-care-calgary"],
  },
  {
    slug: "corn-and-callus-care-calgary",
    serviceSlugs: ["corn-care", "callus-care"],
    bookingService: "Corn Care",
    name: "Corn and Callus Care",
    title: "Corn and Callus Care in Calgary | Foot Aid",
    h1: "Corn and Callus Care in Calgary",
    description:
      "Professional corn and callus care by a mobile foot care nurse in Calgary. Relief from hard, painful skin at your home or facility.",
    imageAlt: "Nurse relieving a corn on the toe during a mobile foot care visit",
    intro: [
      "Corns and calluses are areas of hard, thickened skin that build up where your foot takes extra pressure or friction. Calluses usually form on the heel or the ball of the foot; corns are smaller and deeper, often on or between the toes, and can feel like stepping on a pebble.",
      "Foot Aid's nurse safely reduces corns and calluses at your home, care facility or hospital in Calgary and the surrounding area, and helps you find the cause so they are less likely to return.",
    ],
    whoFor: [
      "People with painful hard skin on the heels, soles or toes",
      "Clients with corns that make shoes uncomfortable",
      "Anyone with cracked, dry heels",
      "People with diabetes, who should never cut or file hard skin themselves",
      "Seniors and adults who are on their feet for long periods",
    ],
    visit: [
      "We look at where the hard skin has formed and talk about your footwear and daily activities to find the source of pressure.",
      "Calluses are gently reduced and smoothed using clean, properly prepared instruments.",
      "Corns are carefully debrided to remove the hard core and relieve the pressure point.",
      "Dry or cracked skin is moisturized, and protective padding can be suggested where helpful.",
      "You receive advice on footwear and simple daily care to keep hard skin from building up again.",
    ],
    careTips: [
      "Wear well-fitting shoes with enough room for your toes and good cushioning.",
      "Moisturize your heels and soles daily, but not between the toes.",
      "Avoid medicated corn plasters, especially if you have diabetes or poor circulation.",
      "Do not cut corns or calluses yourself with blades or scissors.",
    ],
    faqs: [
      {
        question: "What is the difference between a corn and a callus?",
        answer:
          "A callus is a wider patch of hard skin, usually on the heel or ball of the foot. A corn is smaller and has a hard centre that presses inward, so it is often more painful.",
      },
      {
        question: "Will my corn come back?",
        answer:
          "Corns and calluses can return if the pressure that caused them continues. Changing footwear, padding and regular care all help keep them under control.",
      },
      {
        question: "Is it safe to use corn plasters?",
        answer:
          "Medicated corn plasters contain acid that can damage healthy skin. They are not recommended for people with diabetes or poor circulation. Professional care is a safer option.",
      },
    ],
    related: ["diabetic-foot-care-calgary", "senior-foot-care-calgary", "thick-toenail-care-calgary"],
  },
];

/**
 * Location pages stay off until the client confirms which towns the nurse visits often and supplies
 * local details (SEO audit T10). While false: no routes, no links, not in the sitemap.
 */
export const LOCATIONS_ENABLED = false;

export type LocationLanding = {
  slug: string;
  town: string;
  title: string;
  h1: string;
  description: string;
  intro: string[];
  visits: string;
  travel: string;
  faqs: Faq[];
  services: string[];
};

const locDesc = (town: string) =>
  `Foot Aid visits homes, care facilities and hospitals in ${town}, AB for diabetic, senior and nail care. Free assessment for new clients.`;

export const LOCATION_PAGES: LocationLanding[] = [
  {
    slug: "airdrie",
    town: "Airdrie",
    title: "Mobile Foot Care Nurse in Airdrie, AB | Foot Aid",
    h1: "Mobile Foot Care in Airdrie",
    description: locDesc("Airdrie"),
    intro: [
      "Airdrie is one of the fastest-growing communities near Calgary, with many young families, working adults and a growing number of retirees. Foot Aid brings professional foot care to Airdrie residents of every age, without a drive into the city.",
      "Our foot care nurse visits homes, retirement residences and care facilities across Airdrie, so you can have your nails, corns, calluses and foot health looked after where you are most comfortable.",
    ],
    visits:
      "Many Airdrie clients book regular visits for routine nail care, thick toenails or diabetic foot care. Adult children often book for a parent who lives in Airdrie, and we are happy to keep family updated after each appointment. Residences and care homes can arrange visits for several residents on the same day.",
    travel:
      "Airdrie sits just north of Calgary along the QEII Highway, so we schedule Airdrie visits on set days to keep travel efficient. When you book, include your address and any entry instructions, such as a building code or the best door to use.",
    faqs: [
      {
        question: "Do you charge extra to come to Airdrie?",
        answer: "Please contact us for current pricing. We will confirm any details for your area before your first visit, so there are no surprises.",
      },
      {
        question: "Can you see more than one person in the same Airdrie home?",
        answer: "Yes. If a spouse or family member also needs care, let us know when booking and we will plan enough time for both appointments.",
      },
    ],
    services: ["diabetic-foot-care-calgary", "thick-toenail-care-calgary", "senior-foot-care-calgary"],
  },
  {
    slug: "chestermere",
    town: "Chestermere",
    title: "Mobile Foot Care Nurse in Chestermere, AB | Foot Aid",
    h1: "Mobile Foot Care in Chestermere",
    description: locDesc("Chestermere"),
    intro: [
      "Chestermere is a lakeside city on Calgary's eastern edge, and many residents prefer to get things done close to home. Foot Aid makes that possible for foot care: our nurse comes to you, anywhere in Chestermere.",
      "We provide nail trimming, thick and ingrown toenail care, corn and callus care and diabetic foot care for Chestermere residents of all ages, in private homes and in care settings.",
    ],
    visits:
      "Chestermere clients often book after a summer of sandals reveals cracked heels or calluses, or when a family member can no longer manage their own nail care. We also see clients who are recovering at home after surgery and cannot get to an appointment.",
    travel:
      "We schedule Chestermere appointments in blocks on the east side of Calgary. Let us know your preferred days when you book, and whether there is parking near your home or building.",
    faqs: [
      {
        question: "Can you treat cracked heels in Chestermere?",
        answer: "Yes. We gently reduce hard skin on the heels, moisturize and give you simple tips to keep cracks from returning.",
      },
      {
        question: "How soon can I get an appointment in Chestermere?",
        answer: "Availability changes week to week. Request a visit online or call or text us, and we will offer the closest available time.",
      },
    ],
    services: ["corn-and-callus-care-calgary", "ingrown-toenail-care-calgary", "diabetic-foot-care-calgary"],
  },
  {
    slug: "cochrane",
    town: "Cochrane",
    title: "Mobile Foot Care Nurse in Cochrane, AB | Foot Aid",
    h1: "Mobile Foot Care in Cochrane",
    description: locDesc("Cochrane"),
    intro: [
      "Cochrane sits west of Calgary in the Bow River valley, with an active community that spends plenty of time hiking, walking and on its feet. Foot Aid helps Cochrane residents keep their feet comfortable with professional foot care delivered to their door.",
      "Our foot care nurse visits homes, seniors' residences and care facilities in Cochrane for routine nail care, ingrown and thick toenails, Onyfix nail correction and diabetic foot care.",
    ],
    visits:
      "Active Cochrane clients often book for recurring ingrown toenails or calluses from hiking boots, while others book senior foot care for themselves or a parent. Every first visit starts with a free foot assessment for new clients, so we can plan care around your needs.",
    travel:
      "Cochrane visits are grouped on scheduled days to the west of Calgary. Rural properties are welcome; please share clear directions or a landmark when you book so your nurse can find you easily.",
    faqs: [
      {
        question: "Do you offer Onyfix in Cochrane?",
        answer: "Yes. Onyfix nail correction can be applied during a home visit in Cochrane. We will assess your nail first to make sure it is suitable.",
      },
      {
        question: "Can you visit acreages outside Cochrane town limits?",
        answer: "Often, yes. Share your address when you book and we will confirm whether it is within our current service area.",
      },
    ],
    services: ["ingrown-toenail-care-calgary", "onyfix-calgary", "corn-and-callus-care-calgary"],
  },
  {
    slug: "okotoks",
    town: "Okotoks",
    title: "Mobile Foot Care Nurse in Okotoks, AB | Foot Aid",
    h1: "Mobile Foot Care in Okotoks",
    description: locDesc("Okotoks"),
    intro: [
      "Okotoks, south of Calgary along the Sheep River, is home to many retirees and multi-generational families. Foot Aid brings nurse-led foot care to Okotoks so residents do not need to travel into Calgary for nail and skin care.",
      "We visit Okotoks homes, retirement residences and care facilities to provide senior foot care, diabetic foot care, thick toenail care and corn and callus care.",
    ],
    visits:
      "Many Okotoks clients choose regular visits every six to ten weeks to keep thick or curved nails under control. Families often book on behalf of a parent, and residences can schedule several residents on one day for convenience.",
    travel:
      "Okotoks appointments are planned on set days south of Calgary. Let us know if your home has stairs, a ramp or any access needs, so we can set up care in the most comfortable spot.",
    faqs: [
      {
        question: "Do you visit retirement residences in Okotoks?",
        answer: "Yes. We can visit residents in their suites. Please include the residence name and suite number when booking.",
      },
      {
        question: "Can family members book foot care for a parent in Okotoks?",
        answer: "Yes. Use the booking form with your parent's address, and add your own contact details in the notes so we can keep you updated.",
      },
    ],
    services: ["senior-foot-care-calgary", "diabetic-foot-care-calgary", "thick-toenail-care-calgary"],
  },
  {
    slug: "strathmore",
    town: "Strathmore",
    title: "Mobile Foot Care Nurse in Strathmore, AB | Foot Aid",
    h1: "Mobile Foot Care in Strathmore",
    description: locDesc("Strathmore"),
    intro: [
      "Strathmore is a farming and family community east of Calgary along the Trans-Canada Highway. For many residents, a trip into the city just for foot care is a long day. Foot Aid's mobile nurse brings that care to Strathmore instead.",
      "We provide diabetic foot care, senior foot care, routine nail trimming and treatment for corns, calluses and ingrown toenails at homes and care facilities in and around Strathmore.",
    ],
    visits:
      "Strathmore clients often book diabetic foot care and regular nail care, especially when getting into Calgary is difficult. We also visit people who are recovering at home and residents of local care facilities.",
    travel:
      "Strathmore is further from Calgary, so we plan visits on scheduled days and may group nearby appointments. Book a little in advance where possible, and include clear directions for rural addresses.",
    faqs: [
      {
        question: "How far outside Calgary do you travel?",
        answer: "We regularly serve Strathmore and the surrounding area. Contact us with your address and we will confirm whether we can reach you.",
      },
      {
        question: "Is diabetic foot care available in Strathmore?",
        answer: "Yes. Our nurse provides full diabetic foot care in Strathmore, including nail and skin care and a careful foot check at every visit.",
      },
    ],
    services: ["diabetic-foot-care-calgary", "senior-foot-care-calgary", "corn-and-callus-care-calgary"],
  },
];

export const serviceLandingBySlug = (slug: string) => SERVICE_PAGES.find((p) => p.slug === slug);
export const locationBySlug = (slug: string) => LOCATION_PAGES.find((p) => p.slug === slug);

/** Maps a service record (admin slug) to its dedicated page, if one exists. */
export function landingForServiceSlug(serviceSlug: string) {
  return SERVICE_PAGES.find((p) => p.serviceSlugs.includes(serviceSlug));
}

/** Link target for a service card: dedicated page when available, otherwise the /services anchor. */
export function serviceHref(serviceSlug: string) {
  const page = landingForServiceSlug(serviceSlug);
  return page ? `/${page.slug}` : `/services#${serviceSlug}`;
}

/** Alt text for service images, keyed by the admin service slug. */
export const SERVICE_IMAGE_ALT: Record<string, string> = {
  "free-foot-assessment": "Nurse assessing a client's foot, skin and nails during a free foot assessment",
  "routine-foot-nail-care": "Nurse trimming and filing a client's toenails during a routine home visit",
  "diabetic-foot-care": "Nurse checking a diabetic client's foot for early warning signs",
  "senior-foot-care": "Foot care nurse caring for a senior client's feet at home",
  "thickened-nail-care": "Nurse reducing a thick, discoloured toenail with clean instruments",
  "ingrown-nail-care": "Close view of ingrown toenail care being performed by a foot care nurse",
  "callus-care": "Nurse treating a callus on the heel",
  "corn-care": "Nurse relieving a corn on the toe",
  "involuted-nail-care": "Curved involuted toenail being assessed",
  "onyfix-correction": "Onyfix brace applied to a toenail",
};

export const serviceImageAlt = (slug: string, title: string) =>
  SERVICE_IMAGE_ALT[slug] ?? `${title} provided by a mobile foot care nurse in Calgary`;

/** Town name -> location page path (Calgary is the main service area, so it has no separate page). */
export function locationHref(town: string) {
  if (!LOCATIONS_ENABLED) return null;
  const page = LOCATION_PAGES.find((p) => p.town.toLowerCase() === town.trim().toLowerCase());
  return page ? `/locations/${page.slug}` : null;
}
