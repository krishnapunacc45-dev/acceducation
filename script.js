/* ACC Education website script */

/* ------------------------------------------------------------------
   COURSES: edit this list to change the classes shown on the website.
------------------------------------------------------------------- */
const COURSES = {
  "Computer": {
    note: "Computer classes include hands-on practice, expert trainers and a certificate on completion.",
    items: [
      { name: "Basic Computer and Office Package", text: "Computer fundamentals, Typeshala typing practice, MS Word, Excel, PowerPoint, email and internet.", tag: "Beginner friendly" },
      { name: "Accounting Package", text: "Computerized accounting with Tally ERP 9: vouchers, ledgers, billing and reports.", tag: "Tally" },
      { name: "Photoshop and Illustrator", text: "Design logos, posters and social media graphics with Photoshop and Illustrator.", tag: "Graphic design" },
      { name: "Video Editing", text: "Cut, add titles and sound, and export videos and reels for social media.", tag: "Creative" },
      { name: "Digital Marketing", text: "Promote a business online and build skills for social media marketing.", tag: "Career skill" },
      { name: "Web Design", text: "Build web pages with HTML, CSS and JavaScript.", tag: "HTML / CSS / JS" },
      { name: "Programming and Database", text: "Learn programming basics and how databases store and manage data.", tag: "Technical" },
      { name: "Basic AI", text: "Learn AI from the basics: use AI tools and ChatGPT for study, writing and daily work.", tag: "New skill" },
      { name: "Advanced AI", text: "Go deeper: better prompts, AI for content and business, and work automation.", tag: "New skill" }
    ]
  },
  "Japanese": {
    note: "Start from N5 and move up, or join the class for the exam you are preparing for. Speak, learn, listen and write in every class.",
    items: [
      { name: "Japanese N5", text: "Starter level: hiragana, katakana, basic grammar and everyday conversation.", tag: "JLPT" },
      { name: "Japanese N4", text: "Next level: wider grammar, kanji and longer conversations.", tag: "JLPT" },
      { name: "JFT-Basic", text: "Preparation for the Japan Foundation Test for Basic Japanese.", tag: "Exam prep" },
      { name: "Skill Test", text: "Preparation for the Japan skill test for working in Japan.", tag: "Exam prep" },
      { name: "Interview Preparation", text: "Practice answers, manners and speaking for Japanese job interviews.", tag: "Interview" }
    ]
  },
  "Korean": {
    note: "Korean classes from basic to advanced, with experienced teachers, practical learning and exam focus.",
    items: [
      { name: "EPS-TOPIK", text: "Preparation for the EPS Korean language exam for work in Korea.", tag: "EPS" },
      { name: "TOPIK Level Classes", text: "Level-wise Korean for the TOPIK exam, from beginner upward.", tag: "TOPIK" }
    ]
  },
  "English & Tests": {
    note: "Choose English for everyday speaking, or a test class for your target score. Good for students, job seekers and anyone planning to study abroad.",
    items: [
      { name: "English Language", text: "Speaking, listening, reading, writing, grammar and personality development.", tag: "Language" },
      { name: "IELTS", text: "Focused preparation with expert trainers for your target band.", tag: "Test prep" },
      { name: "PTE", text: "Focused practice for the PTE exam format to help you prove your English.", tag: "Test prep" }
    ]
  },
  "Tuition": {
    note: "Ask us about subjects, timing and fees for tuition classes.",
    items: [
      { name: "+2 Tuition Classes", text: "Tuition support for +2 students.", tag: "+2" },
      { name: "Bachelor Tuition Classes", text: "Tuition support for bachelor level students.", tag: "Bachelor" }
    ]
  }
};

/* ------------------------------------------------------------------
   ACTIVITY PICTURES
   To add a photo: put two copies in the "images/activities" folder, a small
   one (about 640 px, "src") and a large one (about 1400 px, "full"), then add
   one line below with the picture size (w, h), a caption and a group.
   Any new group name creates a new filter button automatically.
------------------------------------------------------------------- */
const GALLERY = [
  { src: "images/activities/certificate-1-s.jpg", full: "images/activities/certificate-1.jpg", w: 640, h: 640, caption: "Student receiving a computer course certificate", group: "Certificates" },
  { src: "images/activities/certificate-2-s.jpg", full: "images/activities/certificate-2.jpg", w: 480, h: 640, caption: "Computer course certificate handover", group: "Certificates" },
  { src: "images/activities/certificate-3-s.jpg", full: "images/activities/certificate-3.jpg", w: 640, h: 640, caption: "Certificate day at ACC Education", group: "Certificates" },
  { src: "images/activities/certificate-4-s.jpg", full: "images/activities/certificate-4.jpg", w: 640, h: 640, caption: "Computer course completed, Grade A", group: "Certificates" },
  { src: "images/activities/certificate-5-s.jpg", full: "images/activities/certificate-5.jpg", w: 640, h: 640, caption: "Student with certificate and founder", group: "Certificates" },
  { src: "images/activities/computer-course-s.jpg", full: "images/activities/computer-course.jpg", w: 485, h: 640, caption: "Computer Course: Office, Tally, design, web and AI", group: "Computer" },
  { src: "images/activities/basic-ai-class-s.jpg", full: "images/activities/basic-ai-class.jpg", w: 512, h: 640, caption: "Basic AI Class admissions open", group: "Computer" },
  { src: "images/activities/basic-computer-s.jpg", full: "images/activities/basic-computer.jpg", w: 640, h: 427, caption: "Basic Computer Classes", group: "Computer" },
  { src: "images/activities/dream-japan-s.jpg", full: "images/activities/dream-japan.jpg", w: 427, h: 640, caption: "Dream Japan: study pathway and language classes", group: "Japanese" },
  { src: "images/activities/japanese-class-s.jpg", full: "images/activities/japanese-class.jpg", w: 452, h: 640, caption: "Japanese Language Classes", group: "Japanese" },
  { src: "images/activities/korean-class-s.jpg", full: "images/activities/korean-class.jpg", w: 640, h: 640, caption: "Korean Language Class: EPS-TOPIK", group: "Korean" },
  { src: "images/activities/english-class-s.jpg", full: "images/activities/english-class.jpg", w: 485, h: 640, caption: "English Language Class", group: "English & Tests" },
  { src: "images/activities/ielts-pte-s.jpg", full: "images/activities/ielts-pte.jpg", w: 485, h: 640, caption: "IELTS and PTE Classes", group: "English & Tests" },
  { src: "images/activities/study-uk-s.jpg", full: "images/activities/study-uk.jpg", w: 427, h: 640, caption: "Study in the UK", group: "Study Abroad" },
  { src: "images/activities/study-malta-s.jpg", full: "images/activities/study-malta.jpg", w: 512, h: 640, caption: "Study in Malta", group: "Study Abroad" },
  { src: "images/activities/career-upgrade-s.jpg", full: "images/activities/career-upgrade.jpg", w: 640, h: 640, caption: "Computer, language, IELTS/PTE, tuition and skill training", group: "Institute" }
];

