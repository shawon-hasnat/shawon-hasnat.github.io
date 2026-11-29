/* ভরাট ১: যুক্তরাজ্য, কানাডা, অস্ট্রেলিয়া, যুক্তরাষ্ট্রের স্কলারশিপ/ভর্তির অংশ + প্রথম অফিশিয়াল ডেডলাইন (UCAS)।
   এটা countries5.js-এর পরে লোড হবে এবং আগের "যাচাই চলছে" অংশ বদলে দেয়। */
(function () {
var C = window.HUB_C || [], I = window.HUB.items, V = "2026-11-29";
function M(kb, ke, vb, ve) { return { k: { bn: kb, en: ke }, v: { bn: vb, en: ve } }; }
function get(id) { for (var i = 0; i < C.length; i++) if (C[i].id === id) return C[i]; return null; }
function setSec(id, en, bn, rows) {
  var c = get(id); if (!c) return;
  var p = rows.map(function (r) { return { bn: r[0], en: r[1] }; });
  for (var i = 0; i < c.secs.length; i++) if (c.secs[i].h.en === en) { c.secs[i].p = p; return; }
  c.secs.push({ h: { bn: bn, en: en }, p: p });
}
function link(id, t, url) { var c = get(id); if (c) c.links.push({ t: t, url: url }); }

setSec("uk", "Admission requirements", "ভর্তির যোগ্যতা", [
  ["UCAS ২০২৭ এন্ট্রি (অফিশিয়াল তারিখ): আবেদন ১২ মে ২০২৬ থেকে খোলা; অক্সফোর্ড, কেমব্রিজ ও বেশিরভাগ মেডিসিন-ডেন্টিস্ট্রি-ভেটেরিনারির Equal Consideration Date ১৫ অক্টোবর ২০২৬ (শেষ); বেশিরভাগ আন্ডারগ্র্যাজুয়েট কোর্সের ১৩ জানুয়ারি ২০২৭, বিকাল ৬টা (যুক্তরাজ্যের সময়)।", "UCAS 2027 entry (official dates): applications opened 12 May 2026; equal consideration date for Oxford, Cambridge and most medicine, dentistry and veterinary courses was 15 October 2026 (closed); for most undergraduate courses it is 13 January 2027, 18:00 UK time."],
  ["শেষ আবেদন ৩০ জুন ২০২৭ (এর পর ক্লিয়ারিং), ২০২৭ এন্ট্রির চূড়ান্ত তারিখ ২৩ সেপ্টেম্বর ২০২৭। UCAS বলে অনেক বিশ্ববিদ্যালয় আন্তর্জাতিক শিক্ষার্থীদের আবেদন পরেও নেয়; দেরি হলে আগে বিশ্ববিদ্যালয়ে ফাঁকা আসন আছে কি না জেনে নিন।", "Applications received by 30 June 2027 go to universities, after which they enter Clearing; the final date for 2027 entry is 23 September 2027. UCAS says many universities keep accepting international applications later; if you are late, ask first whether places remain."],
  ["HSC-র সমতুল্যতা ও নির্দিষ্ট গ্রেড-শর্ত বিশ্ববিদ্যালয়ভেদে আলাদা, আমি যাচাই করিনি।", "HSC equivalence and exact grade requirements differ by university and were not verified."]]);
setSec("uk", "Scholarships", "স্কলারশিপ", [
  ["Chevening (ব্রিটিশ সরকারি, FCDO): পেজে 'এক বছরের টিচড মাস্টার্স' খুঁজতে বলা আছে, অর্থাৎ ব্যাচেলরের জন্য নয়। ২০২৭-২৮ এর আবেদন বন্ধ; পরের তারিখ ঘোষণার অপেক্ষায়।", "Chevening (UK government, FCDO): the page tells applicants to look for one-year taught master's courses, so it is not for bachelor's. Applications for 2027-28 are closed; watch for the next opening."],
  ["ব্যাচেলরের জন্য যুক্তরাজ্যের সরকারি স্কলারশিপ আমি যাচাই করতে পারিনি; বিশ্ববিদ্যালয়ের নিজস্ব স্কলারশিপ তাদের সাইটে দেখুন।", "I could not verify a UK government scholarship for bachelor's; check each university's own scholarships."]]);
link("uk", "UCAS: dates and deadlines", "https://www.ucas.com/applying/applying-to-university/dates-and-deadlines-for-uni-applications");
link("uk", "Chevening Bangladesh", "https://www.chevening.org/scholarship/bangladesh/");

setSec("canada", "Scholarships", "স্কলারশিপ", [
  ["Lester B. Pearson International Scholarship (University of Toronto): চার বছরের টিউশন, বই, আনুষঙ্গিক ফি ও পূর্ণ রেসিডেন্স সহায়তা। শুধু U of T-তে প্রথম ডিগ্রি; স্কুল থেকে নমিনেশন লাগে, প্রতি স্কুল থেকে বছরে একজন।", "Lester B. Pearson International Scholarship (University of Toronto): four years of tuition, books, incidental fees and full residence support. Only for a first-entry degree at U of T; you must be nominated by your school, one student per school per year."],
  ["২০২৭ ভর্তির চক্র: স্কুল নমিনেশন ৯ অক্টোবর ২০২৬, ভর্তির আবেদন ১৬ অক্টোবর ২০২৬, স্কলারশিপের কাগজ ৬ নভেম্বর ২০২৬ (সব শেষ)। পরের চক্রের তারিখ U of T ঘোষণা করলে দেখুন।", "2027 intake cycle: school nomination 9 Oct 2026, admission application 16 Oct 2026, scholarship documents 6 Nov 2026 (all closed). See U of T for the next cycle's dates."]]);
link("canada", "U of T Pearson Scholarship", "https://future.utoronto.ca/pearson-scholarships");

setSec("australia", "Scholarships", "স্কলারশিপ", [
  ["Australia Awards (অস্ট্রেলিয়া সরকার): বাংলাদেশের অফিশিয়াল পেজ অনুযায়ী পূর্ণকালীন পোস্টগ্র্যাজুয়েট পড়াশোনার জন্য, 'বাংলাদেশি লিডারদের' জন্য; ব্যাচেলরের জন্য নয়। পেজে নির্দিষ্ট তারিখ নেই।", "Australia Awards (Australian government): per the official Bangladesh page, for full-time postgraduate study by 'Bangladeshi leaders', not for bachelor's. No dates are stated on the page."]]);
link("australia", "Australia Awards Bangladesh", "https://australiaawardsbangladesh.org/opportunities/");

setSec("usa", "Scholarships", "স্কলারশিপ", [
  ["যুক্তরাষ্ট্রে আন্ডারগ্র্যাজুয়েট সাহায্য বেশিরভাগই বিশ্ববিদ্যালয়ভিত্তিক (মেরিট ও নিড-বেসড)। EducationUSA-র সাইটে বিশ্ববিদ্যালয়ের স্কলারশিপ তালিকা আছে; প্রতিটির তারিখ ও অংক আলাদা, তাই এখানে কিছু দেইনি।", "Undergraduate aid in the US is mostly university-based (merit and need-based). EducationUSA's site lists university scholarships; each has its own dates and amounts, so none are given here."]]);
link("usa", "EducationUSA scholarship listings", "https://educationusa.state.gov/scholarships");

I.push(
  { s: "guides", cat: { bn: "আবেদনের সময়সূচি", en: "Application timeline" }, tags: ["ucas", "uk", "deadline", "undergraduate"], featured: true, added: V, verified: V,
    deadline: "2027-01-13",
    t: { bn: "UCAS: বেশিরভাগ আন্ডারগ্র্যাজুয়েট কোর্সের Equal Consideration Date (২০২৭ এন্ট্রি)", en: "UCAS: equal consideration date for most undergraduate courses (2027 entry)" },
    d: { bn: "১৩ জানুয়ারি ২০২৭, বিকাল ৬টা (যুক্তরাজ্যের সময়)। অক্সফোর্ড, কেমব্রিজ ও বেশিরভাগ মেডিসিন-ডেন্টিস্ট্রি-ভেটেরিনারির তারিখ ১৫ অক্টোবর ২০২৬ ছিল (শেষ)। শেষ তারিখ পেরিয়েও কিছু বিশ্ববিদ্যালয় আন্তর্জাতিক আবেদন নেয়, তবে আগে জেনে নিন।", en: "13 January 2027, 18:00 UK time. For Oxford, Cambridge and most medicine, dentistry and veterinary courses it was 15 October 2026 (closed). Some universities accept international applications after the date, but ask first." },
    meta: [M("সূত্র", "Source", "UCAS অফিশিয়াল", "UCAS official"), M("দেশ", "Country", "যুক্তরাজ্য", "United Kingdom")],
    url: "https://www.ucas.com/applying/applying-to-university/dates-and-deadlines-for-uni-applications" },
  { s: "scholarships", cat: "Fully Funded", tags: ["canada", "bachelor", "pearson", "toronto"], added: V, verified: V,
    t: { bn: "Lester B. Pearson International Scholarship (কানাডা)", en: "Lester B. Pearson International Scholarship (Canada)" },
    d: { bn: "U of T-র চার বছরের টিউশন, বই ও রেসিডেন্সসহ স্কলারশিপ। স্কুল নমিনেশন লাগে। ২০২৭ চক্রের সব তারিখ শেষ; পরের চক্রের জন্য অপেক্ষা করুন।", en: "U of T scholarship covering four years of tuition, books and residence. School nomination required. All dates for the 2027 cycle have passed; wait for the next cycle." },
    meta: [M("দেশ", "Country", "কানাডা", "Canada"), M("স্তর", "Level", "ব্যাচেলর", "Bachelor"), M("ফান্ডিং", "Funding", "ফুল (৪ বছর)", "Full (4 years)")],
    url: "https://future.utoronto.ca/pearson-scholarships" },
  { s: "scholarships", cat: "Postgraduate", tags: ["uk", "chevening", "master", "government"], added: V, verified: V,
    t: { bn: "Chevening (যুক্তরাজ্য) – মাস্টার্সের জন্য", en: "Chevening (UK) – for master's" },
    d: { bn: "ব্রিটিশ সরকারের স্কলারশিপ, পেজ অনুযায়ী এক বছরের টিচড মাস্টার্সের জন্য, ব্যাচেলরের জন্য নয়। ২০২৭-২৮ এর আবেদন বন্ধ।", en: "UK government scholarship, per the page for one-year taught master's, not bachelor's. Applications for 2027-28 are closed." },
    meta: [M("দেশ", "Country", "যুক্তরাজ্য", "United Kingdom"), M("স্তর", "Level", "মাস্টার্স", "Master's"), M("ফান্ডিং", "Funding", "সরকারি", "Government")],
    url: "https://www.chevening.org/scholarship/bangladesh/" },
  { s: "scholarships", cat: "Postgraduate", tags: ["australia", "australia awards", "postgraduate", "government"], added: V, verified: V,
    t: { bn: "Australia Awards (অস্ট্রেলিয়া) – পোস্টগ্র্যাজুয়েট", en: "Australia Awards (Australia) – postgraduate" },
    d: { bn: "অস্ট্রেলিয়া সরকারের স্কলারশিপ, বাংলাদেশের অফিশিয়াল পেজ অনুযায়ী পূর্ণকালীন পোস্টগ্র্যাজুয়েটের জন্য। পেজে তারিখ নেই।", en: "Australian government scholarship, per the official Bangladesh page for full-time postgraduate study. No dates on the page." },
    meta: [M("দেশ", "Country", "অস্ট্রেলিয়া", "Australia"), M("স্তর", "Level", "পোস্টগ্র্যাজুয়েট", "Postgraduate"), M("ফান্ডিং", "Funding", "সরকারি", "Government")],
    url: "https://australiaawardsbangladesh.org/opportunities/" }
);
})();
