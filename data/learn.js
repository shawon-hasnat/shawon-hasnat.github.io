/* Free Learning Hub — যাচাই করা ফ্রি লার্নিং রিসোর্স।
   প্রতিটির "ফ্রি" দাবি ওই প্ল্যাটফর্মের নিজস্ব অফিশিয়াল পেজ থেকে নেওয়া। সার্টিফিকেট ফ্রি কি না আলাদা করে লেখা। */
(function () {
var I = window.HUB.items, V = "2026-11-28";
function M(kb, ke, vb, ve) { return { k: { bn: kb, en: ke }, v: { bn: vb, en: ve } }; }
var FREE = M("খরচ", "Cost", "ফ্রি", "Free");
I.push(
  { s: "learn", cat: "Mathematics", tags: ["math", "science", "khan", "k-12", "sat"], featured: true, added: V, verified: V,
    t: { bn: "Khan Academy", en: "Khan Academy" },
    d: { bn: "অলাভজনক প্রতিষ্ঠান। নিজেদের ভাষ্য অনুযায়ী ৮৪০+ ফ্রি কোর্স: গণিত, বিজ্ঞান, কম্পিউটার সায়েন্স, অর্থনীতি ও টেস্ট প্রিপ (K-12 ও শুরুর কলেজ স্তর)।", en: "A nonprofit. By its own description 840+ free courses: mathematics, sciences, computer science, economics and test prep (K-12 and early college)." },
    meta: [FREE, M("ধরন", "Type", "অলাভজনক (501(c)(3))", "Nonprofit (501(c)(3))")],
    url: "https://www.khanacademy.org" },
  { s: "learn", cat: "Science", tags: ["mit", "ocw", "courses", "lecture", "university"], featured: true, added: V, verified: V,
    t: { bn: "MIT OpenCourseWare", en: "MIT OpenCourseWare" },
    d: { bn: "MIT-এর ২,৫০০-র বেশি কোর্সের উন্মুক্ত ও বিনামূল্যের উপকরণ। সতর্কতা: MIT এর জন্য কোনো ক্রেডিট বা সার্টিফিকেট দেয় না।", en: "A free and open collection of material from over 2,500 MIT courses. Note: MIT does not offer credit or certification for OCW." },
    meta: [FREE, M("সার্টিফিকেট", "Certificate", "নেই", "None")],
    url: "https://ocw.mit.edu" },
  { s: "learn", cat: "Programming", tags: ["cs50", "harvard", "computer science", "coding"], featured: true, added: V, verified: V,
    t: { bn: "CS50x (হার্ভার্ড)", en: "CS50x (Harvard)" },
    d: { bn: "কম্পিউটার সায়েন্সের ফ্রি কোর্স, আগের কোনো কোর্স লাগে না। নিজের গতিতে করা যায় (সাপ্তাহিক প্রব্লেম সেটে প্রায় ১০–২০ ঘণ্টা)। CS50 থেকে ফ্রি সার্টিফিকেট আছে; edX-এর ভেরিফায়েড সার্টিফিকেট পেইড।", en: "A free computer science course with no prerequisites, self-paced (about 10–20 hours per week for problem sets). A free certificate comes from CS50; edX's verified certificate is paid." },
    meta: [FREE, M("সার্টিফিকেট", "Certificate", "CS50-র ফ্রি; edX-এরটা পেইড", "Free from CS50; edX's is paid")],
    url: "https://cs50.harvard.edu/x/" },
  { s: "learn", cat: "Web Development", tags: ["freecodecamp", "coding", "javascript", "python", "web"], added: V, verified: V,
    t: { bn: "freeCodeCamp", en: "freeCodeCamp" },
    d: { bn: "অলাভজনক প্রতিষ্ঠান। ব্রাউজারে প্রজেক্ট বানিয়ে কোডিং শেখা। নিজেদের ভাষ্য: সবকিছু ১০০% ফ্রি, সাথে ফ্রি ভেরিফায়েড সার্টিফিকেশন। প্রতিটি সার্টিফিকেশনে প্রায় ৩০০ ঘণ্টা।", en: "A nonprofit. Learn to code by building projects in the browser. By its own description everything is 100% free, with free verified certifications. Each certification takes about 300 hours." },
    meta: [FREE, M("সার্টিফিকেট", "Certificate", "ফ্রি", "Free")],
    url: "https://www.freecodecamp.org" },
  { s: "learn", cat: { bn: "সরকারি (বাংলা)", en: "Government (Bangla)" }, tags: ["muktopaath", "bangla", "bangladesh", "a2i", "skills"], added: V, verified: V,
    t: { bn: "মুক্তপাঠ (Muktopaath)", en: "Muktopaath" },
    d: { bn: "বাংলাদেশ সরকারের বাংলা ই-লার্নিং প্ল্যাটফর্ম (a2i)। ২০০-র বেশি অনলাইন কোর্স, সম্পূর্ণ করলে ডাউনলোডযোগ্য সার্টিফিকেট। সব কোর্স ফ্রি কি না a2i-র লেখায় নেই, কোর্সের পেজে দেখে নিন।", en: "The Government of Bangladesh's Bangla e-learning platform (a2i). 200+ online courses with downloadable certificates on completion. The a2i article does not say all courses are free; check each course page." },
    meta: [M("ভাষা", "Language", "বাংলা", "Bangla"), M("খরচ", "Cost", "কোর্স অনুযায়ী দেখুন", "Check each course")],
    url: "https://muktopaath.gov.bd" },
  { s: "learn", cat: "Science", tags: ["edx", "audit", "university", "courses"], added: V, verified: V,
    t: { bn: "edX (Audit ট্র্যাক)", en: "edX (Audit track)" },
    d: { bn: "Audit ট্র্যাকে ফ্রি: রিডিং, ভিডিও লেকচার, আনগ্রেডেড প্র্যাকটিস ও ফোরাম। ফ্রি নয়: গ্রেডেড অ্যাসাইনমেন্ট ও সার্টিফিকেট। অ্যাক্সেস কোর্সের আনুমানিক সময়ের পর শেষ হয়।", en: "Free in the audit track: readings, video lectures, ungraded practice and forums. Not free: graded assignments and a certificate. Access ends after the estimated course length." },
    meta: [M("খরচ", "Cost", "Audit ফ্রি; সার্টিফিকেট পেইড", "Audit free; certificate paid"), M("সার্টিফিকেট", "Certificate", "Audit-এ নেই", "None in audit")],
    url: "https://support.edx.org/hc/en-us/articles/1500003964681-What-is-the-audit-track" }
);
})();
