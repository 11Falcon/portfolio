// ===== Translations =====
const I18N = {
  fr: {
    nav_about: "À propos", nav_projects: "Projets", nav_skills: "Compétences",
    nav_education: "Parcours", nav_contact: "Contact",
    hero_greeting: "Bonjour, je suis",
    hero_bio: "Ingénieur en Intelligence Artificielle & Data Science. Je conçois et évalue des systèmes basés sur les LLMs, du prototype à la production — évaluation de modèles frontier, MLOps, RAG et deep learning appliqué.",
    hero_location: "Vitry-sur-Seine, Île-de-France",
    hero_status: "AI Engineer @ Mistral AI",
    hero_cta1: "Voir mes projets", hero_cta2: "Me contacter",
    about_title: "À propos",
    about_p1: "Je suis ingénieur IA passionné par la transformation de problèmes métier complexes en solutions techniques concrètes. Mon expertise couvre l'ensemble du cycle de vie des modèles : de la recherche et du prototypage jusqu'au déploiement en production.",
    about_p2: "Aujourd'hui chez <strong>Mistral AI</strong>, je travaille sur l'évaluation de LLMs frontier. Auparavant, j'ai optimisé des pipelines d'inférence médicale en MLOps et construit des chatbots RAG en entreprise. J'aime apprendre vite, partager, et livrer.",
    native: "Langue maternelle",
    stat_exp: "Expériences pro", stat_speed: "Inférence accélérée", stat_time: "Temps de traitement réduit", stat_tech: "Technologies maîtrisées",
    projects_title: "Projets & Expériences", present: "Présent",
    proj1_title: "Évaluation de LLMs Frontier",
    proj1_b1: "Évaluation qualitative et quantitative de réponses générées par des LLMs frontier (pertinence, cohérence, alignement, sécurité).",
    proj1_b2: "Conception et optimisation de prompts complexes pour les benchmarks et l'amélioration des performances.",
    proj1_b3: "Définition de guidelines d'évaluation et de critères qualité pour les données d'entraînement.",
    proj2_title: "Pipeline MLOps de Segmentation Médicale", proj2_role: "Stagiaire MLOps · Île-de-France",
    proj2_b1: "Optimisation de modèles de segmentation médicale (U-Net) via TensorRT et ONNX, réduisant les temps d'inférence de 30%.",
    proj2_b2: "Mise en place d'un pipeline d'inférence en production via Triton Inference Server avec communication par sockets.",
    proj2_b3: "Augmentation et traitement de données échographiques pour l'entraînement des modèles.",
    proj2_b4: "Suivi expérimental et traçabilité des modèles avec MLflow et ClearML.",
    proj3_title: "Chatbot RAG & Digitalisation", proj3_role: "Ingénieur IA / Full Stack · Tanger, Maroc",
    proj3_b1: "Développement d'un chatbot IA basé sur RAG (Transformers, FAISS, LangChain) pour la recherche documentaire interne.",
    proj3_b2: "Digitalisation de processus d'habilitation avec Django, PostgreSQL et React, réduisant de 50% le temps de traitement.",
    proj3_b3: "Conception de scripts ETL et intégration d'APIs pour l'interopérabilité entre systèmes.",
    skills_title: "Compétences", skills_ml: "IA & Machine Learning", skills_lang: "Langages & Data",
    skills_ops: "MLOps & Cloud", skills_web: "Web & Frameworks", skills_soft: "Savoir-être & savoir-faire",
    soft1: "Autonomie & curiosité", soft2: "Esprit analytique", soft3: "Esprit d'équipe",
    soft4: "Force de proposition", soft5: "Résolution de problèmes complexes", soft6: "Veille technologique & recherche appliquée",
    education_title: "Parcours & Formation", present2: "Présent",
    edu1_title: "Master 2 — Intelligence Artificielle & Data Science", edu1_desc: "Graduate Programme — spécialisation avancée en IA.",
    edu2_title: "Diplôme d'Ingénieur — Grande École", edu2_desc: "Spécialité Intelligence Artificielle & Data Science.",
    extra: "Activités", edu3_title: "Engagement & certifications",
    edu3_desc: "Club Intelligence Artificielle (ENSAM) — projets IA & échanges internationaux A2IA · ALX Software Engineer · Volleyball en compétition.",
    contact_title: "Travaillons ensemble",
    contact_lead: "Une opportunité, un projet IA, ou simplement envie d'échanger ? Ma boîte mail est ouverte.",
    footer: "Conçu avec passion & un peu d'IA",
    roles: ["AI Engineer @ Mistral AI", "Spécialiste LLM & RAG", "Ingénieur MLOps", "Data Scientist"]
  },
  en: {
    nav_about: "About", nav_projects: "Projects", nav_skills: "Skills",
    nav_education: "Journey", nav_contact: "Contact",
    hero_greeting: "Hi, I'm",
    hero_bio: "Artificial Intelligence & Data Science Engineer. I design and evaluate LLM-based systems from prototype to production — frontier model evaluation, MLOps, RAG and applied deep learning.",
    hero_location: "Vitry-sur-Seine, Greater Paris",
    hero_status: "AI Engineer @ Mistral AI",
    hero_cta1: "View my projects", hero_cta2: "Get in touch",
    about_title: "About",
    about_p1: "I'm an AI engineer passionate about turning complex business problems into concrete technical solutions. My expertise spans the full model lifecycle: from research and prototyping all the way to production deployment.",
    about_p2: "Currently at <strong>Mistral AI</strong>, I work on evaluating frontier LLMs. Previously, I optimized medical inference pipelines in MLOps and built enterprise RAG chatbots. I love learning fast, sharing, and shipping.",
    native: "Native language",
    stat_exp: "Professional roles", stat_speed: "Faster inference", stat_time: "Processing time saved", stat_tech: "Technologies mastered",
    projects_title: "Projects & Experience", present: "Present",
    proj1_title: "Frontier LLM Evaluation",
    proj1_b1: "Qualitative and quantitative evaluation of responses generated by frontier LLMs (relevance, coherence, alignment, safety).",
    proj1_b2: "Designing and optimizing complex prompts for benchmarks and performance improvement.",
    proj1_b3: "Defining evaluation guidelines and quality criteria for training data.",
    proj2_title: "Medical Segmentation MLOps Pipeline", proj2_role: "MLOps Intern · Greater Paris",
    proj2_b1: "Optimized medical segmentation models (U-Net) via TensorRT and ONNX, reducing inference time by 30%.",
    proj2_b2: "Built a production inference pipeline using Triton Inference Server with socket communication.",
    proj2_b3: "Augmented and processed ultrasound data for model training.",
    proj2_b4: "Experiment tracking and model traceability with MLflow and ClearML.",
    proj3_title: "RAG Chatbot & Digitalization", proj3_role: "AI / Full Stack Engineer · Tangier, Morocco",
    proj3_b1: "Developed a RAG-based AI chatbot (Transformers, FAISS, LangChain) for internal document search.",
    proj3_b2: "Digitalized authorization processes with Django, PostgreSQL and React, cutting processing time by 50%.",
    proj3_b3: "Built ETL scripts and API integrations for cross-system interoperability.",
    skills_title: "Skills", skills_ml: "AI & Machine Learning", skills_lang: "Languages & Data",
    skills_ops: "MLOps & Cloud", skills_web: "Web & Frameworks", skills_soft: "Soft skills & strengths",
    soft1: "Autonomy & curiosity", soft2: "Analytical mindset", soft3: "Team spirit",
    soft4: "Proactive proposals", soft5: "Complex problem solving", soft6: "Tech watch & applied research",
    education_title: "Journey & Education",
    edu1_title: "Master 2 — Artificial Intelligence & Data Science", edu1_desc: "Graduate Programme — advanced AI specialization.",
    edu2_title: "Engineering Degree — Grande École", edu2_desc: "Major in Artificial Intelligence & Data Science.",
    extra: "Activities", edu3_title: "Involvement & certifications",
    edu3_desc: "AI Club (ENSAM) — AI projects & A2IA international exchanges · ALX Software Engineer · Competitive volleyball.",
    contact_title: "Let's work together",
    contact_lead: "An opportunity, an AI project, or just want to chat? My inbox is open.",
    footer: "Built with passion & a bit of AI",
    roles: ["AI Engineer @ Mistral AI", "LLM & RAG Specialist", "MLOps Engineer", "Data Scientist"]
  }
};

