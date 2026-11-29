/* Research Hub — অফিশিয়াল পেজ দেখে যাচাই করা। */
(function () {
var I = window.HUB.items, V = "2026-11-29";
function M(kb, ke, vb, ve) { return { k: { bn: kb, en: ke }, v: { bn: vb, en: ve } }; }
var FREE = M("খরচ", "Cost", "ফ্রি", "Free");
I.push(
  { s: "research", cat: "Scientific Journals", tags: ["doaj", "journals", "open access"], featured: true, added: V, verified: V,
    t: { bn: "DOAJ (Directory of Open Access Journals)", en: "DOAJ (Directory of Open Access Journals)" },
    d: { bn: "বিশ্বজুড়ে পিয়ার-রিভিউড ওপেন অ্যাক্সেস জার্নালের নির্ভরযোগ্য ইনডেক্স। DOAJ বলে তাদের প্রধান সেবা ও মেটাডেটা সবার জন্য উন্মুক্ত। জার্নালের সংখ্যা পেজে নেই।", en: "A trusted index of peer-reviewed open access journals worldwide. DOAJ says its primary services and metadata are open to everyone. The page gives no journal count." },
    meta: [FREE, M("ধরন", "Type", "জার্নাল ইনডেক্স", "Journal index")],
    url: "https://doaj.org" },
  { s: "research", cat: "Research Paper Search", tags: ["arxiv", "preprint", "papers"], added: V, verified: V,
    t: { bn: "arXiv (গবেষণাপত্র খোঁজা)", en: "arXiv (finding papers)" },
    d: { bn: "৩২ লক্ষ+ স্কলারলি আর্টিকেলের ফ্রি ওপেন-অ্যাক্সেস আর্কাইভ। সতর্কতা: arXiv নিজে পিয়ার-রিভিউ করে না, তাই প্রি-প্রিন্ট হিসেবে পড়ুন।", en: "A free open-access archive of 3.2 million+ scholarly articles. Note: arXiv does not peer-review, so read items as preprints." },
    meta: [FREE, M("পিয়ার রিভিউ", "Peer review", "নেই", "No")],
    url: "https://arxiv.org" },
  { s: "research", cat: "Citation and Referencing", tags: ["zotero", "reference manager", "citation"], added: V, verified: V,
    t: { bn: "Zotero", en: "Zotero" },
    d: { bn: "গবেষণা সংগ্রহ, সাজানো ও শেয়ার করার ফ্রি ও ওপেন-সোর্স টুল। অনলাইনে বই-আর্টিকেল দেখার সময় রেফারেন্স স্বয়ংক্রিয়ভাবে সংগ্রহ করে। ফ্রি স্টোরেজের পরিমাণ পেজে নেই, বেশি লাগলে আপগ্রেড পেইড।", en: "A free, open-source tool to collect, organise and share research. It can capture references automatically when you view books or articles online. The free storage amount is not stated; extra storage is an upgrade." },
    meta: [FREE, M("ধরন", "Type", "ওপেন-সোর্স", "Open source")],
    url: "https://www.zotero.org" }
);
})();
