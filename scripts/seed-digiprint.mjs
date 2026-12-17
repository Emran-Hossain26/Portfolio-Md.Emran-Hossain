// Adds the DigiPrint project (published) and a DigiPrint blog post (DRAFT) to Supabase.
// Idempotent: upserts by slug, so re-running updates the same two rows.
// Content comes from D:\Help me emran\showcase (README/landing page) — nothing invented.
//
// Usage:  node scripts/seed-digiprint.mjs --confirm
import { readFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";

if (!process.argv.includes("--confirm")) {
  console.error("Pass --confirm to write the DigiPrint project + draft post.");
  process.exit(1);
}
for (const line of readFileSync(".env.local", "utf8").split(/\r?\n/)) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim().replace(/^"|"$/g, "");
}
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) throw new Error("Missing Supabase env in .env.local");
const db = createClient(url, key, { auth: { persistSession: false } });

const REPO = "https://github.com/Emran-Hossain26/DigiPrint-SMART-OFFICE-PRINTING-SYSTEM-";
const S = "/projects/digiprint";

const project = {
  slug: "digiprint",
  title_en: "DigiPrint — Smart Office Printing System",
  title_bn: "DigiPrint — স্মার্ট অফিস প্রিন্টিং সিস্টেম",
  problem_en:
    "Offices often have one USB printer on one desk and many people who need it. Sharing it meant buying an IP printer, installing drivers on every PC, or fighting Windows sharing settings — and colour ink was wasted on pages that did not need it.",
  problem_bn:
    "অফিসে সাধারণত একটি USB প্রিন্টার একজনের ডেস্কে থাকে, কিন্তু প্রিন্ট করতে হয় অনেককে। শেয়ার করতে হলে IP প্রিন্টার কিনতে হতো, প্রতিটি পিসিতে ড্রাইভার বসাতে হতো, নয়তো উইন্ডোজ শেয়ারিংয়ের ঝামেলা পোহাতে হতো — আর যেসব পেজে রঙের দরকার নেই সেগুলোতেও কালার কালি নষ্ট হতো।",
  solution_en:
    "DigiPrint shares a USB printer across the whole office network in minutes. A Host app runs on the printer PC and Client apps run on the other PCs. Send a document, preview every page (colour pages are detected automatically), choose colour or black and white, pages, copies and paper, then print. The file is deleted afterwards.",
  solution_bn:
    "DigiPrint কয়েক মিনিটেই একটি USB প্রিন্টার পুরো অফিস নেটওয়ার্কে শেয়ার করে। প্রিন্টার-পিসিতে চলে Host অ্যাপ, বাকি পিসিতে Client অ্যাপ। ডকুমেন্ট পাঠান, প্রতিটি পেজ প্রিভিউ দেখুন (কালার পেজ নিজে থেকেই চিহ্নিত হয়), কালার বা ব্ল্যাক-অ্যান্ড-হোয়াইট, পেজ, কপি ও পেপার বেছে প্রিন্ট দিন। প্রিন্টের পর ফাইল মুছে যায়।",
  result_en:
    "Released as free, open-source software (AGPL-3.0) with a proper Windows installer. Releases are built from the public repository by GitHub Actions, and auto-updates install only if digitally signed by the maintainer.",
  result_bn:
    "বিনামূল্যের ওপেন সোর্স সফটওয়্যার (AGPL-3.0) হিসেবে প্রকাশিত, সঙ্গে পূর্ণাঙ্গ উইন্ডোজ ইনস্টলার। রিলিজ GitHub Actions দিয়ে পাবলিক রিপোজিটরি থেকে বিল্ড হয়, আর অটো-আপডেট তখনই ইনস্টল হয় যখন তা মেইন্টেইনারের ডিজিটাল সিগনেচারে সাইন করা।",
  metrics: [
    { label: "License", value: "AGPL-3.0" },
    { label: "Platform", value: "Windows 10 / 11 / Server" },
    { label: "Documents leave the office", value: "Never" },
  ],
  tech: ["Windows", "WebView2", "GitHub Actions", "Open source"],
  media: "slides",
  slides: [
    { src: `${S}/print-light.png`, caption_en: "Print workspace — preview every page, see which have colour, choose how to print.", caption_bn: "প্রিন্ট ওয়ার্কস্পেস — প্রতিটি পেজ প্রিভিউ, কোন পেজে কালার আছে দেখুন, কীভাবে প্রিন্ট হবে বেছে নিন।" },
    { src: `${S}/print-dark.png`, caption_en: "Print workspace in dark mode (follows your Windows theme).", caption_bn: "ডার্ক মোডে প্রিন্ট ওয়ার্কস্পেস (উইন্ডোজ থিম অনুসরণ করে)।" },
    { src: `${S}/host-light.png`, caption_en: "Host console — network, printer queues, engine status and an always-on checklist.", caption_bn: "হোস্ট কনসোল — নেটওয়ার্ক, প্রিন্টার কিউ, ইঞ্জিন স্ট্যাটাস ও অলওয়েজ-অন চেকলিস্ট।" },
    { src: `${S}/host-dark.png`, caption_en: "Host console in dark mode.", caption_bn: "ডার্ক মোডে হোস্ট কনসোল।" },
    { src: `${S}/setup-light.png`, caption_en: "Client setup — connect a PC in under a minute with a live three-step connection test.", caption_bn: "ক্লায়েন্ট সেটআপ — লাইভ তিন-ধাপের কানেকশন টেস্টসহ এক মিনিটেরও কমে পিসি যুক্ত করুন।" },
    { src: `${S}/setup-dark.png`, caption_en: "Client setup in dark mode.", caption_bn: "ডার্ক মোডে ক্লায়েন্ট সেটআপ।" },
    { src: `${S}/installer-side.png`, caption_en: "Windows installer — welcome, licence, install location, shortcuts and a clean uninstall.", caption_bn: "উইন্ডোজ ইনস্টলার — ওয়েলকাম, লাইসেন্স, ইনস্টল লোকেশন, শর্টকাট ও পরিচ্ছন্ন আনইনস্টল।" },
  ],
  repo_url: REPO,
  live_url: "",
  demo_url: null,
  status: "completed",
  featured: true,
  cover_url: `${S}/print-light.png`,
  category: "Desktop app",
  project_type: "personal",
  role_en: "Designed, built and maintain it as a product of DigiSheba BD.",
  role_bn: "DigiSheba BD-র পণ্য হিসেবে ডিজাইন, তৈরি ও রক্ষণাবেক্ষণ করছি।",
  features_en: [
    "Works with any USB printer Windows can print to; Color and Grayscale queues are created for you",
    "Smart colour detection finds the pages that really need colour",
    "Real preview for PDF, Word, Excel, PowerPoint, images, text and HTML, with page range, copies and paper size",
    "Prints with the document's own fonts; Bangla and Unicode supported, with a notice if a font is missing",
    "Privacy first: file names redacted in logs, temp files wiped, passwords hashed, client config encrypted",
    "Safe auto-update: installs only if digitally signed by the maintainer",
    "Light and dark interface that follows the Windows theme",
    "Always-on Host: one click turns off Sleep and USB suspend on the printer PC",
  ].join("\n"),
  features_bn: [
    "উইন্ডোজ থেকে প্রিন্ট করা যায় এমন যেকোনো USB প্রিন্টারে কাজ করে; Color ও Grayscale কিউ নিজে থেকে তৈরি হয়",
    "স্মার্ট কালার ডিটেকশন — যে পেজে সত্যিই কালার দরকার শুধু সেগুলো খুঁজে বের করে",
    "PDF, Word, Excel, PowerPoint, ছবি, টেক্সট ও HTML-এর আসল প্রিভিউ, সঙ্গে পেজ রেঞ্জ, কপি ও পেপার সাইজ",
    "ডকুমেন্টের নিজস্ব ফন্টে প্রিন্ট; বাংলা ও ইউনিকোড সাপোর্ট, ফন্ট না থাকলে নোটিশ",
    "প্রাইভেসি আগে: লগে ফাইলের নাম ঢাকা, টেম্প ফাইল মুছে ফেলা, পাসওয়ার্ড হ্যাশড, ক্লায়েন্ট কনফিগ এনক্রিপ্টেড",
    "নিরাপদ অটো-আপডেট: মেইন্টেইনারের ডিজিটাল সিগনেচার থাকলেই কেবল ইনস্টল হয়",
    "উইন্ডোজ থিম অনুসরণকারী লাইট ও ডার্ক ইন্টারফেস",
    "অলওয়েজ-অন হোস্ট: এক ক্লিকে প্রিন্টার-পিসির Sleep ও USB suspend বন্ধ",
  ].join("\n"),
  seo_title_en: "DigiPrint — Share One USB Printer Across Your Office",
  seo_title_bn: "DigiPrint — একটি USB প্রিন্টার পুরো অফিসে শেয়ার করুন",
  seo_desc_en: "DigiPrint is a free, open-source (AGPL-3.0) Windows app that shares one USB printer with every PC in the office. Page preview, colour detection, Bangla support.",
  seo_desc_bn: "DigiPrint বিনামূল্যের ওপেন সোর্স (AGPL-3.0) উইন্ডোজ অ্যাপ, যা একটি USB প্রিন্টার অফিসের সব পিসিতে শেয়ার করে। পেজ প্রিভিউ, কালার ডিটেকশন ও বাংলা সাপোর্টসহ।",
  seo_keywords: "DigiPrint, office printing, USB printer sharing, print server, Windows, open source, Bangladesh",
  pub_status: "published",
  published: true,
  published_at: new Date().toISOString(),
  sort_order: 0,
};