const PHONE_WA = "9779857071726"; // founder mobile with Nepal country code

const $ = (s) => document.querySelector(s);
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };

/* ---------- Mobile menu ---------- */
const navToggle = $("#navToggle"), nav = $("#nav");
navToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});
nav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") { nav.classList.remove("open"); navToggle.setAttribute("aria-expanded", "false"); }
});

/* ---------- Course tabs ---------- */
const tabs = $("#tabs"), panel = $("#panel");
const groups = Object.keys(COURSES);

function showGroup(name) {
  tabs.querySelectorAll(".tab").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.group === name)));
  panel.replaceChildren();
  const grid = el("div", "cards");
  COURSES[name].items.forEach((c) => {
    const card = el("article", "card");
    card.append(el("h3", "", c.name), el("p", "", c.text), el("span", "tag", c.tag));
    grid.append(card);
  });
  panel.append(grid, el("p", "panel-note", COURSES[name].note));
}
groups.forEach((g) => {
  const b = el("button", "tab", g);
  b.type = "button"; b.setAttribute("role", "tab"); b.dataset.group = g;
  b.addEventListener("click", () => showGroup(g));
  tabs.append(b);
});
showGroup(groups[0]);

/* ---------- Gallery + filters + lightbox ---------- */
const gallery = $("#gallery"), filters = $("#filters");
const lightbox = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCap");
let lastFocus = null;

function renderGallery(group) {
  gallery.replaceChildren();
  GALLERY.filter((g) => group === "All" || g.group === group).forEach((g) => {
    const b = el("button", "shot");
    b.type = "button";
    const img = document.createElement("img");
    img.src = g.src; img.alt = g.caption; img.loading = "lazy"; img.width = g.w; img.height = g.h;
    b.append(img, el("span", "", g.caption));
    b.addEventListener("click", () => openLightbox(g, b));
    gallery.append(b);
  });
}
["All", ...new Set(GALLERY.map((g) => g.group))].forEach((g, i) => {
  const b = el("button", "filter", g);
  b.type = "button"; b.setAttribute("aria-pressed", String(i === 0));
  b.addEventListener("click", () => {
    filters.querySelectorAll(".filter").forEach((x) => x.setAttribute("aria-pressed", "false"));
    b.setAttribute("aria-pressed", "true");
    renderGallery(g);
  });
  filters.append(b);
});
renderGallery("All");

function openLightbox(g, trigger) {
  lastFocus = trigger;
  lbImg.src = g.full || g.src; lbImg.alt = g.caption; lbCap.textContent = g.caption;
  lightbox.hidden = false;
  $("#lbClose").focus();
}
function closeLightbox() { lightbox.hidden = true; if (lastFocus) lastFocus.focus(); }
$("#lbClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !lightbox.hidden) closeLightbox(); });

/* ---------- Inquiry form ---------- */
const select = $("#fCourse");
select.append(new Option("Choose a course", ""));
groups.forEach((g) => {
  const og = document.createElement("optgroup"); og.label = g;
  COURSES[g].items.forEach((c) => og.append(new Option(c.name, c.name)));
  select.append(og);
});
select.append(new Option("Study abroad guidance", "Study abroad guidance"));

const form = $("#inquiry"), err = $("#formError"), result = $("#result");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("#fName").value.trim(), phone = $("#fPhone").value.trim(), course = select.value, msg = $("#fMsg").value.trim();
  if (!name || !phone || !course) {
    err.textContent = "Please fill in your name, phone number and the course you want.";
    result.hidden = true; return;
  }
  if (!/^[0-9+\-\s]{7,16}$/.test(phone)) {
    err.textContent = "Enter a valid phone number, using digits only.";
    result.hidden = true; return;
  }
  err.textContent = "";
  const text = `Hello ACC Education,\nName: ${name}\nPhone: ${phone}\nInterested in: ${course}` + (msg ? `\nMessage: ${msg}` : "");
  $("#resultText").textContent = text;
  $("#waLink").href = `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(text)}`;
  result.hidden = false;
});
$("#copyBtn").addEventListener("click", async (e) => {
  const btn = e.currentTarget;
  try { await navigator.clipboard.writeText($("#resultText").textContent); btn.textContent = "Copied"; }
  catch (_) { btn.textContent = "Select the text and copy"; }
  setTimeout(() => (btn.textContent = "Copy text"), 2000);
});

$("#year").textContent = new Date().getFullYear();
