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
   For a video, add  video: "videos/name.mp4"  and use "src" for its cover picture.
------------------------------------------------------------------- */
const GALLERY = [
  { src: "images/activities/study-new-zealand-2-s.jpg", full: "images/activities/study-new-zealand-2.jpg", w: 720, h: 900, caption: "Study in New Zealand: course selection, admission, SOP and visa", group: "Study Abroad" },
  { src: "images/activities/why-malta-s.jpg", full: "images/activities/why-malta.jpg", w: 862, h: 900, caption: "Why Malta? Study in Malta", group: "Study Abroad" },
  { src: "images/activities/study-malta-2-s.jpg", full: "images/activities/study-malta-2.jpg", w: 720, h: 900, caption: "Study in Malta: European education", group: "Study Abroad" },
  { src: "images/activities/study-japan-support-s.jpg", full: "images/activities/study-japan-support.jpg", w: 900, h: 600, caption: "Study in Japan: language, JFT/JLPT, SSW and visa support", group: "Study Abroad" },
  { src: "images/activities/study-japan-banner-s.jpg", full: "images/activities/study-japan-banner.jpg", w: 720, h: 900, caption: "Study in Japan: language classes and visas", group: "Study Abroad" },
  { src: "images/activities/japan-study-or-work-s.jpg", full: "images/activities/japan-study-or-work.jpg", w: 600, h: 900, caption: "Study or work in Japan", group: "Study Abroad" },
  { src: "images/activities/student-visa-april-2027-s.jpg", full: "images/activities/student-visa-april-2027.jpg", w: 600, h: 900, caption: "Student visa April 2027: COE, visa, NOC, N5/N4", group: "Study Abroad" },
  { src: "images/activities/korean-morning-batch-s.jpg", full: "images/activities/korean-morning-batch.jpg", w: 675, h: 900, caption: "Korean language class: new morning batch 6 to 7 AM", group: "Classes" },
  { src: "images/activities/japanese-korean-sunday-s.jpg", full: "images/activities/japanese-korean-sunday.jpg", w: 720, h: 900, caption: "Japanese and Korean classes: new batch every Sunday", group: "Classes" },
  { src: "images/activities/jft-online-s.jpg", full: "images/activities/jft-online.jpg", w: 600, h: 900, caption: "Online JFT preparation class", group: "Classes" },
  { src: "images/activities/japanese-skill-test-book-s.jpg", full: "images/activities/japanese-skill-test-book.jpg", w: 600, h: 900, caption: "Japanese skill test book available at ACC Education", group: "Classes" },
  { src: "images/activities/japanese-class-jlpt-s.jpg", full: "images/activities/japanese-class-jlpt.jpg", w: 600, h: 900, caption: "Japanese language class: JLPT N5, N4, N3", group: "Classes" },
  { src: "images/activities/japanese-class-jlpt-2-s.jpg", full: "images/activities/japanese-class-jlpt-2.jpg", w: 900, h: 900, caption: "Japanese language class: JLPT preparation", group: "Classes" },
  { src: "images/activities/japanese-class-n3-s.jpg", full: "images/activities/japanese-class-n3.jpg", w: 648, h: 900, caption: "Japanese language class: N5 to N3", group: "Classes" },
  { src: "images/activities/japanese-morning-class-s.jpg", full: "images/activities/japanese-morning-class.jpg", w: 600, h: 900, caption: "Japanese new class from 9 AM", group: "Classes" },
  { video: "videos/acc-reel-japan-visa.mp4", src: "images/activities/acc-reel-japan-visa-poster.jpg", w: 720, h: 1280, caption: "ACC Education reel: Japan student visa", group: "Videos" },
  { video: "videos/acc-reel-myth-fact.mp4", src: "images/activities/acc-reel-myth-fact-poster.jpg", w: 720, h: 1280, caption: "ACC Education reel: myth vs fact", group: "Videos" },
  { src: "images/activities/admission-open-s.jpg", full: "images/activities/admission-open.jpg", w: 899, h: 762, caption: "Admission open: computer, language, IELTS, PTE and +2 classes", group: "Admissions" },
  { src: "images/activities/our-services-s.jpg", full: "images/activities/our-services.jpg", w: 720, h: 900, caption: "Our study abroad services", group: "Study Abroad" },
  { src: "images/activities/upcoming-intake-s.jpg", full: "images/activities/upcoming-intake.jpg", w: 720, h: 900, caption: "Upcoming intakes: UK, Japan, Canada, Malta and New Zealand", group: "Study Abroad" },
  { src: "images/activities/free-counselling-s.jpg", full: "images/activities/free-counselling.jpg", w: 720, h: 900, caption: "Free study abroad counselling", group: "Study Abroad" },
  { src: "images/activities/study-japan-s.jpg", full: "images/activities/study-japan.jpg", w: 720, h: 900, caption: "Study in Japan", group: "Study Abroad" },
  { src: "images/activities/study-uk-s.jpg", full: "images/activities/study-uk.jpg", w: 720, h: 900, caption: "Study in the UK", group: "Study Abroad" },
  { src: "images/activities/study-canada-s.jpg", full: "images/activities/study-canada.jpg", w: 720, h: 900, caption: "Study in Canada", group: "Study Abroad" },
  { src: "images/activities/study-malta-s.jpg", full: "images/activities/study-malta.jpg", w: 720, h: 900, caption: "Study in Malta", group: "Study Abroad" },
  { src: "images/activities/study-new-zealand-s.jpg", full: "images/activities/study-new-zealand.jpg", w: 720, h: 900, caption: "Study in New Zealand", group: "Study Abroad" },
  { src: "images/activities/want-to-study-japan-s.jpg", full: "images/activities/want-to-study-japan.jpg", w: 720, h: 900, caption: "Want to study in Japan? Requirements", group: "Study Abroad" },
  { src: "images/activities/study-in-abroad-s.jpg", full: "images/activities/study-in-abroad.jpg", w: 900, h: 900, caption: "Study abroad: UK, Japan, Korea and Europe", group: "Study Abroad" },
  { src: "images/activities/bharna-khulyo-s.jpg", full: "images/activities/bharna-khulyo.jpg", w: 600, h: 900, caption: "Admission open in Butwal and Janakinagar", group: "Admissions" },
  { src: "images/activities/job-oriented-courses-s.jpg", full: "images/activities/job-oriented-courses.jpg", w: 636, h: 900, caption: "Job oriented courses", group: "Classes" },
  { src: "images/activities/computer-class-s.jpg", full: "images/activities/computer-class.jpg", w: 900, h: 600, caption: "Computer and language classes", group: "Classes" },
  { src: "images/activities/english-see-s.jpg", full: "images/activities/english-see.jpg", w: 900, h: 600, caption: "English language class for SEE students", group: "Classes" },
  { src: "images/activities/class-11-crash-s.jpg", full: "images/activities/class-11-crash.jpg", w: 675, h: 900, caption: "Class 11 crash tuition: Math and Chemistry", group: "Classes" },
  { src: "images/activities/ctevt-admission-s.jpg", full: "images/activities/ctevt-admission.jpg", w: 600, h: 900, caption: "CTEVT admission information session 2083", group: "Admissions" },
  { src: "images/activities/acc-founder-s.jpg", full: "images/activities/acc-founder.jpg", w: 600, h: 900, caption: "Founder Krishna Bahadur Pun", group: "Institute" },
  { src: "images/activities/nepal-japan-s.jpg", full: "images/activities/nepal-japan.jpg", w: 900, h: 900, caption: "Nepal and Japan friendship", group: "Institute" },
  { src: "images/activities/buddha-jayanti-s.jpg", full: "images/activities/buddha-jayanti.jpg", w: 720, h: 900, caption: "Happy Buddha Jayanti", group: "Greetings" },
  { src: "images/activities/birthday-greeting-s.jpg", full: "images/activities/birthday-greeting.jpg", w: 675, h: 900, caption: "Birthday greeting to Balendra Shah", group: "Greetings" },
  { src: "images/activities/acc-education-logo-s.jpg", full: "images/activities/acc-education-logo.jpg", w: 900, h: 421, caption: "A.C.C. Education", group: "Institute" },
  { src: "images/activities/acc-institute-logo-s.jpg", full: "images/activities/acc-institute-logo.jpg", w: 900, h: 505, caption: "ACC Institute", group: "Institute" },
  { src: "images/activities/office-contacts-s.jpg", full: "images/activities/office-contacts.jpg", w: 900, h: 101, caption: "Head office and branch office contacts", group: "Institute" },
  { video: "videos/plus2-tuition.mp4", src: "images/activities/plus2-tuition-poster.jpg", w: 720, h: 1280, caption: "+2 tuition class video: Management and Science", group: "Videos" },
  { video: "videos/japanese-n5.mp4", src: "images/activities/japanese-n5-poster.jpg", w: 1280, h: 720, caption: "Japanese N5 online class video", group: "Videos" },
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
  { src: "images/activities/study-uk-poster-s.jpg", full: "images/activities/study-uk-poster.jpg", w: 427, h: 640, caption: "Study in the UK", group: "Study Abroad" },
  { src: "images/activities/study-malta-poster-s.jpg", full: "images/activities/study-malta-poster.jpg", w: 512, h: 640, caption: "Study in Malta", group: "Study Abroad" },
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

/* ---------- Image slider ----------
   makeSlider(box, items): builds a sliding carousel inside "box".
   Arrows, dots, swipe, arrow keys and auto-play (stops while hovered or touched).
   How many pictures show at once is set in style.css with --per. */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function makeSlider(box, items, delay = 4000) {
  if (box._stop) box._stop();
  box.replaceChildren();
  const life = new AbortController(), on = { signal: life.signal }; // removes old listeners on rebuild
  const viewport = el("div", "slider-viewport");
  const track = el("div", "slider-track");
  viewport.append(track);
  items.forEach((g, i) => {
    if (g.video) {
      const s = el("div", "slide slide-video"), v = document.createElement("video");
      v.src = g.video; v.poster = g.src; v.controls = true; v.preload = "none"; v.playsInline = true;
      v.setAttribute("aria-label", g.caption);
      v.addEventListener("ended", () => { go(index + 1); restart(); });
      s.append(v, el("span", "", g.caption));
      track.append(s);
      return;
    }
    const b = el("button", "slide");
    b.type = "button";
    b.setAttribute("aria-label", `${g.caption} (picture ${i + 1} of ${items.length}), open larger`);
    const img = document.createElement("img");
    img.src = g.src; img.alt = g.caption; img.width = g.w; img.height = g.h;
    img.decoding = "async"; img.loading = i < 2 ? "eager" : "lazy"; img.draggable = false;
    b.append(img, el("span", "", g.caption));
    b.addEventListener("click", (e) => { if (moved) { e.preventDefault(); return; } openLightbox(g, b); });
    track.append(b);
  });
  const prev = el("button", "slider-arrow prev", "‹"), next = el("button", "slider-arrow next", "›");
  prev.type = next.type = "button";
  prev.setAttribute("aria-label", "Previous pictures"); next.setAttribute("aria-label", "Next pictures");
  const dots = el("div", "slider-dots"), count = el("p", "slider-count");
  box.append(viewport, prev, next, dots, count);

  let index = 0, timer = null, paused = false, moved = false;
  const per = () => parseInt(getComputedStyle(box).getPropertyValue("--per"), 10) || 1;
  const pages = () => Math.max(1, items.length - per() + 1);

  function go(i) {
    const n = pages();
    index = (i + n) % n;
    const slide = track.children[index];
    track.style.transform = `translateX(${-(slide ? slide.offsetLeft : 0)}px)`;
    [...track.children].forEach((s, k) => {
      const visible = k >= index && k < index + per();
      s.inert = !visible;
      const v = s.querySelector("video");
      if (v && !visible) v.pause();
      s.setAttribute("aria-hidden", String(!visible));
    });
    count.textContent = `${index + 1} / ${n}`;
    dots.querySelectorAll("button").forEach((d, k) => d.setAttribute("aria-current", String(k === index)));
  }
  function buildDots() {
    dots.replaceChildren();
    const n = pages();
    dots.hidden = prev.hidden = next.hidden = n < 2;
    for (let k = 0; k < n; k++) {
      const d = el("button", "dot");
      d.type = "button"; d.setAttribute("aria-label", `Go to picture ${k + 1}`);
      d.addEventListener("click", () => { go(k); restart(); });
      dots.append(d);
    }
    go(Math.min(index, n - 1));
  }
  const playing = () => [...track.querySelectorAll("video")].some((v) => !v.paused);
  function start() { if (!reduceMotion && !timer && pages() > 1) timer = setInterval(() => { if (!paused && !document.hidden && !playing()) go(index + 1); }, delay); }
  function stop() { clearInterval(timer); timer = null; }
  function restart() { stop(); start(); }

  prev.addEventListener("click", () => { go(index - 1); restart(); });
  next.addEventListener("click", () => { go(index + 1); restart(); });
  box.addEventListener("mouseenter", () => (paused = true), on);
  box.addEventListener("mouseleave", () => (paused = false), on);
  box.addEventListener("focusin", () => (paused = true), on);
  box.addEventListener("focusout", () => (paused = false), on);
  box.addEventListener("keydown", (e) => {
    if (e.target.tagName === "VIDEO") return;
    if (e.key === "ArrowLeft") { go(index - 1); restart(); }
    if (e.key === "ArrowRight") { go(index + 1); restart(); }
  }, on);

  /* swipe / drag */
  let startX = 0, dx = 0, dragging = false;
  viewport.addEventListener("pointerdown", (e) => {
    if (e.target.tagName === "VIDEO") return; // leave the video controls alone
    dragging = true; moved = false; startX = e.clientX; dx = 0; paused = true;
    track.style.transition = "none";
  });
  viewport.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    dx = e.clientX - startX;
    if (Math.abs(dx) > 8) moved = true;
    const base = track.children[index] ? track.children[index].offsetLeft : 0;
    track.style.transform = `translateX(${-base + dx}px)`;
  });
  const endDrag = () => {
    if (!dragging) return;
    dragging = false; paused = false; track.style.transition = "";
    if (dx < -50) go(index + 1); else if (dx > 50) go(index - 1); else go(index);
    restart();
    setTimeout(() => (moved = false), 0);
  };
  viewport.addEventListener("pointerup", endDrag);
  viewport.addEventListener("pointercancel", endDrag);
  viewport.addEventListener("pointerleave", endDrag);

  const onResize = () => buildDots();
  window.addEventListener("resize", onResize);
  box._stop = () => { stop(); life.abort(); window.removeEventListener("resize", onResize); };

  buildDots();
  start();
}

/* ---------- Gallery + filters + lightbox ---------- */
const gallery = $("#gallery"), filters = $("#filters");
const lightbox = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCap");
let lastFocus = null;

function renderGallery(group) {
  makeSlider(gallery, GALLERY.filter((g) => group === "All" || g.group === group));
}
makeSlider($("#abroadSlider"), GALLERY.filter((g) => g.group === "Study Abroad" && !g.video), 3500);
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
