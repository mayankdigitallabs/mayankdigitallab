const subjectMenu = document.querySelector("#subjects-menu");
const programsMenu = document.querySelector("#programs-menu");
const navTriggers = document.querySelectorAll(".nav-trigger");
const navToggle = document.querySelector(".nav-toggle");
const navPanel = document.querySelector(".nav-panel");
const programPanels = document.querySelectorAll(".program-panel");
const programTabs = document.querySelectorAll(".tab-btn");
const stepsWrap = document.querySelector("#steps");
const tutorGrid = document.querySelector("#tutors-grid");
const faqGrid = document.querySelector("#faq-grid");
const modal = document.querySelector("#role-modal");
const openModalBtns = [
  document.querySelector("#open-modal"),
  document.querySelector("#hero-cta"),
  document.querySelector("#hero-card-cta"),
  document.querySelector("#cta-btn"),
].filter(Boolean);
const closeModal = document.querySelector("#close-modal");

const subjects = [
  { title: "Years 2-4", items: ["Maths", "English", "Coding"] },
  { title: "Years 5-6", items: ["Maths", "English", "NAPLAN", "Coding"] },
  { title: "Years 7-9", items: ["Maths", "English", "Science"] },
  { title: "Years 10-12", items: ["Maths", "English", "Chemistry", "Biology", "Physics"] },
  { title: "Exam Pathways", items: ["Selective", "Scholarship", "Entrance Exams"] },
];

const programs = [
  { title: "1-to-1 Tutoring", items: ["Primary", "Secondary", "Senior", "Online"] },
  { title: "Exam Prep", items: ["NAPLAN", "LANTITE", "ATAR", "Selective"] },
  { title: "Holiday Intensives", items: ["Maths Sprint", "Science Labs", "Essay Bootcamp"] },
  { title: "After School", items: ["Coding", "Creative Writing", "STEM Projects"] },
];

const programContent = {
  primary: [
    { title: "Confidence Builders", desc: "Warm, encouraging sessions that build number sense and literacy." },
    { title: "Homework Rescue", desc: "Weekly help with classroom tasks and study habits." },
    { title: "Creative STEM", desc: "Coding and science experiences that make learning fun." },
  ],
  secondary: [
    { title: "Structured Support", desc: "Curriculum-aligned tutoring for core subjects." },
    { title: "Skill Gaps", desc: "Targeted practice to close foundational gaps." },
    { title: "Assessment Prep", desc: "Revision cycles and mock tests." },
  ],
  senior: [
    { title: "Senior Mastery", desc: "Advanced tutoring for final-year subjects." },
    { title: "Study Systems", desc: "Time management, exam strategy, and feedback loops." },
    { title: "University Pathways", desc: "Guidance for future study and applications." },
  ],
  exam: [
    { title: "NAPLAN & Selective", desc: "Practice packs with timing and writing skills." },
    { title: "LANTITE", desc: "Literacy and numeracy readiness coaching." },
    { title: "ATAR", desc: "Exam planning, scaling advice, and revision sprints." },
  ],
};

const steps = [
  { title: "Discover", text: "Quick diagnostic to understand current level and learning style." },
  { title: "Match", text: "Pair with a tutor and create a weekly session plan." },
  { title: "Practice", text: "Adaptive quizzes and assignments build momentum." },
  { title: "Track", text: "Progress reports and parent updates every week." },
];

const tutors = [
  { name: "Dr. Amira Khan", role: "Senior Maths Mentor", focus: "Advanced problem solving" },
  { name: "Lucas Chen", role: "English Coach", focus: "Writing and comprehension" },
  { name: "Sophie Patel", role: "Science Tutor", focus: "Chemistry and Biology" },
  { name: "Ethan Rodriguez", role: "STEM Instructor", focus: "Coding and robotics" },
];

const faqs = [
  { q: "How are tutors selected?", a: "All tutors are screened for qualifications, teaching ability, and mentoring fit." },
  { q: "Can we change tutors?", a: "Yes. If the fit is not perfect, we match you with another tutor quickly." },
  { q: "Do you offer online and in-person?", a: "Programs are delivered online with optional in-person intensives." },
  { q: "How do reports work?", a: "You receive short summaries after every session plus a weekly progress report." },
];

function renderMegaMenu(list, mount) {
  if (!mount) return;
  mount.innerHTML = "";
  list.forEach((group) => {
    const card = document.createElement("div");
    card.className = "mega-card";
    card.innerHTML = `
      <h4>${group.title}</h4>
      ${group.items.map((item) => `<span>${item}</span>`).join("")}
    `;
    mount.appendChild(card);
  });
}

function renderProgramPanels() {
  Object.entries(programContent).forEach(([key, items]) => {
    const panel = document.querySelector(`#${key}`);
    if (!panel) return;
    panel.innerHTML = items
      .map(
        (item) => `
      <article class="program-card">
        <h4>${item.title}</h4>
        <p>${item.desc}</p>
      </article>
    `
      )
      .join("");
  });
}

function renderSteps() {
  if (!stepsWrap) return;
  stepsWrap.innerHTML = steps
    .map(
      (step, index) => `
    <div class="step-card">
      <span>Step ${index + 1}</span>
      <h3>${step.title}</h3>
      <p>${step.text}</p>
    </div>
  `
    )
    .join("");
}

function renderTutors() {
  if (!tutorGrid) return;
  tutorGrid.innerHTML = tutors
    .map(
      (tutor) => `
    <article class="tutor-card">
      <div class="avatar"><img src="assets/avatar-demo.svg" alt="Tutor avatar" /></div>
      <h4>${tutor.name}</h4>
      <p>${tutor.role}</p>
      <span>${tutor.focus}</span>
    </article>
  `
    )
    .join("");
}

function renderFaqs() {
  if (!faqGrid) return;
  faqGrid.innerHTML = faqs
    .map(
      (faq) => `
    <div class="faq-item">
      <h4>${faq.q} <span>+</span></h4>
      <p>${faq.a}</p>
    </div>
  `
    )
    .join("");
}

renderMegaMenu(subjects, subjectMenu);
renderMegaMenu(programs, programsMenu);
renderProgramPanels();
renderSteps();
renderTutors();
renderFaqs();

navTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const item = trigger.parentElement;
    const wasActive = item.classList.contains("active");
    document.querySelectorAll(".nav-item").forEach((navItem) => navItem.classList.remove("active"));
    if (!wasActive) item.classList.add("active");
  });
});

navToggle?.addEventListener("click", () => {
  const isOpen = navPanel.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

programTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    programTabs.forEach((btn) => btn.classList.remove("active"));
    programPanels.forEach((panel) => panel.classList.remove("active"));
    tab.classList.add("active");
    const panel = document.querySelector(`#${tab.dataset.tab}`);
    panel?.classList.add("active");
  });
});

faqGrid?.addEventListener("click", (event) => {
  const item = event.target.closest(".faq-item");
  if (!item) return;
  item.classList.toggle("active");
});

openModalBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
  });
});

closeModal?.addEventListener("click", () => {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
});

modal?.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
  }
});

window.addEventListener("click", (event) => {
  if (!event.target.closest(".nav-item")) {
    document.querySelectorAll(".nav-item").forEach((navItem) => navItem.classList.remove("active"));
  }
});