const body_en = `Every small office has the same story: one USB printer sitting on one desk, and a dozen people who need it. The usual fixes are all a little painful. You can buy an IP printer, install drivers on every PC, or wrestle with Windows printer sharing until it works — until the next Windows update breaks it.

I built **DigiPrint** to make that problem boring. It shares a single USB printer with every PC on your office network in a few minutes, and it does not need an IP printer, per-PC drivers or sharing settings.

## How it works

DigiPrint has two parts:

- **Host** — runs on the PC that the printer is plugged into. It creates *Color* and *Grayscale* print queues for you and shows network, queue and engine status in one console.
- **Client** — runs on every other PC. Connecting takes under a minute and ends with a live three-step connection test.

Printing is three clicks:

1. **Send** — right-click any document and choose *Send to → DigiPrint*, or drag it into the window.
2. **Preview** — see every page. Colour pages are marked automatically, with a tip on how to save ink.
3. **Print** — pick colour or black and white, pages, copies and paper, and press Print. The file is deleted afterwards.

<!-- IMAGE: print workspace screenshot (light or dark) -->

## What it does well

- **Any USB printer.** If Windows can print to it, DigiPrint can share it.
- **Smart colour detection.** It finds the pages that really need colour, so you stop wasting colour ink on text-only pages.
- **A real preview.** PDF, Word, Excel, PowerPoint, images, text and HTML, with page range, copies and paper size.
- **Your fonts, your language.** It prints with the document's own fonts. Bangla and Unicode are supported, with a notice if a font is missing.
- **Always-on Host.** One click turns off Sleep and USB suspend on the printer PC, so printing is always ready.
- **Light and dark.** The interface follows your Windows theme.

<!-- IMAGE: host console screenshot -->

## Privacy and safety

Documents never leave your office network and are deleted after printing. File names are redacted in logs, temp files are wiped, passwords are hashed and client configuration is encrypted. Basic install information can be switched off during setup.

Updates are installed only if they are digitally signed by the maintainer, and then DigiPrint restarts itself. Releases are built from the public repository by GitHub Actions.

## A proper Windows installer

Setup walks through welcome, licence, install location and shortcuts, and uninstalls cleanly. WebView2 and Bangla fonts are added only if they are missing.

<!-- IMAGE: installer / client setup screenshot -->

## Free and open source

DigiPrint is released under the **GNU AGPL v3**. You can read the code, build it yourself or run it as it is. It works on Windows 10, 11 and Server.

- Source code: [DigiPrint on GitHub](${REPO})
- Case study: [DigiPrint project page](/projects/digiprint)

## Need it set up for you?

If you would rather not do the rollout yourself, DigiSheba BD can install and maintain DigiPrint for your office: remote setup of the Host and every Client, printer queues and team training, plus an annual maintenance contract (AMC) with updates, monitoring and priority support. A central dashboard for many offices (**DigiPrint Pro**) is planned.

[Get in touch](/contact), or [support the project](/support) if DigiPrint saves you time.
`;

