/* Texts added to the base translations in App.jsx. Bambara falls back to French. */

export const CATEGORIES = {
  sysgedoc: ["agents", "data", "web"], trafiq: ["vision", "agents"], koriaGroup: ["web"], startwise: ["agents"],
  gabesEye: ["vision", "data"], smartGreenCampus: ["iot", "agents"], cleanGreen: ["vision"],
  santeConnect: ["iot", "agents"], droneProject: ["vision", "iot"], smartRecruitment: ["agents", "vision"],
  aspireHealth: ["data"], healthyLiving: ["web", "data"], adventureHub: ["web"], beautyCenterMgmt: ["web"],
};

const fr = {
  available: "Disponible pour un stage (PFE)",
  openBadge: "Ouverte aux stages",
  stats: ["Projets", "Stages", "Prix"],
  featured: "Projet phare",
  filters: { all: "Tous", agents: "Agents & RAG", vision: "Vision", data: "Data & prévision", iot: "IoT", web: "Web & logiciel" },
  visit: "Voir le site",
  close: "Fermer",
  cv: "Télécharger mon CV",
  cvFile: "/CV_Gnine_Diarra_FR.pdf",
  theme: "Changer de thème",
  expLabel: "— Parcours",
  expTitle: ["Expérience", "& prix."],
  awardsTitle: "Prix et distinctions",
  experience: [
    { d: "Juin – juil. 2026", o: "Praxis Systems", p: "Dubaï", r: "Stagiaire ingénieure IA", t: "TRAFIQ : détection d'incidents routiers avec YOLO, LLM de vision, agent LangGraph et IA explicable." },
    { d: "Depuis janv. 2026", o: "KORIA GROUP", p: "Tunis", r: "Fondatrice et responsable technique", t: "Startup de conseil en IA et sa plateforme full-stack (Next.js, Django REST, PostgreSQL)." },
    { d: "Juin – août 2025", o: "SIKANET, avec Mali-Météo", p: "Bamako", r: "Stagiaire IA et IoT", t: "TerraMorph : drone agricole ESP32, capteurs et détection de maladies des plantes." },
    { d: "Août – sept. 2024", o: "LogoneDigital", p: "", r: "Stagiaire développeuse full-stack", t: "LearnRoom : plateforme d'archivage d'examens (Django, API REST)." },
    { d: "Juil. – août 2023", o: "EABTP", p: "Bamako", r: "Stagiaire en gestion de projet", t: "" },
  ],
  awards: [
    { y: "2026", t: "3e prix", d: "Smart & Green Campus, ESPRIT" },
    { y: "2025", t: "1er prix", d: "Hackathon Clean & Green" },
    { y: "2025", t: "Meilleure communication orale", d: "Colloque international EBC'2025, Hammamet" },
  ],
  terms: {
    "Deployed": "Déployé", "Internship": "Stage", "Online": "En ligne", "Academic": "Projet académique", "Completed": "Terminé",
    "3rd Prize": "3e prix", "1st Prize": "1er prix",
    "AI & Full-Stack Engineer": "Ingénieure IA & full-stack", "AI Engineering Intern": "Stagiaire ingénieure IA",
    "Founder & Technical Lead": "Fondatrice & resp. technique", "AI Engineer": "Ingénieure IA", "AI Engineer (team)": "Ingénieure IA (équipe)",
    "AI & IoT Engineer (team)": "Ingénieure IA & IoT (équipe)", "AI & IoT Engineer": "Ingénieure IA & IoT",
    "AI & Web Developer": "Développeuse IA & web", "Full-Stack Developer": "Développeuse full-stack", "Software Developer": "Développeuse logiciel",
    "Depuis / Since": "Depuis", "Pluie / Rain (days)": "Prévision pluie (jours)", "Prix / Prize": "Prix", "Prévision": "Modèles de prévision",
    "Rôles / Roles": "Rôles", "SPI (mois / months)": "Prévision sécheresse (mois)", "Stage / Internship": "Stage", "Vision": "Modèles de vision", "XAI": "Méthodes XAI",
    "Dubai": "Dubaï", "Africa": "Afrique",
  },
};

