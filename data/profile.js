/* CV & Profile Development — অফিশিয়াল পেজ দেখে যাচাই করা। */
(function () {
var I = window.HUB.items, V = "2026-11-29";
function M(kb, ke, vb, ve) { return { k: { bn: kb, en: ke }, v: { bn: vb, en: ve } }; }
var FREE = M("খরচ", "Cost", "ফ্রি", "Free");
I.push(
  { s: "profile", cat: "Academic CV", tags: ["europass", "cv", "cover letter"], featured: true, added: V, verified: V,
    t: { bn: "Europass CV ও কভার লেটার টুল", en: "Europass CV and cover letter tool" },
    d: { bn: "ইউরোপীয় কমিশনের এমপ্লয়মেন্ট বিভাগ পরিচালিত সাইট। প্রোফাইল থেকে বা শুরু থেকে একাধিক CV ও কভার লেটার বানানো যায়, ৩২টি ভাষায়। টুলগুলো ফ্রি কি না পেজে স্পষ্ট লেখা নেই, তাই ব্যবহারের আগে দেখে নিন।", en: "Run by the European Commission's employment directorate. Create one or many CVs and cover letters from a profile or from scratch, in 32 languages. The page does not say outright that the tools are free, so check before relying on it." },
    meta: [M("ধরন", "Type", "EU-এর সরকারি সাইট", "Official EU site"), M("খরচ", "Cost", "পেজে স্পষ্ট নয়", "Not stated on page")],
    url: "https://europass.europa.eu/en/europass-digital-tools" },
  { s: "profile", cat: "Research Experience", tags: ["orcid", "researcher id", "profile"], added: V, verified: V,
    t: { bn: "ORCID iD", en: "ORCID iD" },
    d: { bn: "গবেষকদের জন্য একটি অনন্য স্থায়ী আইডি, যা গবেষক ও তাঁর কাজকে যুক্ত করে। ব্যক্তির জন্য নিবন্ধন ও রেকর্ড রক্ষণাবেক্ষণ বিনামূল্যে।", en: "A unique, persistent identifier for researchers that links a researcher to their work. Registration and maintaining a record are free for individuals." },
    meta: [FREE, M("কার জন্য", "For", "গবেষক", "Researchers")],
    url: "https://info.orcid.org/what-is-orcid/" }
);
})();