let currentLang = 'fr';

function applyLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (I18N[lang][key] !== undefined) el.innerHTML = I18N[lang][key];
  });
  // update toggle display
  const t = document.getElementById('langToggle');
  const other = lang === 'fr' ? 'EN' : 'FR';
  const active = lang.toUpperCase();
  t.querySelector('.lang-active').textContent = active;
  t.querySelector('.lang-inactive').textContent = other;
  // restart typing with new roles
  startTyping();
}

document.getElementById('langToggle').addEventListener('click', () => {
  applyLang(currentLang === 'fr' ? 'en' : 'fr');
});

// ===== Typing effect =====
let typeTimer;
function startTyping() {
  clearTimeout(typeTimer);
  const el = document.getElementById('roleText');
  const roles = I18N[currentLang].roles;
  let r = 0, c = 0, deleting = false;
  function tick() {
    const word = roles[r];
    if (!deleting) {
      el.textContent = word.slice(0, ++c);
      if (c === word.length) { deleting = true; typeTimer = setTimeout(tick, 1600); return; }
    } else {
      el.textContent = word.slice(0, --c);
      if (c === 0) { deleting = false; r = (r + 1) % roles.length; }
    }
    typeTimer = setTimeout(tick, deleting ? 45 : 85);
  }
  tick();
}

// ===== Nav scroll state =====
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 30);
});

// ===== Mobile menu =====
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.querySelector('.nav-links');
menuBtn.addEventListener('click', () => {
  menuBtn.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menuBtn.classList.remove('open');
  navLinks.classList.remove('open');
}));

// ===== Scroll reveal =====
const revealEls = document.querySelectorAll('.section-head, .about-text, .about-stats, .project-card, .skill-group, .soft-skills, .tl-item, .contact-lead');
revealEls.forEach(el => el.classList.add('reveal'));
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => io.observe(el));

// ===== Animated counters =====
const counters = document.querySelectorAll('.stat-num');
const cio = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target;
      const target = +el.getAttribute('data-count');
      let n = 0;
      const step = Math.max(1, Math.round(target / 40));
      const run = () => {
        n += step;
        if (n >= target) { el.textContent = target; }
        else { el.textContent = n; requestAnimationFrame(run); }
      };
      run();
      cio.unobserve(el);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => cio.observe(c));

// ===== Year =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Init =====
applyLang('fr');