const en = {
  available: "Open to internships",
  openBadge: "Open to internships",
  stats: ["Projects", "Internships", "Awards"],
  featured: "Featured project",
  filters: { all: "All", agents: "Agents & RAG", vision: "Vision", data: "Data & forecasting", iot: "IoT", web: "Web & software" },
  visit: "Visit website",
  close: "Close",
  cv: "Download my CV",
  cvFile: "/CV_Gnine_Diarra_EN.pdf",
  theme: "Switch theme",
  expLabel: "— Background",
  expTitle: ["Experience", "& awards."],
  awardsTitle: "Awards",
  experience: [
    { d: "Jun – Jul 2026", o: "Praxis Systems", p: "Dubai", r: "AI Engineering Intern", t: "TRAFIQ: road incident detection with YOLO, a vision LLM, a LangGraph agent and explainable AI." },
    { d: "Since Jan 2026", o: "KORIA GROUP", p: "Tunis", r: "Founder & Technical Lead", t: "AI consulting startup and its full-stack platform (Next.js, Django REST, PostgreSQL)." },
    { d: "Jun – Aug 2025", o: "SIKANET, with Mali-Météo", p: "Bamako", r: "AI & IoT Intern", t: "TerraMorph: ESP32 agricultural drone, sensors and plant disease detection." },
    { d: "Aug – Sep 2024", o: "LogoneDigital", p: "", r: "Full-Stack Developer Intern", t: "LearnRoom: exam archive platform (Django, REST API)." },
    { d: "Jul – Aug 2023", o: "EABTP", p: "Bamako", r: "Project Management Intern", t: "" },
  ],
  awards: [
    { y: "2026", t: "3rd prize", d: "Smart & Green Campus, ESPRIT" },
    { y: "2025", t: "1st prize", d: "Clean & Green hackathon" },
    { y: "2025", t: "Best oral presentation", d: "EBC'2025 international conference, Hammamet" },
  ],
  terms: {
    "Autonomie": "Battery life", "Base de données": "Database", "CV traités": "CVs processed", "Capteurs": "Sensors",
    "Composants IA": "AI components", "Composants hardware": "Hardware parts", "Depuis / Since": "Since", "Durée": "Duration", "Détection": "Detection",
    "Gain temps": "Screening time", "IA": "AI", "Inspections analysées": "Inspections analysed", "KPIs suivis": "KPIs tracked", "Lignes de code": "Lines of code",
    "Modèle": "Model", "Modèles IA": "AI models", "Modèles ML": "ML models", "Pluie / Rain (days)": "Rain forecast (days)", "Portée": "Range",
    "Prix / Prize": "Prize", "Profils": "User profiles", "Précision": "Accuracy", "Prédiction": "Prediction", "Prévision": "Forecast models",
    "Réduction admin": "Less admin work", "Région": "Region", "Réseau": "Network", "Rôles / Roles": "User roles", "Rôles utilisateurs": "User roles",
    "SPI (mois / months)": "Drought forecast (months)", "Stage / Internship": "Internship", "Tables SQL": "SQL tables", "Tech IA/vision": "AI/vision tools",
    "Vision": "Vision models", "XAI": "XAI methods", "Établissements": "Establishments", "Optimisée": "Optimised", "Réadmission": "Readmission",
  },
};

const ar = {
  available: "متاحة للتدريب",
  openBadge: "متاحة للتدريب",
  stats: ["مشروع", "تدريبات", "جوائز"],
  featured: "المشروع الرئيسي",
  filters: { all: "الكل", agents: "الوكلاء وRAG", vision: "الرؤية الحاسوبية", data: "البيانات والتنبؤ", iot: "إنترنت الأشياء", web: "الويب والبرمجيات" },
  visit: "زيارة الموقع",
  close: "إغلاق",
  cv: "تحميل السيرة الذاتية",
  cvFile: "/CV_Gnine_Diarra_EN.pdf",
  theme: "تغيير المظهر",
  expLabel: "— المسيرة",
  expTitle: ["الخبرة", "والجوائز."],
  awardsTitle: "الجوائز",
  experience: [
    { d: "يونيو – يوليو 2026", o: "Praxis Systems", p: "دبي", r: "متدربة في هندسة الذكاء الاصطناعي", t: "TRAFIQ: كشف حوادث الطرق باستخدام YOLO ونموذج رؤية لغوي ووكيل LangGraph." },
    { d: "منذ يناير 2026", o: "KORIA GROUP", p: "تونس", r: "المؤسِّسة والمسؤولة التقنية", t: "شركة ناشئة للاستشارات في الذكاء الاصطناعي ومنصتها المتكاملة." },
    { d: "يونيو – أغسطس 2025", o: "SIKANET مع Mali-Météo", p: "باماكو", r: "متدربة في الذكاء الاصطناعي وإنترنت الأشياء", t: "TerraMorph: طائرة زراعية مسيّرة مع مستشعرات وكشف أمراض النباتات." },
    { d: "أغسطس – سبتمبر 2024", o: "LogoneDigital", p: "", r: "متدربة في التطوير المتكامل", t: "LearnRoom: منصة لأرشفة الامتحانات (Django)." },
    { d: "يوليو – أغسطس 2023", o: "EABTP", p: "باماكو", r: "متدربة في إدارة المشاريع", t: "" },
  ],
  awards: [
    { y: "2026", t: "الجائزة الثالثة", d: "Smart & Green Campus, ESPRIT" },
    { y: "2025", t: "الجائزة الأولى", d: "هاكاثون Clean & Green" },
    { y: "2025", t: "أفضل عرض شفهي", d: "المؤتمر الدولي EBC'2025، الحمامات" },
  ],
  terms: en.terms,
};

export const CONTENT = { en, fr, ar, bm: fr };