const body_bn = `প্রতিটি ছোট অফিসের গল্প একই: একজনের ডেস্কে একটি USB প্রিন্টার, আর প্রিন্ট করতে হয় এক ডজন মানুষকে। সাধারণ সমাধানগুলো সবই কমবেশি ঝামেলার — IP প্রিন্টার কেনা, প্রতিটি পিসিতে ড্রাইভার বসানো, বা উইন্ডোজ প্রিন্টার শেয়ারিং নিয়ে কসরত করা, যা পরের উইন্ডোজ আপডেটেই আবার ভেঙে যেতে পারে।

এই সমস্যাকে একঘেয়ে রকমের সহজ করতে আমি তৈরি করেছি **DigiPrint**। এটি কয়েক মিনিটেই একটি USB প্রিন্টার অফিস নেটওয়ার্কের সব পিসিতে শেয়ার করে — IP প্রিন্টার, প্রতি পিসিতে ড্রাইভার বা শেয়ারিং সেটিং কিছুই লাগে না।

## কীভাবে কাজ করে

DigiPrint-এর দুটি অংশ:

- **Host** — যে পিসিতে প্রিন্টার লাগানো, সেখানে চলে। এটি আপনার জন্য *Color* ও *Grayscale* প্রিন্ট কিউ তৈরি করে এবং নেটওয়ার্ক, কিউ ও ইঞ্জিনের অবস্থা একটি কনসোলে দেখায়।
- **Client** — বাকি সব পিসিতে চলে। যুক্ত হতে এক মিনিটও লাগে না, শেষে থাকে লাইভ তিন-ধাপের কানেকশন টেস্ট।

প্রিন্ট করা মানে তিন ক্লিক:

1. **পাঠান** — যেকোনো ডকুমেন্টে রাইট-ক্লিক করে *Send to → DigiPrint* বেছে নিন, অথবা উইন্ডোতে টেনে আনুন।
2. **প্রিভিউ** — প্রতিটি পেজ দেখুন। কালার পেজ নিজে থেকেই চিহ্নিত হয়, সঙ্গে কালি বাঁচানোর টিপ।
3. **প্রিন্ট** — কালার বা ব্ল্যাক-অ্যান্ড-হোয়াইট, পেজ, কপি ও পেপার বেছে Print চাপুন। শেষে ফাইলটি মুছে যায়।

<!-- IMAGE: প্রিন্ট ওয়ার্কস্পেসের স্ক্রিনশট (লাইট বা ডার্ক) -->

## যা ভালোভাবে করে

- **যেকোনো USB প্রিন্টার।** উইন্ডোজ থেকে প্রিন্ট করা গেলে DigiPrint দিয়ে শেয়ার করা যাবে।
- **স্মার্ট কালার ডিটেকশন।** যে পেজে সত্যিই কালার দরকার শুধু সেগুলো খুঁজে বের করে, তাই শুধু লেখার পেজে কালার কালি নষ্ট হয় না।
- **আসল প্রিভিউ।** PDF, Word, Excel, PowerPoint, ছবি, টেক্সট ও HTML — সঙ্গে পেজ রেঞ্জ, কপি ও পেপার সাইজ।
- **আপনার ফন্ট, আপনার ভাষা।** ডকুমেন্টের নিজস্ব ফন্টেই প্রিন্ট হয়। বাংলা ও ইউনিকোড সাপোর্ট আছে; ফন্ট না থাকলে নোটিশ দেখায়।
- **অলওয়েজ-অন হোস্ট।** এক ক্লিকে প্রিন্টার-পিসির Sleep ও USB suspend বন্ধ হয়, ফলে প্রিন্ট সবসময় প্রস্তুত।
- **লাইট ও ডার্ক।** ইন্টারফেস আপনার উইন্ডোজ থিম অনুসরণ করে।

<!-- IMAGE: হোস্ট কনসোলের স্ক্রিনশট -->

## প্রাইভেসি ও নিরাপত্তা

ডকুমেন্ট কখনো আপনার অফিস নেটওয়ার্কের বাইরে যায় না, প্রিন্টের পর মুছে ফেলা হয়। লগে ফাইলের নাম ঢাকা থাকে, টেম্প ফাইল মুছে ফেলা হয়, পাসওয়ার্ড হ্যাশড এবং ক্লায়েন্ট কনফিগ এনক্রিপ্টেড। সেটআপের সময় বেসিক ইনস্টল তথ্য শেয়ার করা বন্ধ রাখা যায়।

আপডেট তখনই ইনস্টল হয় যখন তা মেইন্টেইনারের ডিজিটাল সিগনেচারে সাইন করা; তারপর DigiPrint নিজে থেকে রিস্টার্ট হয়। রিলিজ GitHub Actions দিয়ে পাবলিক রিপোজিটরি থেকে বিল্ড হয়।

## পূর্ণাঙ্গ উইন্ডোজ ইনস্টলার

সেটআপে থাকে ওয়েলকাম, লাইসেন্স, ইনস্টল লোকেশন ও শর্টকাট; আনইনস্টলও পরিচ্ছন্ন। WebView2 ও বাংলা ফন্ট শুধু না থাকলেই যোগ করা হয়।

<!-- IMAGE: ইনস্টলার / ক্লায়েন্ট সেটআপের স্ক্রিনশট -->

## বিনামূল্যের ও ওপেন সোর্স

DigiPrint **GNU AGPL v3** লাইসেন্সে প্রকাশিত। কোড পড়তে পারেন, নিজে বিল্ড করতে পারেন, কিংবা যেমন আছে তেমনই চালাতে পারেন। চলে Windows 10, 11 ও Server-এ।

- সোর্স কোড: [GitHub-এ DigiPrint](${REPO})
- কেস স্টাডি: [DigiPrint প্রজেক্ট পেজ](/bn/projects/digiprint)

## আপনার হয়ে সেটআপ করে দিতে হবে?

নিজে রোলআউট করতে না চাইলে DigiSheba BD আপনার অফিসে DigiPrint ইনস্টল ও রক্ষণাবেক্ষণ করে দিতে পারে: Host ও প্রতিটি Client-এর রিমোট সেটআপ, প্রিন্টার কিউ তৈরি ও টিম ট্রেনিং, সঙ্গে আপডেট, মনিটরিং ও অগ্রাধিকার সাপোর্টসহ বার্ষিক রক্ষণাবেক্ষণ চুক্তি (AMC)। একাধিক অফিসের জন্য সেন্ট্রাল ড্যাশবোর্ড (**DigiPrint Pro**) পরিকল্পনায় আছে।

[যোগাযোগ করুন](/bn/contact), অথবা DigiPrint আপনার সময় বাঁচালে [প্রজেক্টটিকে সহায়তা করুন](/bn/support)।
`;

