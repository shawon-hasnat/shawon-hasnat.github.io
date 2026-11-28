/* Study Abroad Guide — ব্যাচ ৬ (শেষ): রাশিয়া, তাইওয়ান, মালয়েশিয়া, সিঙ্গাপুর, নিউজিল্যান্ড।
   সোর্স: দূতাবাস, Campus France, EMGS, ICA Singapore, Russian Government Scholarship portal (education-in-russia.com), Taiwan MOE, EU Study in Europe। যা নিশ্চিত হয়নি তা "যাচাই চলছে" বা "অফিশিয়াল সাইটে দেখুন" লেখা। */
(function () {
var C = window.HUB_C = window.HUB_C || [];
var I = window.HUB.items;
function S(bn, en, rows) { return { h: { bn: bn, en: en }, p: rows.map(function (r) { return { bn: r[0], en: r[1] }; }) }; }
function L(t, url) { return { t: t, url: url }; }
function M(kb, ke, vb, ve) { return { k: { bn: kb, en: ke }, v: { bn: vb, en: ve } }; }
var V = "2026-11-28";
var PEND = ["এই অংশের তথ্য অফিশিয়াল সোর্স থেকে যাচাই চলছে।", "Information for this part is still being verified from official sources."];





C.push({
  id: "russia", e: "🇷🇺", region: "europe", verified: V,
  t: { bn: "রাশিয়া", en: "Russia" },
  tag: { bn: "Russian Government Scholarship (সরকারি কোটা)", en: "Russian Government Scholarship (quota)" },
  facts: [
    { k: { bn: "আবেদন পোর্টাল", en: "Portal" }, v: { bn: "education-in-russia.com", en: "education-in-russia.com" } },
    { k: { bn: "স্তর", en: "Levels" }, v: { bn: "ব্যাচেলর, মাস্টার্স, রেসিডেন্সি", en: "Bachelor, Master's, Residency" } }
  ],
  secs: [
    S("পরিচিতি", "Overview", [["রাশিয়ার সরকারি স্কলারশিপে আবেদন education-in-russia.com পোর্টালে হয়। এখানের বিস্তারিত তথ্য নেওয়া হয়েছে একটি তাইওয়ান-সংস্করণের অফিশিয়াল ঘোষণা থেকে। বাংলাদেশের জন্য আলাদা ঘোষণা আমি দেখিনি, তাই নিয়ম একই কি না নিশ্চিত নয়।", "Applications for the Russian government scholarship go through the education-in-russia.com portal. The details here come from an official Taiwan-edition announcement. I did not see a separate Bangladesh announcement, so the rules may differ."]]),
    S("স্কলারশিপ", "Scholarships", [
      ["সুবিধা (ওই ঘোষণা অনুযায়ী): পুরো ডিগ্রির টিউশন মওকুফ, সুযোগ থাকলে বিশ্ববিদ্যালয়ের হোস্টেল, রুশ নাগরিকদের সমান মাসিক ভাতা এবং রুশ ভাষায় দুর্বলদের জন্য এক বছরের ফ্রি প্রস্তুতি কোর্স।", "Benefits (per that announcement): full tuition waiver for the programme, a university dormitory subject to availability, a monthly stipend equal to Russian citizens', and a free one-year preparatory course for those with insufficient Russian."],
      ["২০২৬-২৭ চক্রে ওই সংস্করণের শেষ তারিখ ছিল ১৫ জানুয়ারি ২০২৬। বাংলাদেশের জন্য ২০২৭-২৮ এর তারিখ আমি পাইনি, তাই ডেডলাইন বসাইনি।", "In the 2026-27 cycle that edition's deadline was 15 January 2026. I did not find 2027-28 dates for Bangladesh, so no deadline is listed."]]),
    S("আবেদন প্রক্রিয়া", "Application process", [
      ["পোর্টালে রেজিস্টার করে ফর্ম পূরণ, পাসপোর্ট, ছবি ও সার্টিফিকেট-ট্রান্সক্রিপ্ট স্ক্যান আপলোড। সর্বোচ্চ ৬টি বিশ্ববিদ্যালয় পছন্দক্রমে দেওয়া যায়।", "Register on the portal, fill in the form and upload a passport scan, photo and certificates/transcripts. You can list up to six universities in order of preference."],
      ["পোর্টাল Gmail সাপোর্ট করে না, Yandex.ru বা mail.ru ইমেইল ব্যবহার করতে বলা হয়েছে। 'Draft' অবস্থায় থাকা আবেদন প্রক্রিয়া হয় না; স্ট্যাটাস 'Sent for review' করতে হবে।", "The portal does not support Gmail; a Yandex.ru or mail.ru address is advised. Applications left in 'Draft' are not processed; set the status to 'Sent for review'."]]),
    S("ভর্তির যোগ্যতা", "Admission requirements", [["সেপ্টেম্বর ১-এ রুশ শিক্ষাবর্ষ শুরুর আগে মাধ্যমিক শিক্ষা শেষ হতে হবে। HSC স্বীকৃতি যাচাই করিনি।", "Secondary education must be completed before 1 September, the start of the Russian academic year. HSC recognition was not verified."]]),
    S("খরচ", "Approximate cost", [PEND]),
    S("ভিসা", "Visa", [PEND]),
    S("ছাত্রজীবন", "Student life", [PEND]),
    S("সচরাচর প্রশ্ন", "FAQ", [["রুশ ভাষা না জানলে? সুবিধার তালিকায় এক বছরের ফ্রি প্রস্তুতি কোর্স আছে।", "No Russian? The benefits list a free one-year preparatory course."]])
  ],
  links: [L("Education in Russia portal", "https://education-in-russia.com")]
});

C.push({
  id: "taiwan", e: "🇹🇼", region: "asia", verified: V,
  t: { bn: "তাইওয়ান", en: "Taiwan" },
  tag: { bn: "Taiwan Scholarship (MOE)", en: "Taiwan Scholarship (MOE)" },
  facts: [
    { k: { bn: "আবেদন", en: "Apply" }, v: { bn: "taiwanscholarship.moe.gov.tw", en: "taiwanscholarship.moe.gov.tw" } },
    { k: { bn: "ব্যাচেলর", en: "Bachelor" }, v: { bn: "অন্তর্ভুক্ত (যুক্তরাজ্য সংস্করণে)", en: "Included (UK edition)" } }
  ],
  secs: [
    S("পরিচিতি", "Overview", [["আমি যে অফিশিয়াল গাইডলাইন পড়েছি তা শুধু যুক্তরাজ্যের পাসপোর্টধারীদের জন্য। বাংলাদেশের জন্য আলাদা সংস্করণ আমি দেখিনি, তাই বাংলাদেশিদের যোগ্যতা ও সুবিধার অংক এখানে লিখিনি।", "The official guideline I read is only for UK passport holders. I did not see a Bangladesh edition, so Bangladeshi eligibility and benefit amounts are not listed here."]]),
    S("স্কলারশিপ", "Scholarships", [["ওই সংস্করণ অনুযায়ী স্কলারশিপ ব্যাচেলর ও পোস্টগ্র্যাজুয়েট দুই স্তরেই দেওয়া হয় (ব্যাচেলর সর্বোচ্চ ৪ বছর)। আবেদন MOE ওয়েবসাইটে এবং আলাদাভাবে তাইওয়ানের বিশ্ববিদ্যালয়ে, প্রতিষ্ঠানের নিজস্ব ডেডলাইনে।", "In that edition the scholarship covers both bachelor's (up to 4 years) and postgraduate levels. You apply on the MOE website and separately to Taiwanese universities by their own deadlines."]]),
    S("ভর্তির যোগ্যতা", "Admission requirements", [PEND]),
    S("খরচ", "Approximate cost", [PEND]),
    S("ভিসা", "Visa", [PEND]),
    S("ছাত্রজীবন", "Student life", [PEND]),
    S("সচরাচর প্রশ্ন", "FAQ", [["বাংলাদেশিরা আবেদন করতে পারে কি? এটা আমি নিশ্চিত করিনি; MOE সাইট বা তাইওয়ানের প্রতিনিধি অফিসে দেখুন।", "Can Bangladeshis apply? I have not confirmed this; check the MOE site or Taiwan's representative office."]])
  ],
  links: [L("Taiwan Scholarship (MOE)", "https://taiwanscholarship.moe.gov.tw/Apply")]
});

C.push({
  id: "malaysia", e: "🇲🇾", region: "asia", verified: V,
  t: { bn: "মালয়েশিয়া", en: "Malaysia" },
  tag: { bn: "প্রতিষ্ঠান EMGS-এর মাধ্যমে ভিসা আবেদন করে", en: "Your institution applies for the visa via EMGS" },
  facts: [
    { k: { bn: "ভিসা প্রক্রিয়া", en: "Visa processing" }, v: { bn: "প্রায় ১৪ কার্যদিবস (EMGS)", en: "About 14 working days (EMGS)" } },
    { k: { bn: "আবেদনকারী", en: "Applicant" }, v: { bn: "প্রতিষ্ঠান", en: "The institution" } }
  ],
  secs: [
    S("পরিচিতি", "Overview", [["মালয়েশিয়ায় স্বীকৃত প্রতিষ্ঠানের অফার পাওয়ার পর প্রতিষ্ঠান নিজেই EMGS অনলাইন সিস্টেমে ভিসা আবেদন জমা দেয়; শিক্ষার্থী সরাসরি আবেদন করে না।", "After you receive an offer from a recognised Malaysian institution, the institution submits the visa application through the EMGS online system; students do not apply directly."]]),
    S("স্কলারশিপ", "Scholarships", [PEND]),
    S("ভর্তির যোগ্যতা", "Admission requirements", [PEND]),
    S("খরচ", "Approximate cost", [PEND]),
    S("ভিসা", "Visa", [
      ["ধাপ: অফার লেটার → প্রতিষ্ঠান EMGS-এ আবেদন → EMGS যাচাই (স্বাস্থ্য ও নিরাপত্তা পরীক্ষাসহ) → Visa Approval Letter (VAL)। জাতীয়তা অনুযায়ী ভিসা লাগলে VAL নিয়ে দূতাবাসে Single-Entry Visa।", "Steps: offer letter → institution applies to EMGS → EMGS review (including health and security checks) → Visa Approval Letter (VAL). If your nationality needs a visa, a Single-Entry Visa at an embassy with the VAL."],
      ["পৌঁছানোর ৭ কার্যদিবসের মধ্যে EMGS-অনুমোদিত ক্লিনিকে বাধ্যতামূলক স্বাস্থ্য পরীক্ষা, তারপর পাসপোর্টে স্টুডেন্ট পাস।", "Within 7 working days of arrival, a compulsory health screening at an EMGS-approved clinic, then the student pass is endorsed."],
      ["ফি: EMGS-এর তুলনা-টেবিলে USD ৩৭৩ (RM১,৬০০), কিন্তু একই লেখার টেক্সটে 'প্রায় USD ৩০০' লেখা, তাই অংক নিশ্চিত নয়। ওটা EMGS-এর নিজেদের প্রচারমূলক লেখা। অফিশিয়াল ফি-তালিকা visa.educationmalaysia.gov.my-তে দেখুন।", "Fee: EMGS's comparison table says USD 373 (RM1,600) but the text says about USD 300, so the figure is uncertain; it is also EMGS's own promotional article. See the official fee schedule at visa.educationmalaysia.gov.my."]]),
    S("ছাত্রজীবন", "Student life", [PEND]),
    S("সচরাচর প্রশ্ন", "FAQ", [["আমি কি নিজে ভিসা আবেদন করব? না, প্রতিষ্ঠান করে।", "Do I apply for the visa myself? No, your institution does."]])
  ],
  links: [
    L("EMGS visa portal", "https://visa.educationmalaysia.gov.my"),
    L("Education Malaysia", "https://educationmalaysia.gov.my")
  ]
});

C.push({
  id: "singapore", e: "🇸🇬", region: "asia", verified: V,
  t: { bn: "সিঙ্গাপুর", en: "Singapore" },
  tag: { bn: "ICA-র Student's Pass", en: "ICA Student's Pass" },
  facts: [
    { k: { bn: "প্রসেসিং ফি", en: "Processing fee" }, v: { bn: "S$৪৫ (অফেরতযোগ্য)", en: "S$45 (non-refundable)" } },
    { k: { bn: "আবেদনের সময়", en: "Apply" }, v: { bn: "কোর্সের ২–৩ মাস আগে", en: "2–3 months before the course" } }
  ],
  secs: [
    S("পরিচিতি", "Overview", [["অনুমোদিত উচ্চশিক্ষা প্রতিষ্ঠানে (স্থানীয় বিশ্ববিদ্যালয়, পলিটেকনিক ও অফশোর ক্যাম্পাস) পূর্ণকালীন শিক্ষার্থী হিসেবে ভর্তি হলে Student's Pass লাগে (ICA)।", "If you are accepted as a full-time student at an approved institute of higher learning (local universities, polytechnics and offshore campuses), you need a Student's Pass (ICA)."]]),
    S("স্কলারশিপ", "Scholarships", [PEND]),
    S("ভর্তির যোগ্যতা", "Admission requirements", [PEND]),
    S("খরচ", "Approximate cost", [PEND]),
    S("ভিসা", "Visa", [
      ["কোর্স শুরুর ২–৩ মাস আগে আবেদন। প্রসেসিং ফি S$৪৫। নতুন আবেদন সাধারণত ১ সপ্তাহে, ভিসা লাগলে ২ সপ্তাহে প্রক্রিয়া হয়।", "Apply 2 to 3 months before the course starts. S$45 processing fee. New applications are processed within 1 week, or 2 weeks if a visa is required."],
      ["ডকুমেন্ট: পাসপোর্টের তথ্যপাতা, প্রয়োজনে জন্ম সনদ, ব্যক্তিগত তথ্য (শিক্ষা, কর্ম, আর্থিক সহায়তা), সিঙ্গাপুরের ঠিকানা, ইমেইল ও ৩ মাসের মধ্যে তোলা ছবি। ইংরেজি ছাড়া ডকুমেন্টে অফিশিয়াল অনুবাদ লাগে।", "Documents: passport biodata page, birth certificate if applicable, personal details (education, employment, financial support), Singapore address, email and a photo taken within 3 months. Non-English documents need official translations."]]),
    S("ছাত্রজীবন", "Student life", [PEND]),
    S("সচরাচর প্রশ্ন", "FAQ", [["Student's Pass কাদের লাগে না? Dependant's Pass, Long-Term Visit Pass ও Immigration Exemption Order ধারীদের।", "Who is exempt? Holders of a Dependant's Pass, Long-Term Visit Pass or Immigration Exemption Order."]])
  ],
  links: [L("ICA: Student's Pass (IHL)", "https://www.ica.gov.sg/reside/STP/apply/IHL")]
});

C.push({
  id: "newzealand", e: "🇳🇿", region: "americas", verified: V,
  t: { bn: "নিউজিল্যান্ড", en: "New Zealand" },
  tag: { bn: "Immigration NZ-এর Fee Paying Student Visa", en: "Immigration NZ Fee Paying Student Visa" },
  facts: [
    { k: { bn: "ভিসা", en: "Visa" }, v: { bn: "Fee Paying Student Visa", en: "Fee Paying Student Visa" } },
    { k: { bn: "অফিশিয়াল সাইট", en: "Official site" }, v: { bn: "immigration.govt.nz", en: "immigration.govt.nz" } }
  ],
  secs: [
    S("পরিচিতি", "Overview", [["Immigration New Zealand-এর পেজে 'Fee Paying Student Visa' ও 'Student fund requirements' নামে অফিশিয়াল পেজ আছে। আমার টুলে ভেতরের তথ্য পড়া যায়নি, তাই কোনো অংক লিখিনি।", "Immigration New Zealand has official 'Fee Paying Student Visa' and 'Student fund requirements' pages. My tool could not read their content, so no figures are given."]]),
    S("স্কলারশিপ", "Scholarships", [PEND]),
    S("ভর্তির যোগ্যতা", "Admission requirements", [PEND]),
    S("খরচ", "Approximate cost", [PEND]),
    S("ভিসা", "Visa", [["জীবনযাত্রার খরচের প্রমাণ ও ফি নিচের অফিশিয়াল পেজে নিজে দেখে নিন।", "Check living-cost evidence and fees yourself on the official pages below."]]),
    S("ছাত্রজীবন", "Student life", [PEND]),
    S("সচরাচর প্রশ্ন", "FAQ", [["কোথায় দেখব? নিচের Immigration NZ লিংকে।", "Where do I look? The Immigration NZ links below."]])
  ],
  links: [
    L("Fee Paying Student Visa", "https://www.immigration.govt.nz/visas/fee-paying-student-visa/"),
    L("Student fund requirements", "https://immigration.govt.nz/process-to-apply/applying-for-a-visa/providing-evidence-and-documents-to-support-your-visa-application/student-fund-requirements/")
  ]
});
})();