const post = {
  slug: "digiprint-share-one-usb-printer-across-your-office",
  title_en: "DigiPrint: Share One USB Printer Across Your Whole Office",
  title_bn: "DigiPrint: একটি USB প্রিন্টার পুরো অফিসে শেয়ার করুন",
  body_en,
  body_bn,
  meta_en: "How I built a free, open-source tool that shares one USB printer with every PC in the office.",
  meta_bn: "একটি USB প্রিন্টার অফিসের সব পিসিতে শেয়ার করার বিনামূল্যের ওপেন সোর্স টুল আমি কীভাবে বানিয়েছি।",
  status: "draft", // switch to published in Admin -> Blog after adding images
  published: false,
  categories: ["Projects"],
  tags: ["DigiPrint", "Open source", "Printing", "Windows", "IT tools"],
  seo_title_en: "DigiPrint: Share One USB Printer Across Your Office",
  seo_title_bn: "DigiPrint: একটি USB প্রিন্টার পুরো অফিসে শেয়ার করুন",
  seo_desc_en: "DigiPrint is a free, open-source Windows app that shares one USB printer with every PC in the office — with page preview, colour detection and Bangla support.",
  seo_desc_bn: "DigiPrint বিনামূল্যের ওপেন সোর্স উইন্ডোজ অ্যাপ — একটি USB প্রিন্টার অফিসের সব পিসিতে শেয়ার করে; পেজ প্রিভিউ, কালার ডিটেকশন ও বাংলা সাপোর্টসহ।",
};

async function upsert(table, row) {
  let { error } = await db.from(table).upsert(row, { onConflict: "slug" });
  // Older DBs may lack newer optional columns: retry without any column the error names.
  for (let i = 0; error && i < 12; i++) {
    const m = error.message.match(/column "?([a-z_]+)"? (?:of relation|does not exist)|Could not find the '([a-z_]+)' column/i);
    const col = m && (m[1] || m[2]);
    if (!col || !(col in row)) break;
    console.warn(`  (${table}: column ${col} missing in DB, skipping it)`);
    delete row[col];
    ({ error } = await db.from(table).upsert(row, { onConflict: "slug" }));
  }
  if (error) throw new Error(`${table}/${row.slug}: ${error.message}`);
  console.log(`OK ${table}: ${row.slug}`);
}

await upsert("projects", project);
await upsert("posts", post);
