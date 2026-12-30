import { useState, useEffect, useRef } from "react";
import ChatBot from "./components/ChatBot";
import Experience from "./components/Experience";
import RichText from "./components/RichText";
import { CATEGORIES, CONTENT } from "./content";

/* ══════════════════════════════════════════════════════
   TRADUCTIONS — EN / FR / BM (Bambara) / AR (Arabe)
══════════════════════════════════════════════════════ */
const T = {
  en: {
    dir: "ltr",
    nav: ["About", "Skills", "Projects", "Contact"],
    greeting: "Hey, There! 👋",
    heroTitle: (name) => <>I Am <span className="cn">{name}</span>,<br />Engineer In<br /><span className="cr2">AI</span>.</>,
    heroSub: "I build intelligent systems and robust ML pipelines. Passionate about applied research and AI at scale.",
    cta1: "View my projects", cta2: "Contact me",
    aboutLabel: "— What I do",
    aboutTitle: <>Research &<br />Innovation.</>,
    cards: [
      { t: "AI & ML Research", d: "I explore and present applied work on deep learning models, focusing on efficiency, robustness and interpretability of systems." },
      { t: "AI Solutions for Business", d: "I design and deploy custom AI solutions that help businesses automate processes and stay competitive in a rapidly evolving digital landscape." },
    ],
    toolsTitle: "TOOLS I LOVE AND WORK WITH",
    projLabel: "— Projects",
    projTitle: <>My<br />Work.</>,
    projDetail: "Details",
    contactLabel: "— Let's collaborate",
    contactTitle: <>Let's<br />Talk.</>,
    contactSub: "Always open to discussing new opportunities, collaborations or just chatting about AI.",
    footerLeft: "© 2026 — Gniné Diarra",
    footerMid: "AI Engineer · Tunis, Tunisia",
    footerRight: "Made with ♡ & ☕",
    modalOverview: "Overview", modalDemo: "Live Demo",
    modalAbout: "— About the project", modalKeys: "— Key highlights",
    modalStack: "— Tech stack", modalMetrics: "— Metrics", modalPhoto: "Prize ceremony: the cheque and my certificate",
    modalYear: "Year", modalRole: "Role", modalStatus: "Status",
    modalCta: "▶ View live demo", modalLoading: "Loading demo...", modalOpen: "↗ Open",
    projects: {
      sysgedoc: {"nm": "SYSGEDOC — AI Platform for Mali-Météo", "dc": "Six-module AI platform designed and deployed for Mali-Météo, the national meteorological agency of Mali.", "desc_long": "SYSGEDOC brings document management, AI assistance and climate forecasting together in a single platform.\n\n1. Semantic search: OCR, embeddings and a vector database.\n2. RAG assistant: answers with cited sources and relevance scores, voice input with Whisper.\n3. Forecasting: drought (SPI index, Prophet, 12 months) and rainfall (XGBoost, 7 days), with an alert map.\n4. Scientific watch: AI-scored publications from arXiv, OpenAlex and Semantic Scholar.\n5. Administrative mail with e-signature.\n6. Electronic archiving with mobile scanning.", "highlights": ["Deployed for a national agency", "Verifiable answers: every source is cited", "Security: JWT, RLS, 7 roles and an audit log", "Two climate forecasting models"]},
      trafiq: {"nm": "TRAFIQ — Intelligent Traffic Monitoring", "dc": "Road incident detection with computer vision and explainable AI, built during my internship at Praxis Systems in Dubai.", "desc_long": "TRAFIQ analyses video streams to spot road incidents and help operators react.\n\nMy contribution is the AI side: a YOLO detector spots events, a vision LLM describes the scene, and a LangGraph agent assesses the risk and writes a report. Explainability methods show what drove each decision.\n\nThe platform was renamed TRAVIGI at the request of my internship supervisor; the demo shows it under that name.", "highlights": ["International internship, in English", "YOLO + vision LLM + LangGraph agent pipeline", "Explainable AI: EigenCAM, LIME, SHAP", "Real-time dashboard"]},
      koriaGroup: {"nm": "KORIA GROUP — AI Consulting Startup", "dc": "My AI consulting startup, focused on agriculture and Africa, with its own full-stack platform online.", "desc_long": "I founded KORIA GROUP to make AI useful to African organisations, especially in agriculture.\n\nI lead the platform's technical side: Next.js website and dashboard, Django REST API, JWT authentication and a PostgreSQL database.", "highlights": ["Founder and technical lead", "Full-stack platform deployed online", "AI consulting, AgTech and Africa"]},
      startwise: {"nm": "StartWise — Multi-Agent Startup Advisor", "dc": "A LLaMA 3 orchestrator coordinates six specialised agents to advise entrepreneurs.", "desc_long": "StartWise supports founders with several agents rather than a single chatbot.\n\nThe orchestrator analyses the request, hands it to the right agents, then combines their answers. A FAISS vector index serves as their memory.\n\n**My contribution:** I designed the Marketing agent (brand identity, positioning strategy, logo and visual generation, reports sent via Telegram), tested the platform end to end on very different cases (a luxury perfume brand and a biotech start-up), and prepared the pitch, the demo and the documentation.", "highlights": ["Orchestrator and six specialised agents", "FAISS vector memory", "ESPRIT academic project"]},
      gabesEye: {"nm": "GabèsEye — Pollution Monitoring Drone", "dc": "Pollution monitoring with a drone, image segmentation and forecasting, built at the H12 hackathon.", "desc_long": "GabèsEye combines drone images with AI models to track pollution.\n\nU-Net and YOLOv8 locate affected areas; LSTM, Prophet and XGBoost estimate how they will evolve.\n\n**My contribution:** all the AI work, from training the segmentation models to the forecasts. My teammates built the application.", "highlights": ["Segmentation with U-Net and YOLOv8", "Forecasting with LSTM, Prophet and XGBoost", "Prototype built at a hackathon"]},
      smartGreenCampus: {"nm": "Smart & Green Campus — 3rd Prize", "dc": "Connected campus combining a Cisco network, ESP32 sensors and AI agents for security and energy.", "desc_long": "This project links a campus's infrastructure to AI agents.\n\nESP32 sensors send data over a Cisco network; the agents use it to improve security and reduce energy consumption.", "highlights": ["3rd prize, ESPRIT 2026", "Network, sensors and AI combined", "Agents for security and energy"]},
      cleanGreen: {"nm": "Clean & Green — 1st Prize", "dc": "Waste detection with computer vision (ResNet50) and a mobile app, built in 48 hours.", "desc_long": "Our team won the Clean & Green hackathon with a mobile app that recognises waste.\n\nThe ResNet50 model and the app were built in 48 hours.", "highlights": ["1st prize, 2025 hackathon", "Image classification with ResNet50", "Mobile app delivered in 48 hours"]},
      santeConnect: { nm: "HEALTH CONNECT — AI-Driven Post-Hospitalization Monitoring", dc: "AI-powered post-hospital monitoring system integrating IoT, web platforms, developed with the Ministry of Health.", desc_long: "An innovative telemedicine system developed in collaboration with the Ministry of Health (Tunisia) and ESPRIT.\n\n**Key Components:**\n- ⌚ **Connected Watch**: ESP8266 prototype with MAX30102 sensors (heart rate + SpO₂)\n- 🤖 **Medical AI Agents**: ClinicalBERT, LLM for clinical analysis and risk detection\n- 📄 **Medical OCR**: Prescription extraction and structuring\n- 💬 **Patient Assistant**: Chatbot to explain treatments\n- 📊 **Dashboards**: Doctor and patient interfaces\n\n**Technical Innovations:**\n- Complete pipeline: sensor → filtering → AI → dashboard\n- Multi-agents for medical reasoning\n- Explainable AI in medical context\n- Real-time physiological signal processing\n\n**Technologies:** ESP8266, MAX30102, FastAPI, ClinicalBERT, React, PPG-DaLiA", highlights: ["Ministry of Health Project + ESPRIT", "Sensor → AI → Dashboard Pipeline", "Multi-agent Medical Systems (ClinicalBERT)", "Explainable AI for Clinical Decisions"] },
      droneProject: {"nm": "TerraMorph — Smart Agricultural Drone", "dc": "ESP32 agricultural drone with soil sensors (NPK, pH, GPS) and plant disease detection, built at SIKANET with Mali-Météo.", "desc_long": "TerraMorph was my internship project at SIKANET (Bamako), carried out with Mali-Météo, to monitor crops from the air and from the ground.\n\n**What it does:**\n- 🌱 Soil measurements with NPK and pH sensors, located by GPS\n- 📸 Aerial images captured with an ESP32-CAM\n- 🌿 Plant disease detection with EfficientNet\n- 🎯 Object detection with YOLOv5, image processing with OpenCV\n\n**Architecture:**\nESP32-CAM and sensors → WiFi/RF transmission → ground computer → AI inference\n\n**Why this architecture?** The ESP32 cannot run heavy deep learning models, so images are analysed on the ground.\n\n🏆 This work won the **Best Oral Presentation Award** at the EBC'2025 international conference (ASTEE, Hammamet).", "highlights": ["Best Oral Presentation Award, EBC'2025", "Internship at SIKANET, with Mali-Météo", "NPK, pH and GPS soil sensors", "Plant disease detection (EfficientNet)", "Capture on board, AI analysis on the ground"]},
      learnRoom: {"nm": "LearnRoom — Exam Archive Platform", "dc": "Exam archive platform designed and deployed during my full-stack internship at LogoneDigital (Django, REST API).", "desc_long": "LearnRoom gathers past exam papers in one place, so that students can find and consult them easily.\n\nDuring my internship at LogoneDigital, I designed and deployed the application from start to finish: Django back end and REST API.", "highlights": ["Full-stack internship at LogoneDigital", "Django back end and REST API", "Designed and deployed end to end"]},
      smartRecruitment: { nm: "Smart Recruitment — Intelligent Hiring System", dc: "AI recruitment platform developed with ACTIA, integrating NLP, computer vision and multi-agent orchestration to automate the entire hiring process.", desc_long: "A complete recruitment platform developed in partnership with ACTIA, transforming how companies identify, evaluate and communicate with candidates.\n\n**Key Modules:**\n- 💬 **AI Chatbot**: Real-time interaction with semantic embeddings + LLaMA 3\n- 📄 **CV Parsing**: 5,554 CVs processed (3,258 PDF + 2,296 DOCX)\n- 🤝 **Matching**: Semantic similarity with BGE-M3 + LLaMA\n- 📊 **Shortlisting**: Automatic scoring with LLaMA 3.1\n- 📧 **Communication**: AI-generated personalized emails\n- 🎥 **Virtual Interview**: Voice analysis (Whisper) + face (VGG19) + phone detection (YOLOv8)\n- 🔍 **Explainable AI**: LIME for decision explanation\n\n**Technologies:** LLaMA 3, BGE-M3, YOLOv8, Whisper, VGG19, MediaPipe, CrewAI, Gradio\n\n**Impact:** a more objective and transparent selection process", highlights: ["Partnership with ACTIA", "Multimodal Pipeline Text + Voice + Vision", "5,554 CVs Automatically Analyzed", "Explainable AI with LIME"] },
      aspireHealth: { nm: "Aspire — Health Inspections ML Platform", dc: "Predictive analytics platform for health inspections using 300,000+ records to predict risks and prioritize inspections.", desc_long: "An ML solution developed to transform health inspections in the United States, where 48 million people are affected annually by foodborne illnesses.\n\n**The Problem:**\n- ❌ Subjectivity in inspection scores\n- ❌ Data published with weeks delay\n- ❌ Lack of transparency for the public\n- ❌ Reactive approach (after problems)\n\n**The Data:**\n- 📊 300,000+ inspection records\n- 📊 160,000+ establishments analyzed (LA County)\n- 📊 Demographic data (population density, income)\n\n**Deployed ML Models:**\n- 📈 **Regression**: Violation severity prediction\n- 🏷️ **Classification**: At-risk establishment identification\n- ⏱️ **Time Series**: Inspection trend forecasting\n\n**KPIs Tracked:**\n- Average inspections per establishment\n- Average score per establishment\n- Frequency of severe violations\n- Inspector efficiency\n- Average years of ownership\n\n**Impact:** Proactive risk prediction, reduced delays, increased public transparency.", highlights: ["300,000+ Inspections Analyzed", "Proactive Health Risk Prediction", "Real-time KPIs for Inspectors", "Solution for 48M People Affected"] },
      healthyLiving: { nm: "Healthy Living — Predictive Health Platform", dc: "Django web application integrating AI to centralize patient data, predict readmission risks and automate emergency prioritization.", desc_long: "A complete digital solution for hospitals facing patient data management and emergency prioritization challenges.\n\n**Problems Solved:**\n- 📊 Inefficient patient data management\n- 🚑 Difficulty prioritizing emergencies\n- 📝 Excessive administrative burden\n- 🤝 Limited inter-department coordination\n\n**Technical Solution:**\n- 🔐 Multi-role authentication (admin, doctor, staff)\n- 📋 Complete patient and medical record management\n- 🤖 Appointment system with AI prioritization\n- 💬 24/7 patient chatbot (Kommunicate)\n- 📈 Readmission prediction model (NLP/Transformers)\n- 💰 Automated billing\n- 📊 Real-time dashboards and reports\n\n**Technologies:** Django, Python, SQLite, Transformers (Hugging Face), NLP, Kommunicate, Bootstrap, Figma\n\n**Impact:** less administrative work, faster prioritization, better coordination, continuous patient support.", highlights: ["AI Emergency Prioritization", "NLP Readmission Prediction Model", "24/7 Patient Chatbot (Kommunicate)", "Automated Billing"] },
      adventureHub: { nm: "AdventureHub — Social Travel Platform", dc: "Social platform combining traveler networking and tourism services, with e-commerce, event management and complaint system modules.", desc_long: "A full-stack platform unifying social sharing and tourism reservation worlds to create an integrated user experience.\n\n**Main Modules:**\n- 👥 **User Management**: Differentiated profiles (travelers/agencies)\n- 🛒 **E-commerce**: Product catalog with inventory management\n- 📅 **Events**: Activity publication, search and registration\n- 🎫 **Complaint System**: Ticketing for customer support\n- 📱 **Social Feed**: Post sharing and travel tips\n\n**Technical Architecture:**\n- 🏗️ Modular architecture (separation of concerns)\n- 🔌 Singleton Pattern for DB optimization\n- 🌿 Multi-branch Git for collaborative development\n\n**Technologies:** PHP OOP, MySQL (PDO), HTML5/CSS3, JavaScript, Git/GitHub", highlights: ["Modular PHP OOP Architecture", "Singleton Pattern for DB Connections", "Dual Profile Travelers/Agencies", "Multi-branch Git Workflow"] },
      beautyCenterMgmt: { nm: "Beauty Center Management System — Professional Desktop Application", dc: "Complete C++/Qt desktop application for managing beauty salons with 7 integrated modules.", desc_long: "A complete desktop solution transforming beauty salon and wellness center management.\n\n**The 7 Modules:**\n- 👥 **Clients**: CRUD with validation, photos, birthday alerts\n- 👩‍💼 **Employees**: Dynamic scheduling, skills matrix\n- 💆 **Services**: Catalog, pricing, monthly trends\n- 📅 **Appointments**: Interactive calendar, conflict detection, Google Calendar export\n- 📦 **Stock**: Low threshold alerts, total value\n- 💎 **Loyalty**: Bronze/Silver/Gold system, points calculation\n- 📊 **Dashboard**: Real-time graphs, PDF export\n\n**Innovations:**\n- 🔐 Facial recognition simulation with camera animation\n- 📅 Google Calendar sync via ICS\n- 📧 Automatic email notifications\n- 👥 Dual interface: Admin (full access) + Client (personal portal)\n\n**Technologies:** C++17, Qt 5.9, SQLite, MVC, QSS, Git\n\n**Key Algorithms:** Multiple date parsing, real-time conflict detection, similarity calculation, ICS generation, real-time data aggregation", highlights: ["C++17 / Qt Application", "MVC Architecture", "Google Calendar Export (ICS)", "Admin/Client Dual Interface"] },
    },
  },
  fr: {
    dir: "ltr",
    nav: ["Profil", "Outils", "Projets", "Contact"],
    greeting: "Bonjour ! 👋",
    heroTitle: (name) => <>Je Suis <span className="cn">{name}</span>,<br />Ingénieure En<br /><span className="cr2">IA</span>.</>,
    heroSub: "Je construis des systèmes intelligents et des pipelines ML robustes. Passionnée par la recherche appliquée et l'IA à grande échelle.",
    cta1: "Voir mes projets", cta2: "Me contacter",
    aboutLabel: "— Ce que je fais",
    aboutTitle: <>Recherche &<br />Innovation.</>,
    cards: [
      { t: "Recherche en IA & ML", d: "J'explore et présente des travaux appliqués sur des modèles d'apprentissage profond, en me concentrant sur l'efficacité, la robustesse et l'interprétabilité des systèmes." },
      { t: "Solutions IA pour entreprises", d: "Je conçois et déploie des solutions IA sur mesure qui aident les entreprises à automatiser leurs processus et rester compétitives dans un paysage numérique en évolution." },
    ],
    toolsTitle: "MES OUTILS DE TRAVAIL",
    projLabel: "— Projets",
    projTitle: <>Mes<br />Travaux.</>,
    projDetail: "Détails",
    contactLabel: "— Collaborons",
    contactTitle: <>Parlons<br />Projet.</>,
    contactSub: "Toujours ouverte à discuter de nouvelles opportunités, collaborations ou simplement à échanger sur l'IA.",
    footerLeft: "© 2026 — Gniné Diarra",
    footerMid: "Ingénieure IA · Tunis, Tunisie",
    footerRight: "Fait avec ♡ & ☕",
    modalOverview: "Vue d'ensemble", modalDemo: "Démo live",
    modalAbout: "— À propos du projet", modalKeys: "— Points clés",
    modalStack: "— Stack technique", modalMetrics: "— Métriques", modalPhoto: "Remise du prix : le chèque et mon attestation",
    modalYear: "Année", modalRole: "Rôle", modalStatus: "Statut",
    modalCta: "▶ Voir la démo live", modalLoading: "Chargement démo...", modalOpen: "↗ Ouvrir",
    projects: {
      santeConnect: { nm: "SANTÉ CONNECT — Monitoring Post-Hospitalisation Piloté par l'IA", dc: "Système de monitoring post-hospitalisation intégrant IA, IoT et plateformes web, développé avec le Ministère de la Santé.", desc_long: "Un système de télésurveillance innovant développé en collaboration avec le Ministère de la Santé (Tunisie) et l'ESPRIT.\n\n**Composants clés:**\n- ⌚ **Montre connectée**: Prototype ESP8266 avec capteurs MAX30102 (rythme cardiaque + SpO₂)\n- 🤖 **Agents IA médicaux**: ClinicalBERT, LLM pour analyse clinique et détection de risques\n- 📄 **OCR médical**: Extraction et structuration des prescriptions\n- 💬 **Assistant patient**: Chatbot pour expliquer les traitements\n- 📊 **Dashboards**: Interfaces médecin et patient\n\n**Innovations techniques:**\n- Pipeline complet: capteur → filtrage → IA → dashboard\n- Multi-agents pour raisonnement médical\n- IA explicable en contexte médical\n- Traitement temps-réel des signaux physiologiques\n\n**Technologies:** ESP8266, MAX30102, FastAPI, ClinicalBERT, React, PPG-DaLiA", highlights: ["Projet Ministère de la Santé + ESPRIT", "Pipeline capteur → IA → dashboard", "Multi-agents médicaux (ClinicalBERT)", "IA explicable pour décisions cliniques"] },
      droneProject: {"nm": "TerraMorph — Drone agricole intelligent", "dc": "Drone agricole ESP32 à capteurs de sol (NPK, pH, GPS) et détection des maladies des plantes, réalisé chez SIKANET avec Mali-Météo.", "desc_long": "TerraMorph est le projet de mon stage chez SIKANET (Bamako), mené avec Mali-Météo, pour suivre les cultures depuis les airs et au sol.\n\n**Ce que fait le drone :**\n- 🌱 Mesures du sol avec des capteurs NPK et pH, localisées par GPS\n- 📸 Images aériennes prises avec une ESP32-CAM\n- 🌿 Détection des maladies des plantes avec EfficientNet\n- 🎯 Détection d'objets avec YOLOv5, traitement d'images avec OpenCV\n\n**Architecture :**\nESP32-CAM et capteurs → transmission WiFi/RF → ordinateur au sol → inférence IA\n\n**Pourquoi cette architecture ?** L'ESP32 ne peut pas faire tourner de gros modèles de deep learning : les images sont donc analysées au sol.\n\n🏆 Ce travail a reçu le **prix de la meilleure communication orale** au colloque international EBC'2025 (ASTEE, Hammamet).", "highlights": ["Prix de la meilleure communication orale, EBC'2025", "Stage chez SIKANET, avec Mali-Météo", "Capteurs de sol NPK, pH et GPS", "Détection des maladies des plantes (EfficientNet)", "Capture à bord, analyse IA au sol"]},
      learnRoom: {"nm": "LearnRoom — Plateforme d'archivage d'examens", "dc": "Plateforme d'archivage d'examens conçue et déployée pendant mon stage full-stack chez LogoneDigital (Django, API REST).", "desc_long": "LearnRoom rassemble les sujets d'examens des années passées en un seul endroit, pour que les étudiants les retrouvent et les consultent facilement.\n\nPendant mon stage chez LogoneDigital, j'ai conçu et déployé l'application de bout en bout : back-end Django et API REST.", "highlights": ["Stage full-stack chez LogoneDigital", "Back-end Django et API REST", "Conçue et déployée de bout en bout"]},
      smartRecruitment: { nm: "Smart Recruitment — Système de Recrutement Intelligent", dc: "Plateforme de recrutement IA développée avec ACTIA, intégrant NLP, vision par ordinateur et orchestration multi-agents pour automatiser tout le processus d'embauche.", desc_long: "Une plateforme de recrutement complète développée en partenariat avec ACTIA, transformant la façon dont les entreprises identifient, évaluent et communiquent avec les candidats.\n\n**Modules clés:**\n- 💬 **Chatbot IA**: Interaction temps réel avec embeddings sémantiques + LLaMA 3\n- 📄 **Parsing CV**: 5,554 CV traités (3,258 PDF + 2,296 DOCX)\n- 🤝 **Matching**: Similarité sémantique avec BGE-M3 + LLaMA\n- 📊 **Shortlisting**: Scoring automatique avec LLaMA 3.1\n- 📧 **Communication**: Emails personnalisés générés par IA\n- 🎥 **Interview virtuelle**: Analyse voix (Whisper) + visage (VGG19) + détection téléphone (YOLOv8)\n- 🔍 **IA Explicable**: LIME pour expliquer les décisions\n\n**Technologies:** LLaMA 3, BGE-M3, YOLOv8, Whisper, VGG19, MediaPipe, CrewAI, Gradio\n\n**Impact:** un processus de sélection plus objectif et transparent", highlights: ["Partenariat avec ACTIA", "Pipeline multimodal texte + voix + vision", "5,554 CV analysés automatiquement", "IA explicable avec LIME"] },
      aspireHealth: { nm: "Aspire — Plateforme ML pour Inspections Sanitaires", dc: "Plateforme d'analyse prédictive pour inspections sanitaires utilisant 300,000+ enregistrements pour prédire les risques et prioriser les contrôles.", desc_long: "Une solution ML développée pour transformer les inspections sanitaires aux États-Unis, où 48 millions de personnes sont touchées chaque année par des maladies d'origine alimentaire.\n\n**Le problème:**\n- ❌ Subjectivité dans les scores d'inspection\n- ❌ Données publiées avec des semaines de retard\n- ❌ Manque de transparence pour le public\n- ❌ Approche réactive (après les problèmes)\n\n**Les données:**\n- 📊 300,000+ enregistrements d'inspections\n- 📊 160,000+ établissements analysés (Comté de LA)\n- 📊 Données démographiques (densité population, revenus)\n\n**Modèles ML déployés:**\n- 📈 **Régression**: Prédiction de sévérité des violations\n- 🏷️ **Classification**: Identification des établissements à risque\n- ⏱️ **Time Series**: Prévision des tendances d'inspection\n\n**KPIs suivis:**\n- Nombre moyen d'inspections par établissement\n- Score moyen par établissement\n- Fréquence des violations graves\n- Efficacité des inspecteurs\n- Années moyennes de propriété\n\n**Impact:** Prédiction proactive des risques, réduction des délais, transparence accrue pour le public.", highlights: ["300,000+ inspections analysées", "Prédiction proactive des risques sanitaires", "KPIs temps réel pour inspecteurs", "Solution pour 48M de personnes concernées"] },
      healthyLiving: { nm: "Healthy Living — Plateforme Santé Prédictive", dc: "Application web Django intégrant l'IA pour centraliser les données patients, prédire les risques de réadmission et automatiser la priorisation des urgences.", desc_long: "Une solution numérique complète pour les hôpitaux face aux défis de gestion des données patients et de priorisation des urgences.\n\n**Problèmes résolus:**\n- 📊 Gestion inefficace des données patients\n- 🚑 Difficulté à prioriser les urgences\n- 📝 Charge administrative excessive\n- 🤝 Coordination limitée entre services\n\n**Solution technique:**\n- 🔐 Authentification multi-rôles (admin, médecin, staff)\n- 📋 Gestion complète des patients et dossiers médicaux\n- 🤖 Système de rendez-vous avec priorisation IA\n- 💬 Chatbot patient 24/7 (Kommunicate)\n- 📈 Modèle prédictif de réadmission (NLP/Transformers)\n- 💰 Facturation automatisée\n- 📊 Tableaux de bord et rapports temps réel\n\n**Technologies:** Django, Python, SQLite, Transformers (Hugging Face), NLP, Kommunicate, Bootstrap, Figma\n\n**Impact:** moins de tâches administratives, priorisation plus rapide, meilleure coordination, support patient continu.", highlights: ["Priorisation IA des urgences", "Modèle prédictif NLP pour réadmission", "Chatbot patient 24/7 avec Kommunicate", "Facturation automatisée"] },
      adventureHub: { nm: "AdventureHub — Plateforme Sociale de Voyage", dc: "Plateforme sociale combinant networking voyageur et services touristiques, avec modules e-commerce, gestion d'événements et système de réclamations.", desc_long: "Une plateforme full-stack unifiant les mondes du partage social et de la réservation touristique pour créer une expérience utilisateur intégrée.\n\n**Modules principaux:**\n- 👥 **Gestion utilisateurs**: Profils différenciés (voyageurs/agences)\n- 🛒 **E-commerce**: Catalogue produits avec gestion de stock\n- 📅 **Événements**: Publication, recherche et inscription aux activités\n- 🎫 **Système de réclamations**: Ticketing pour support client\n- 📱 **Fil social**: Partage de posts et conseils voyage\n\n**Architecture technique:**\n- 🏗️ Architecture modulaire (séparation des préoccupations)\n- 🔌 Pattern Singleton pour optimisation BDD\n- 🌿 Multi-branches Git pour développement collaboratif\n\n**Technologies:** PHP OOP, MySQL (PDO), HTML5/CSS3, JavaScript, Git/GitHub", highlights: ["Architecture modulaire PHP OOP", "Pattern Singleton pour connexions BDD", "Double profil voyageurs/agences", "Workflow Git multi-branches"] },
      beautyCenterMgmt: { nm: "Beauty Center Management System — Application Desktop Professionnelle", dc: "Application desktop complète en C++/Qt pour la gestion de salons de beauté avec 7 modules intégrés.", desc_long: "Une solution desktop complète transformant la gestion des salons de beauté et centres de bien-être.\n\n**Les 7 modules:**\n- 👥 **Clients**: CRUD avec validation, photos, alertes anniversaire\n- 👩‍💼 **Employés**: Planning dynamique, matrice de compétences\n- 💆 **Services**: Catalogue, tarifs, tendances mensuelles\n- 📅 **Rendez-vous**: Calendrier interactif, détection conflits, export Google Calendar\n- 📦 **Stock**: Alertes seuil bas, valeur totale\n- 💎 **Loyauté**: Système Bronze/Silver/Gold, calcul points\n- 📊 **Dashboard**: Graphiques temps réel, export PDF\n\n**Innovations:**\n- 🔐 Simulation reconnaissance faciale avec animation caméra\n- 📅 Synchronisation Google Calendar via ICS\n- 📧 Notifications email automatiques\n- 👥 Interface double: Admin (accès complet) + Client (portail personnel)\n\n**Technologies:** C++17, Qt 5.9, SQLite, MVC, QSS, Git\n\n**Algorithmes clés:** Parsing dates multiples, détection conflits temps réel, calcul similarité, génération ICS, agrégation données temps réel", highlights: ["Application C++17 / Qt", "Architecture MVC", "Export Google Calendar (ICS)", "Interface double Admin/Client"] },
    },
  },
  bm: {
    dir: "ltr",
    nav: ["Ne yɛrɛ", "Minɛnw", "Baaraw", "Kuma ne fɛ"],
    greeting: "I ni ce! 👋",
    heroTitle: (name) => <>Ne ye <span className="cn">{name}</span> ye,<br />Injeniyɛri<br /><span className="cr2">IA</span> la.</>,
    heroSub: "Ne bɛ IA fɛɛrɛ hakilitigiw dilan, ani ML baarakɛsira minnu sabatilen don. Ɲininikɛli ni IA min bɛ nafa jira mɔgɔ caman na, olu ka di ne ye kosɛbɛ.",
    cta1: "N ka baaraw lajɛ", cta2: "Kuma ne fɛ",
    aboutLabel: "— Ne bɛ min kɛ",
    aboutTitle: <>Ɲininikɛli ni<br />fɛn kuraw.</>,
    cards: [
      { t: "IA ni ML ɲininikɛli", d: "Ne bɛ deep learning modɛliw sɛgɛsɛgɛ ka u baarakɛcogo ɲɛnabɔ: u teliya, u barika, ani u latigɛw bɛ se ka faamu cogo min na." },
      { t: "IA fɛɛrɛw baarakɛyɔrɔw ye", d: "Ne bɛ IA fɛɛrɛw dilan ka u sigi baarakɛyɔrɔw ye, walasa u ka baara caman kɛ u yɛrɛ ma ani ka taa ɲɛ waati kura in na." },
    ],
    toolsTitle: "MINƐN MINNU KA DI NE YE",
    projLabel: "— Baaraw",
    projTitle: <>N ka<br />baaraw.</>,
    projDetail: "Kunnafoniw",
    contactLabel: "— An ka baara kɛ ɲɔgɔn fɛ",
    contactTitle: <>An ka<br />kuma.</>,
    contactSub: "Ne labɛnnen don tuma bɛɛ ka kuma baara kuraw kan, jɛɲɔgɔnya kan, walima IA kan dɔrɔn.",
    footerLeft: "© 2026 — Gniné Diarra",
    footerMid: "IA injeniyɛri · Tunis, Tunizi",
    footerRight: "Dilannen ni ♡ & ☕ ye",
    modalOverview: "Lajɛli", modalDemo: "Demo",
    modalAbout: "— Baara in ko", modalKeys: "— Fɛn nafamaw",
    modalStack: "— Minɛnw", modalMetrics: "— Jatew", modalPhoto: "Sara dili: wari sɛbɛn ani ne ka seereya sɛbɛn",
    modalYear: "San", modalRole: "N ka jɔyɔrɔ", modalStatus: "A cogo",
    modalCta: "▶ Demo lajɛ", modalLoading: "Demo bɛ na...", modalOpen: "↗ A da wuli",
    projects: {
      sysgedoc: { nm: "SYSGEDOC — IA platform Mali-Météo ye", dc: "IA platform min ni yɔrɔ wɔɔrɔ don. Ne y'a dilan ka a sigi Mali-Météo ye, Mali ka sanfɛla kunnafoni ɲɛmɔgɔso.", desc_long: "SYSGEDOC bɛ sɛbɛnw marali, IA dɛmɛ ani waati kɔnɔnafili fara ɲɔgɔn kan platform kelen kɔnɔ.\n\n1. Ɲinini hakilitigi: OCR, embeddings ani vector database.\n2. RAG dɛmɛbaga: a bɛ jaabiw di ka u sɔrɔyɔrɔw fɔ; kumakan fana bɛ se ka don Whisper fɛ.\n3. Kɔnɔnafili: sanjibaliya (SPI, Prophet, kalo 12) ani sanji (XGBoost, tile 7), ni kunnafoni karti ye.\n4. Siyansi kunnafoni kuraw: arXiv, OpenAlex ani Semantic Scholar, IA b'u jate.\n5. Baarakɛyɔrɔ batakiw ni bolonɔ ɛlɛkitɔroniki.\n6. Sɛbɛnw marali ɛlɛkitɔroniki la, telefɔni fɛ.", highlights: ["A sigilen don jamana ɲɛmɔgɔso dɔ ye", "Jaabi bɛɛ sɔrɔyɔrɔ bɛ fɔ", "Lakanani: JWT, RLS, jɔyɔrɔ 7 ani audit log", "Waati kɔnɔnafili modɛli fila"] },
      trafiq: { nm: "TRAFIQ — Sira kan taama kɔlɔsili", dc: "Sira kan kasaaraw dɔnni ni ja sɛgɛsɛgɛli ye ani IA min latigɛw bɛ se ka faamu. Ne y'a kɛ ne ka stage waati la Praxis Systems la, Dubai.", desc_long: "TRAFIQ bɛ videow lajɛ ka sira kan kasaaraw ye, ka baarakɛlaw dɛmɛ u ka teliya.\n\nNe ka baara ye IA yɔrɔ ye: YOLO bɛ ko kɛlenw ye, vision LLM bɛ yɔrɔ ɲɛfɔ, LangGraph agent bɛ farati jate ka rapɔrɔ sɛbɛn. Explainability fɛɛrɛw bɛ a jira mun kosɔn latigɛ kelen-kelen bɛɛ tara.\n\nNe ka stage ɲɛmɔgɔ y'a ɲini ka platform tɔgɔ yɛlɛma ka a kɛ TRAVIGI ye: o tɔgɔ de bɛ demo kɔnɔ.", highlights: ["Stage jamana wɛrɛ la, angilɛkan na", "YOLO + vision LLM + LangGraph agent", "IA min bɛ se ka faamu: EigenCAM, LIME, SHAP", "Dashboard waati yɛrɛ la"] },
      koriaGroup: { nm: "KORIA GROUP — IA ladili startup", dc: "Ne ka startup min bɛ ladili di IA kan, sɛnɛ ni Afiriki kama, ani a ka platform min bɛ internet kan.", desc_long: "Ne ye KORIA GROUP sigi walasa IA ka nafa sɔrɔ Afiriki jɛkuluw ye, kɛrɛnkɛrɛnnenya la sɛnɛ na.\n\nNe bɛ platform fɛɛrɛ fan ɲɛminɛ: Next.js siti ni dashboard, Django REST API, JWT ani PostgreSQL.", highlights: ["Sigibaga ani fɛɛrɛ ɲɛmɔgɔ", "Platform dafalen bɛ internet kan", "IA ladili, sɛnɛ ani Afiriki"] },
      startwise: { nm: "StartWise — Agent caman ladilikɛla", dc: "LLaMA 3 ɲɛmɔgɔ dɔ bɛ agent kɛrɛnkɛrɛnnen wɔɔrɔ ɲɛminɛ walasa ka ladili di baarakɛyɔrɔ kuraw sigibagaw ma.", desc_long: "StartWise bɛ jagokɛla kuraw dɛmɛ ni agent caman ye, chatbot kelen nɔ na.\n\nƝɛmɔgɔ agent bɛ ɲininkali sɛgɛsɛgɛ, k'a di agent bɛnnenw ma, ka u ka jaabiw fara ɲɔgɔn kan. FAISS vector index ye u hakili ye.\n\n**Ne ka baara:** ne ye Marketing agent dilan (taamasiyɛn, feere fɛɛrɛ, logo ni jaw dilanni, rapɔrɔw cili Telegram fɛ), ne ye platform kɔrɔbɔ ka a laban (parfɛn jago ni biotech jago), ani ne ye a jirali, demo ani a sɛbɛnw labɛn.", highlights: ["Ɲɛmɔgɔ kelen ni agent kɛrɛnkɛrɛnnen 6", "FAISS vector hakili", "ESPRIT kalan baara"] },
      gabesEye: { nm: "GabèsEye — Nɔgɔ kɔlɔsili drone", dc: "Nɔgɔ kɔlɔsili ni drone ye, ja tilali ani kɔnɔnafili, H12 hackathon na.", desc_long: "GabèsEye bɛ drone jaw ni IA modɛliw fara ɲɔgɔn kan walasa ka nɔgɔ kɔlɔsi.\n\nU-Net ni YOLOv8 bɛ yɔrɔ nɔgɔlenw sɔrɔ; LSTM, Prophet ani XGBoost bɛ a jate u bɛna yɛlɛma cogo min na.\n\n**Ne ka baara:** IA baara bɛɛ, kabini modɛliw kalanni fo kɔnɔnafiliw. Ne jɛɲɔgɔnw ye application dilan.", highlights: ["Ja tilali U-Net ni YOLOv8 ye", "Kɔnɔnafili LSTM, Prophet ni XGBoost ye", "Prototype min dilannen don hackathon na"] },
      smartGreenCampus: { nm: "Smart & Green Campus — Sara 3nan", dc: "Kalanso min minɛnw jɛlen don ɲɔgɔn na: Cisco ɛntɛrinɛti, ESP32 capteurw ani IA agentw lakanani ni kuran kama.", desc_long: "Baara in bɛ kalanso minɛnw jɛ IA agentw la.\n\nESP32 capteurw bɛ kunnafoniw ci Cisco ɛntɛrinɛti fɛ; agentw b'u kɛ ka lakanani sabati ani ka kuran dun dɔgɔya.", highlights: ["Sara 3nan, ESPRIT 2026", "Ɛntɛrinɛti, capteurw ani IA", "Agentw lakanani ni kuran kama"] },
      cleanGreen: { nm: "Clean & Green — Sara fɔlɔ", dc: "Nɔgɔw dɔnni ja fɛ (ResNet50) ani telefɔni application, a dilannen don lɛri 48 kɔnɔ.", desc_long: "An ka jɛkulu ye Clean & Green hackathon sɔrɔ ni telefɔni application ye min bɛ nɔgɔw dɔn.\n\nResNet50 modɛli ni application dilannen don lɛri 48 kɔnɔ.", highlights: ["Sara fɔlɔ, hackathon 2025", "Ja sugandili ResNet50 ye", "Telefɔni application lɛri 48 kɔnɔ"] },
      santeConnect: { nm: "SANTÉ CONNECT — Banabagatɔw kɔlɔsili dɔgɔtɔrɔso kɔfɛ", dc: "Banabagatɔw kɔlɔsili u bɔlen kɔ dɔgɔtɔrɔso la, ni IA, IoT ani web platformw ye, Kɛnɛya minisiriso (Tunizi) fɛ.", desc_long: "Kɔlɔsili fɛɛrɛ in dilannen don Kɛnɛya minisiriso (Tunizi) ni ESPRIT fɛ.\n\n- ⌚ **Montre**: ESP8266 ni MAX30102 capteur (dusukun tantanni ni SpO₂)\n- 🤖 **Dɔgɔtɔrɔya IA agentw**: ClinicalBERT ani LLM, farati dɔnni kama\n- 📄 **OCR**: furasɛbɛnw kalanni\n- 💬 **Banabagatɔ dɛmɛbaga**: chatbot min bɛ furakɛli ɲɛfɔ\n- 📊 **Dashboardw** dɔgɔtɔrɔ ni banabagatɔ ye\n\n**Minɛnw:** ESP8266, MAX30102, FastAPI, ClinicalBERT, React, PPG-DaLiA", highlights: ["Kɛnɛya minisiriso + ESPRIT", "Capteur → IA → dashboard", "Dɔgɔtɔrɔya agentw (ClinicalBERT)", "IA min latigɛw bɛ se ka faamu"] },
      droneProject: {"nm": "TerraMorph — Sɛnɛ drone hakilitigi", "dc": "Sɛnɛ drone ESP32 ni dugukolo capteurw ye (NPK, pH, GPS) ani jiriw banaw dɔnni. Ne y'a kɛ SIKANET la, Mali-Météo fɛ.", "desc_long": "TerraMorph ye ne ka stage baara ye SIKANET la (Bamako), Mali-Météo fɛ. A bɛ sɛnɛ kɔlɔsi sanfɛ ani dugukolo kan.\n\n**A bɛ min kɛ:**\n- 🌱 Dugukolo sumanni ni NPK ni pH capteurw ye, GPS bɛ yɔrɔ fɔ\n- 📸 Ja tali sanfɛ ni ESP32-CAM ye\n- 🌿 Jiriw banaw dɔnni ni EfficientNet ye\n- 🎯 Fɛnw dɔnni ni YOLOv5 ye, ja labɛnni ni OpenCV ye\n\n**A sigicogo:**\nESP32-CAM ni capteurw → WiFi/RF → ordinatɛri dugukolo kan → IA sɛgɛsɛgɛli\n\n**Mun na?** ESP32 tɛ se ka deep learning modɛli belebelebaw baara, o de kosɔn jaw bɛ sɛgɛsɛgɛ dugukolo kan.\n\n🏆 Baara in ye **kuma jirali ɲuman bɛɛ la sara** sɔrɔ EBC'2025 diɲɛ lajɛba la (ASTEE, Hammamet).", "highlights": ["Kuma jirali ɲuman bɛɛ la sara, EBC'2025", "Stage SIKANET la, Mali-Météo fɛ", "Dugukolo capteurw: NPK, pH, GPS", "Jiriw banaw dɔnni (EfficientNet)", "Ja tali drone kan, IA sɛgɛsɛgɛli dugukolo kan"]},
      learnRoom: {"nm": "LearnRoom — Ɛkizamɛnw marali platform", "dc": "Ɛkizamɛnw marali platform. Ne y'a dilan ka a sigi ne ka full-stack stage waati la LogoneDigital la (Django, REST API).", "desc_long": "LearnRoom bɛ ɛkizamɛn kɔrɔw lajɛ yɔrɔ kelen na, walasa kalandenw k'u sɔrɔ ka u lajɛ nɔgɔya la.\n\nNe ka stage waati la LogoneDigital la, ne ye application in dilan ka a sigi: Django ani REST API.", "highlights": ["Full-stack stage LogoneDigital la", "Django ani REST API", "A dilanni fo a sigili"]},
      smartRecruitment: { nm: "Smart Recruitment — Baarakɛlaw sugandili", dc: "Baarakɛlaw sugandili platform ACTIA fɛ, ni NLP, ja sɛgɛsɛgɛli ani agent caman ye.", desc_long: "Platform in bɛ baarakɛlaw ɲinini, u sɛgɛsɛgɛli ani kuma n'u ye nɔgɔya.\n\n- 💬 **Chatbot** LLaMA 3 la\n- 📄 **CV 5 554** kalanni\n- 🤝 **CV ni baara bɛnni** BGE-M3 fɛ\n- 📊 **Sugandili jate** LLaMA 3.1 fɛ\n- 🎥 **Ɲininkali video kan**: Whisper, VGG19, YOLOv8\n- 🔍 **LIME** bɛ latigɛw ɲɛfɔ\n\n**Minɛnw:** LLaMA 3, BGE-M3, YOLOv8, Whisper, VGG19, MediaPipe, CrewAI, Gradio", highlights: ["Jɛɲɔgɔnya ACTIA fɛ", "Sɛbɛn + kumakan + ja", "CV 5 554 sɛgɛsɛgɛlen", "Latigɛw bɛ ɲɛfɔ LIME fɛ"] },
      aspireHealth: { nm: "Aspire — Kɛnɛya lajɛliw ML platform", dc: "ML platform min bɛ lajɛli 300 000 ni kɔ sɛgɛsɛgɛ walasa ka farati jate ani ka lajɛliw labɛn.", desc_long: "Ameriki la, mɔgɔ miliyɔn 48 bɛ bana dumuni fɛ san o san. Aspire bɛ kɛnɛya lajɛliw kunnafoniw sɛgɛsɛgɛ walasa ka farati dɔn ka kɔn a ɲɛ.\n\n- 📊 Lajɛli 300 000 ni kɔ, dumuniyɔrɔ 160 000 ni kɔ (LA)\n- 📈 **Regression**: jurumu girinya\n- 🏷️ **Classification**: yɔrɔ minnu bɛ farati la\n- ⏱️ **Time series**: lajɛliw taasira", highlights: ["Lajɛli 300 000 ni kɔ sɛgɛsɛgɛlen", "Farati dɔnni ka kɔn a ɲɛ", "KPI lajɛlikɛlaw ye", "Mɔgɔ miliyɔn 48 ka ko"] },
      healthyLiving: { nm: "Healthy Living — Kɛnɛya platform", dc: "Django web application ni IA ye: banabagatɔw kunnafoniw marali, u segin farati dɔnni ani teliya kow ɲɛsigi.", desc_long: "Platform in bɛ dɔgɔtɔrɔsow dɛmɛ banabagatɔw kunnafoniw marali la ani teliya kow ɲɛsigi la.\n\n- 🔐 Jɔyɔrɔ caman: admin, dɔgɔtɔrɔ, baarakɛla\n- 🤖 Waati tali, IA bɛ teliya kow ɲɛsigi\n- 💬 Chatbot tile ni su (Kommunicate)\n- 📈 Segin farati modɛli (NLP/Transformers)\n\n**Minɛnw:** Django, Python, SQLite, Transformers, Bootstrap", highlights: ["IA bɛ teliya kow ɲɛsigi", "Segin farati NLP modɛli", "Chatbot tile ni su", "Wari jateli bɛ kɛ a yɛrɛ ma"] },
      adventureHub: { nm: "AdventureHub — Taamakɛlaw ka platform", dc: "Taamakɛlaw ka sosiyali platform ani turisimu baaraw: feereli, ɲɛnajɛw ani réclamationw.", desc_long: "Platform in bɛ taamakɛlaw ni ajansiw fara ɲɔgɔn kan.\n\n- 👥 Taamakɛla ni ajansi kɔntiw\n- 🛒 Feereli ni stock\n- 📅 Ɲɛnajɛw: u jirali, u ɲinini, tɔgɔsɛbɛn\n- 🎫 Réclamationw ticket fɛ\n\n**Minɛnw:** PHP OOP, MySQL, JavaScript, Git", highlights: ["PHP OOP modiluw", "Singleton database kama", "Taamakɛla ni ajansi kɔntiw", "Git bolofara caman"] },
      beautyCenterMgmt: { nm: "Beauty Center Management System — Ordinatɛri application", dc: "C++/Qt application, cɛɲɛyɔrɔw marali kama, modili 7.", desc_long: "Application in bɛ cɛɲɛyɔrɔw baara bɛɛ mara.\n\n- 👥 Kiliyanw, baarakɛlaw ani baaraw\n- 📅 Waati taliw, ɲɔgɔn kunbɛnni dɔnni, Google Calendar\n- 📦 Stock\n- 💎 Kiliyan kanuya: Bronze/Silver/Gold\n- 📊 Dashboard ni PDF\n\n**Minɛnw:** C++17, Qt 5.9, SQLite, MVC", highlights: ["C++17 / Qt application", "MVC", "Google Calendar (ICS)", "Admin ni kiliyan ka yɔrɔw"] },
    },
  },
  ar: {
    dir: "rtl",
    nav: ["عني", "مهارات", "مشاريع", "تواصل"],
    greeting: "أهلاً وسهلاً! 👋",
    heroTitle: (name) => <>أنا <span className="cn">{name}</span>،<br />مهندسة في<br /><span className="cr2">الذكاء الاصطناعي</span>.</>,
    heroSub: "أبني أنظمة ذكية وخطوط أنابيب ML قوية. شغوفة بالبحث التطبيقي والذكاء الاصطناعي على نطاق واسع.",
    cta1: "عرض مشاريعي", cta2: "تواصل معي",
    aboutLabel: "— ما أفعله",
    aboutTitle: <>بحث و<br />ابتكار.</>,
    cards: [
      { t: "بحث الذكاء الاصطناعي", d: "أستكشف وأعرض أعمالاً تطبيقية حول نماذج التعلم العميق مع التركيز على الكفاءة والمتانة وقابلية التفسير." },
      { t: "حلول الذكاء الاصطناعي للأعمال", d: "أصمم وأنشر حلول ذكاء اصطناعي مخصصة تساعد الشركات على أتمتة عملياتها والبقاء تنافسيةً." },
    ],
    toolsTitle: "الأدوات التي أعمل بها",
    projLabel: "— المشاريع",
    projTitle: <>أعمالي<br />ومشاريعي.</>,
    projDetail: "تفاصيل",
    contactLabel: "— لنتعاون",
    contactTitle: <>لنتحدث<br />عن مشروع.</>,
    contactSub: "أنا دائماً منفتحة على مناقشة الفرص الجديدة والتعاون أو مجرد التحدث عن الذكاء الاصطناعي.",
    footerLeft: "© 2026 — Gniné Diarra",
    footerMid: "مهندسة ذكاء اصطناعي · تونس",
    footerRight: "صُنع بـ ♡ & ☕",
    modalOverview: "نظرة عامة", modalDemo: "عرض مباشر",
    modalAbout: "— عن المشروع", modalKeys: "— النقاط الرئيسية",
    modalStack: "— التقنيات", modalMetrics: "— المقاييس", modalPhoto: "حفل تسليم الجائزة: الشيك وشهادتي",
    modalYear: "السنة", modalRole: "الدور", modalStatus: "الحالة",
    modalCta: "▶ مشاهدة العرض", modalLoading: "جارٍ التحميل...", modalOpen: "↗ فتح",
    projects: {
      sysgedoc: {"nm": "SYSGEDOC — منصة ذكاء اصطناعي لـ Mali-Météo", "dc": "منصة ذكاء اصطناعي من ست وحدات، صُممت ونُشرت لصالح الوكالة الوطنية للأرصاد الجوية في مالي.", "desc_long": "تجمع SYSGEDOC بين إدارة الوثائق والمساعدة بالذكاء الاصطناعي والتنبؤ المناخي في منصة واحدة.\n\n1. بحث دلالي: OCR وقاعدة بيانات متجهية.\n2. مساعد RAG يذكر مصادره مع درجة الصلة.\n3. التنبؤ بالجفاف (Prophet، 12 شهراً) والأمطار (XGBoost، 7 أيام).\n4. رصد علمي مع تقييم بالذكاء الاصطناعي.\n5. بريد إداري مع توقيع إلكتروني.\n6. أرشفة إلكترونية مع مسح ضوئي بالهاتف.", "highlights": ["منشورة لصالح وكالة وطنية", "إجابات قابلة للتحقق مع ذكر المصادر", "الأمان: JWT وRLS و7 أدوار وسجل تدقيق", "نموذجان للتنبؤ المناخي"]},
      trafiq: {"nm": "TRAFIQ — مراقبة ذكية لحركة المرور", "dc": "كشف حوادث الطرق بالرؤية الحاسوبية والذكاء الاصطناعي القابل للتفسير، خلال تدريبي في Praxis Systems بدبي.", "desc_long": "تحلل TRAFIQ تدفقات الفيديو لرصد حوادث الطرق ومساعدة المشغلين على التدخل.\n\nمساهمتي هي جانب الذكاء الاصطناعي: كاشف YOLO، ونموذج رؤية لغوي يصف المشهد، ووكيل LangGraph يقيّم الخطر ويكتب تقريراً، مع طرق تفسير القرارات.\n\nبطلب من مشرف التدريب، أُعيدت تسمية المنصة إلى TRAVIGI، وهو الاسم الظاهر في العرض.", "highlights": ["تدريب دولي باللغة الإنجليزية", "YOLO ونموذج رؤية لغوي ووكيل LangGraph", "ذكاء اصطناعي قابل للتفسير: EigenCAM وLIME وSHAP", "لوحة تحكم في الوقت الفعلي"]},
      koriaGroup: {"nm": "KORIA GROUP — شركة ناشئة للاستشارات في الذكاء الاصطناعي", "dc": "شركتي الناشئة للاستشارات في الذكاء الاصطناعي، موجهة للزراعة وأفريقيا، مع منصة متكاملة على الإنترنت.", "desc_long": "أسست KORIA GROUP لجعل الذكاء الاصطناعي مفيداً للمؤسسات الأفريقية، خاصة في الزراعة.\n\nأتولى القيادة التقنية للمنصة: Next.js وDjango REST وJWT وPostgreSQL.", "highlights": ["المؤسِّسة والمسؤولة التقنية", "منصة متكاملة منشورة على الإنترنت", "استشارات في الذكاء الاصطناعي والزراعة"]},
      startwise: {"nm": "StartWise — مستشار متعدد الوكلاء للشركات الناشئة", "dc": "منسّق LLaMA 3 يدير ستة وكلاء متخصصين لتقديم المشورة لرواد الأعمال.", "desc_long": "يرافق StartWise أصحاب المشاريع بعدة وكلاء بدلاً من روبوت محادثة واحد.\n\nيحلل المنسّق الطلب ويوزعه على الوكلاء المناسبين ثم يجمع إجاباتهم، مع ذاكرة متجهية FAISS.\n\n**مساهمتي:** صممتُ وكيل التسويق (هوية العلامة، استراتيجية التموضع، توليد الشعارات والصور، إرسال التقارير عبر Telegram)، واختبرت المنصة من البداية إلى النهاية على حالات مختلفة جداً (علامة عطور فاخرة وشركة ناشئة في التكنولوجيا الحيوية)، وأعددت العرض التقديمي والفيديو والتوثيق.", "highlights": ["منسّق وستة وكلاء متخصصين", "ذاكرة متجهية FAISS", "مشروع أكاديمي في ESPRIT"]},
      gabesEye: {"nm": "GabèsEye — طائرة مسيّرة لرصد التلوث", "dc": "رصد التلوث بطائرة مسيّرة وتجزئة الصور والتنبؤ، ضمن هاكاثون H12.", "desc_long": "يجمع GabèsEye بين صور الطائرة المسيّرة ونماذج الذكاء الاصطناعي لمتابعة التلوث.\n\nيحدد U-Net وYOLOv8 المناطق المتضررة، وتقدّر LSTM وProphet وXGBoost تطورها.\n\n**مساهمتي:** كل عمل الذكاء الاصطناعي، من تدريب نماذج التجزئة إلى التنبؤات. أما التطبيق فقد طوّره زملائي في الفريق.", "highlights": ["تجزئة الصور بـ U-Net وYOLOv8", "تنبؤ بـ LSTM وProphet وXGBoost", "نموذج أولي أُنجز في هاكاثون"]},
      smartGreenCampus: {"nm": "Smart & Green Campus — الجائزة الثالثة", "dc": "حرم جامعي متصل يجمع شبكة Cisco ومستشعرات ESP32 ووكلاء ذكاء اصطناعي للأمن والطاقة.", "desc_long": "يربط المشروع بنية الحرم الجامعي بوكلاء ذكاء اصطناعي.\n\nترسل مستشعرات ESP32 البيانات عبر شبكة Cisco، ويستخدمها الوكلاء لتعزيز الأمن وخفض استهلاك الطاقة.", "highlights": ["الجائزة الثالثة، ESPRIT 2026", "شبكة ومستشعرات وذكاء اصطناعي", "وكلاء للأمن والطاقة"]},
      cleanGreen: {"nm": "Clean & Green — الجائزة الأولى", "dc": "كشف النفايات بالرؤية الحاسوبية (ResNet50) مع تطبيق للهاتف، أُنجز في 48 ساعة.", "desc_long": "فاز فريقنا بهاكاثون Clean & Green بتطبيق للهاتف يتعرف على النفايات.\n\nأُنجز نموذج ResNet50 والتطبيق في 48 ساعة.", "highlights": ["الجائزة الأولى، هاكاثون 2025", "تصنيف الصور بـ ResNet50", "تطبيق للهاتف في 48 ساعة"]},
      santeConnect: { nm: "الصحة المتصلة — نظام المراقبة بعد الاستشفاء بقيادة الذكاء الاصطناعي", dc: "نظام مراقبة ما بعد الاستشفاء يدمج الذكاء الاصطناعي وإنترنت الأشياء والمنصات الويب، تم تطويره مع وزارة الصحة.", desc_long: "نظام مراقبة عن بعد مبتكر تم تطويره بالتعاون مع وزارة الصحة (تونس) و ESPRIT.\n\n**المكونات الرئيسية:**\n- ⌚ **ساعة ذكية**: نموذج ESP8266 مع أجهزة استشعار MAX30102 (معدل ضربات القلب + SpO₂)\n- 🤖 **عملاء الذكاء الاصطناعي الطبي**: ClinicalBERT، LLM للتحليل السريري والكشف عن المخاطر\n- 📄 **OCR طبي**: استخراج وتنظيم الوصفات الطبية\n- 💬 **مساعد المريض**: روبوت دردشة لشرح العلاجات\n- 📊 **لوحات المعلومات**: واجهات الطبيب والمريض\n\n**الابتكارات التقنية:**\n- خط أنابيب كامل: المستشعر → التصفية → الذكاء الاصطناعي → لوحة المعلومات\n- وكلاء متعددون للاستدلال الطبي\n- الذكاء الاصطناعي القابل للتفسير في السياق الطبي\n- معالجة الإشارات الفسيولوجية في الوقت الفعلي\n\n**التقنيات:** ESP8266، MAX30102، FastAPI، ClinicalBERT، React، PPG-DaLiA", highlights: ["مشروع وزارة الصحة + ESPRIT", "خط أنابيب المستشعر → الذكاء الاصطناعي → لوحة المعلومات", "أنظمة طبية متعددة الوكلاء (ClinicalBERT)", "الذكاء الاصطناعي القابل للتفسير للقرارات السريرية"] },
      droneProject: {"nm": "TerraMorph — طائرة زراعية ذكية بدون طيار", "dc": "طائرة زراعية بدون طيار تعمل بـ ESP32، مزودة بمستشعرات للتربة (NPK وpH وGPS) وبكشف أمراض النباتات، أنجزتها في SIKANET بالتعاون مع Mali-Météo.", "desc_long": "TerraMorph هو مشروع تدريبي في SIKANET (باماكو) بالتعاون مع Mali-Météo، لمتابعة المحاصيل من الجو ومن الأرض.\n\n**ما يقوم به:**\n- 🌱 قياس التربة بمستشعرات NPK وpH مع تحديد الموقع بـ GPS\n- 📸 التقاط صور جوية بكاميرا ESP32-CAM\n- 🌿 كشف أمراض النباتات بنموذج EfficientNet\n- 🎯 كشف الأجسام بـ YOLOv5 ومعالجة الصور بـ OpenCV\n\n**البنية:**\nESP32-CAM والمستشعرات → إرسال WiFi/RF → حاسوب أرضي → استدلال بالذكاء الاصطناعي\n\n**لماذا هذه البنية؟** لا يستطيع ESP32 تشغيل نماذج التعلم العميق الثقيلة، لذلك تُحلَّل الصور على الأرض.\n\n🏆 نال هذا العمل **جائزة أفضل عرض شفهي** في المؤتمر الدولي EBC'2025 (ASTEE، الحمامات).", "highlights": ["جائزة أفضل عرض شفهي، EBC'2025", "تدريب في SIKANET مع Mali-Météo", "مستشعرات التربة NPK وpH وGPS", "كشف أمراض النباتات (EfficientNet)", "التقاط على متن الطائرة وتحليل على الأرض"]},
      learnRoom: {"nm": "LearnRoom — منصة أرشفة الامتحانات", "dc": "منصة لأرشفة الامتحانات صممتها ونشرتها خلال تدريبي في التطوير المتكامل لدى LogoneDigital (Django، REST API).", "desc_long": "تجمع LearnRoom مواضيع امتحانات السنوات الماضية في مكان واحد، ليجدها الطلاب ويطّلعوا عليها بسهولة.\n\nخلال تدريبي في LogoneDigital، صممت التطبيق ونشرته من البداية إلى النهاية: واجهة خلفية Django وواجهة برمجة REST.", "highlights": ["تدريب في التطوير المتكامل لدى LogoneDigital", "واجهة خلفية Django وREST API", "تصميم ونشر من البداية إلى النهاية"]},
      smartRecruitment: { nm: "Smart Recruitment — نظام التوظيف الذكي", dc: "منصة توظيف بالذكاء الاصطناعي تم تطويرها مع ACTIA، تدمج معالجة اللغة الطبيعية ورؤية الحاسوب وتنسيق الوكلاء المتعددين لأتمتة عملية التوظيف بالكامل.", desc_long: "منصة توظيف شاملة تم تطويرها بشراكة مع ACTIA، حيث تحول الطريقة التي تحدد بها الشركات وتقيم وتتواصل مع المرشحين.\n\n**الوحدات الرئيسية:**\n- 💬 **روبوت الذكاء الاصطناعي**: التفاعل في الوقت الفعلي مع التضمينات الدلالية + LLaMA 3\n- 📄 **تحليل السيرة الذاتية**: معالجة 5,554 سيرة ذاتية (3,258 PDF + 2,296 DOCX)\n- 🤝 **المطابقة**: التشابه الدلالي مع BGE-M3 + LLaMA\n- 📊 **الاختيار المختصر**: التسجيل التلقائي مع LLaMA 3.1\n- 📧 **الاتصال**: رسائل بريد إلكتروني مخصصة يتم إنشاؤها بالذكاء الاصطناعي\n- 🎥 **المقابلة الافتراضية**: تحليل الصوت (Whisper) + الوجه (VGG19) + كشف الهاتف (YOLOv8)\n- 🔍 **الذكاء الاصطناعي القابل للتفسير**: LIME لشرح القرارات\n\n**التقنيات:** LLaMA 3، BGE-M3، YOLOv8، Whisper، VGG19، MediaPipe، CrewAI، Gradio\n\n**التأثير:** عملية اختيار أكثر موضوعية وشفافية", highlights: ["شراكة مع ACTIA", "خط أنابيب متعدد الأشكال نص + صوت + رؤية", "5,554 سيرة ذاتية تم تحليلها تلقائياً", "الذكاء الاصطناعي القابل للتفسير مع LIME"] },
      aspireHealth: { nm: "Aspire — منصة التفتيش الصحي ML", dc: "منصة تحليل تنبؤية للتفتيش الصحي باستخدام 300,000+ سجل للتنبؤ بالمخاطر وتحديد أولويات الفحوصات.", desc_long: "حل ML تم تطويره لتحويل الفحوصات الصحية في الولايات المتحدة، حيث يتأثر 48 مليون شخص سنوياً بالأمراض المنقولة بالغذاء.\n\n**المشكلة:**\n- ❌ الذاتية في درجات الفحص\n- ❌ البيانات المنشورة بتأخير أسابيع\n- ❌ نقص الشفافية للجمهور\n- ❌ نهج استجابي (بعد المشاكل)\n\n**البيانات:**\n- 📊 300,000+ سجل فحص\n- 📊 160,000+ منشأة تم تحليلها (مقاطعة LA)\n- 📊 البيانات الديموغرافية (كثافة السكان، الدخل)\n\n**نماذج ML المنشورة:**\n- 📈 **الانحدار**: التنبؤ بشدة المخالفات\n- 🏷️ **التصنيف**: تحديد المنشآت المعرضة للخطر\n- ⏱️ **السلاسل الزمنية**: التنبؤ باتجاهات الفحص\n\n**مؤشرات الأداء الرئيسية:**\n- متوسط الفحوصات لكل منشأة\n- متوسط الدرجة لكل منشأة\n- تكرار المخالفات الشديدة\n- كفاءة المفتشين\n- متوسط سنوات الملكية\n\n**التأثير:** التنبؤ الاستباقي بالمخاطر، تقليل التأخيرات، شفافية أكبر للجمهور.", highlights: ["300,000+ فحص تم تحليله", "التنبؤ الاستباقي بمخاطر الصحة", "مؤشرات الأداء الرئيسية في الوقت الفعلي للمفتشين", "حل لـ 48 مليون شخص متأثر"] },
      healthyLiving: { nm: "Healthy Living — منصة الصحة التنبؤية", dc: "تطبيق ويب Django يدمج الذكاء الاصطناعي لمركزة بيانات المريض والتنبؤ بمخاطر إعادة الدخول وأتمتة تحديد أولويات حالات الطوارئ.", desc_long: "حل رقمي شامل للمستشفيات التي تواجه تحديات في إدارة بيانات المريض وتحديد أولويات حالات الطوارئ.\n\n**المشاكل التي تم حلها:**\n- 📊 إدارة غير فعالة لبيانات المريض\n- 🚑 صعوبة تحديد أولويات حالات الطوارئ\n- 📝 عبء إداري مفرط\n- 🤝 تنسيق محدود بين الإدارات\n\n**الحل التقني:**\n- 🔐 المصادقة متعددة الأدوار (مسؤول، طبيب، موظف)\n- 📋 إدارة كاملة للمريض والملفات الطبية\n- 🤖 نظام المواعيد مع أولويات الذكاء الاصطناعي\n- 💬 روبوت الدردشة 24/7 للمريض (Kommunicate)\n- 📈 نموذج التنبؤ بإعادة الدخول (NLP/Transformers)\n- 💰 الفواتير المأتمتة\n- 📊 لوحات المعلومات والتقارير في الوقت الفعلي\n\n**التقنيات:** Django، Python، SQLite، Transformers (Hugging Face)، NLP، Kommunicate، Bootstrap، Figma\n\n**التأثير:** عبء إداري أقل، تحديد أولويات أسرع، تنسيق أفضل، دعم مريض مستمر.", highlights: ["أولويات حالات الطوارئ بالذكاء الاصطناعي", "نموذج التنبؤ بإعادة الدخول NLP", "روبوت دردشة المريض 24/7 (Kommunicate)", "فوترة آلية"] },
      adventureHub: { nm: "AdventureHub — منصة السفر الاجتماعية", dc: "منصة اجتماعية تجمع بين الشبكات الاجتماعية للسفر والخدمات السياحية، مع وحدات التجارة الإلكترونية وإدارة الأحداث ونظام الشكاوى.", desc_long: "منصة شاملة تجمع عوالم المشاركة الاجتماعية وحجوزات السياحة لإنشاء تجربة مستخدم متكاملة.\n\n**الوحدات الرئيسية:**\n- 👥 **إدارة المستخدمين**: ملفات المستخدمين المختلفة (المسافرون/الوكالات)\n- 🛒 **التجارة الإلكترونية**: كتالوج المنتجات مع إدارة المخزون\n- 📅 **الأحداث**: نشر البحث والتسجيل في الأنشطة\n- 🎫 **نظام الشكاوى**: نظام التذاكر لدعم العملاء\n- 📱 **خلاصة الأخبار الاجتماعية**: مشاركة المنشورات ونصائح السفر\n\n**الهندسة المعمارية التقنية:**\n- 🏗️ هندسة معمارية معيارية (فصل الاهتمامات)\n- 🔌 نمط Singleton لتحسين قاعدة البيانات\n- 🌿 متعدد الفروع Git للتطوير التعاوني\n\n**التقنيات:** PHP OOP، MySQL (PDO)، HTML5/CSS3، JavaScript، Git/GitHub", highlights: ["هندسة معمارية معيارية PHP OOP", "نمط Singleton لاتصالات قاعدة البيانات", "ملف تعريف مزدوج المسافرون/الوكالات", "سير عمل Git متعدد الفروع"] },
      beautyCenterMgmt: { nm: "Beauty Center Management System — تطبيق سطح المكتب المحترف", dc: "تطبيق سطح مكتب متكامل بلغة C++/Qt لإدارة صالونات التجميل مع 7 وحدات مدمجة.", desc_long: "حل سطح مكتب شامل يحول إدارة صالونات التجميل ومراكز العافية.\n\n**الوحدات السبع:**\n- 👥 **العملاء**: CRUD مع التحقق والصور وتنبيهات أعياد الميلاد\n- 👩‍💼 **الموظفون**: الجدولة الديناميكية ومصفوفة المهارات\n- 💆 **الخدمات**: الكتالوج والأسعار والاتجاهات الشهرية\n- 📅 **المواعيد**: التقويم التفاعلي واكتشاف التضارب وتصدير Google Calendar\n- 📦 **المخزون**: تنبيهات الحد الأدنى والقيمة الإجمالية\n- 💎 **الولاء**: نظام برونز/فضي/ذهبي وحساب النقاط\n- 📊 **لوحة المعلومات**: الرسوم البيانية في الوقت الفعلي وتصدير PDF\n\n**الابتكارات:**\n- 🔐 محاكاة التعرف على الوجه مع رسم متحرك للكاميرا\n- 📅 مزامنة Google Calendar عبر ICS\n- 📧 إشعارات البريد الإلكتروني التلقائية\n- 👥 واجهة مزدوجة: المسؤول (وصول كامل) + العميل (بوابة شخصية)\n\n**التقنيات:** C++17، Qt 5.9، SQLite، MVC، QSS، Git\n\n**الخوارزميات الرئيسية:** تحليل التواريخ المتعددة واكتشاف التضارب في الوقت الفعلي وحساب التشابه وإنشاء ICS وتجميع البيانات في الوقت الفعلي", highlights: ["تطبيق C++17 / Qt", "هندسة معمارية MVC", "تصدير Google Calendar (ICS)", "واجهة مزدوجة المسؤول/العميل"] },
    },
  },
};

const LANGS = [
  { code: "en", label: "EN", flag: "🇬🇧" },
  { code: "fr", label: "FR", flag: "🇫🇷" },
  { code: "bm", label: "BM", flag: "🇲🇱" },
  { code: "ar", label: "AR", flag: "🇸🇦" },
];


const TLS = [
  // IA & ML
  { e: "🐍", l: "Python" },
  { e: "🔥", l: "PyTorch" },
  { e: "🧠", l: "TensorFlow" },
  { e: "🤗", l: "HuggingFace" },
  { e: "👁️", l: "OpenCV" },
  { e: "🎯", l: "YOLO" },
  { e: "🤖", l: "CrewAI" },

  // LLM, agents & forecasting
  { e: "🕸️", l: "LangGraph" },
  { e: "📚", l: "RAG" },
  { e: "🗂️", l: "FAISS" },
  { e: "🎙️", l: "Whisper" },
  { e: "🌲", l: "XGBoost" },
  { e: "📈", l: "Prophet" },
  { e: "🔬", l: "Sklearn" },
  { e: "📊", l: "Pandas" },

  // Dev, data, IoT & tools
  { e: "⚡", l: "FastAPI" },
  { e: "🌐", l: "Django" },
  { e: "▲", l: "Next.js" },
  { e: "⚛️", l: "React" },
  { e: "🦋", l: "Flutter" },
  { e: "🖥️", l: "C++" },
  { e: "🐘", l: "PostgreSQL" },
  { e: "🟢", l: "Supabase" },
  { e: "📡", l: "ESP32" },
  { e: "🐳", l: "Docker" },
  { e: "🐧", l: "Linux" },
  { e: "🔀", l: "Git" },
];
function OrbitalTools({ ho, hl }) {
  const rings = [
    { r: 110, speed: 28, items: TLS.slice(0, 6) },
    { r: 200, speed: 45, items: TLS.slice(6, 14) },
    { r: 295, speed: 65, items: TLS.slice(14) },
  ];
  return (
    <div className="orbit" style={{ position: "relative", width: "100%", height: 680, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1 }}>
      {/* Centre */}
      <div style={{ position: "absolute", width: 70, height: 70, borderRadius: "50%", background: "linear-gradient(135deg,var(--nb),var(--rd))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, zIndex: 10, boxShadow: "0 0 30px rgba(236,72,153,0.4)" }}>🤖</div>
      {rings.map((ring, ri) => (
        <div key={ri} style={{
          position: "absolute",
          width: ring.r * 2, height: ring.r * 2,
          borderRadius: "50%",
          border: "1px solid rgba(255,255,255,0.07)",
          animation: `orbit${ri} ${ring.speed}s linear infinite`,
        }}>
          <style>{`
            @keyframes orbit${ri}{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
          `}</style>
          {ring.items.map((t, i) => {
            const angle = (360 / ring.items.length) * i;
            const rad = angle * Math.PI / 180;
            const x = ring.r + ring.r * Math.cos(rad) - 37;
            const y = ring.r + ring.r * Math.sin(rad) - 37;
            return (
              <div key={i} onMouseEnter={ho} onMouseLeave={hl} title={t.l} style={{
                position: "absolute", left: x, top: y,
                width: 74, height: 74, borderRadius: "50%",
                background: "rgba(255,255,255,0.93)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 26, color: "#0d0a2e", cursor: "pointer",
                animation: `counter${ri} ${ring.speed}s linear infinite`,
                transition: "transform .2s,box-shadow .2s",
                boxShadow: "0 4px 14px rgba(0,0,0,0.25)",
              }}
                onMouseOver={e => { e.currentTarget.style.transform = "scale(1.18)"; e.currentTarget.style.boxShadow = "0 8px 28px rgba(236,72,153,0.4)" }}
                onMouseOut={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 4px 14px rgba(0,0,0,0.25)" }}
              >
                <style>{`@keyframes counter${ri}{from{transform:rotate(0deg)}to{transform:rotate(-360deg)}}`}</style>
                {t.e}
                <span style={{ position: "absolute", bottom: -22, fontSize: 8, letterSpacing: 1, color: "var(--tm)", whiteSpace: "nowrap", fontFamily: "'DM Mono'", textTransform: "uppercase" }}>{t.l}</span>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
/* Same tools as a simple list, for small screens */
const ToolList = () => (
  <ul className="tools">{TLS.map(x => <li key={x.l}><span aria-hidden="true">{x.e}</span>{x.l}</li>)}</ul>
);
const PRJ = [
  {
    id: "sysgedoc",
    tp: "tb2",
    lb: "AI Platform",
    nm: "SYSGEDOC — Plateforme d'IA de Mali-Météo",
    dc: "Plateforme d'IA de six modules conçue et déployée pour Mali-Météo, l'agence nationale de la météorologie du Mali.",
    desc_long: "SYSGEDOC réunit la gestion documentaire, l'assistance par IA et la prévision climatique dans une seule plateforme.\n\n1. Recherche sémantique : OCR, embeddings et base vectorielle.\n2. Assistant RAG : réponses avec sources citées et score de pertinence, saisie vocale avec Whisper.\n3. Prévision : sécheresse (indice SPI, Prophet, 12 mois) et pluies (XGBoost, 7 jours), avec carte d'alertes.\n4. Veille scientifique : publications d'arXiv, OpenAlex et Semantic Scholar notées par IA.\n5. Courrier administratif avec signature électronique.\n6. Archivage électronique avec numérisation mobile.",
    tg: ["RAG", "OCR", "Claude", "Whisper", "Supabase", "Next.js", "Prophet", "XGBoost"],
    year: "2026",
    role: "AI & Full-Stack Engineer",
    status: "Deployed",
    metrics: [{"k": "Modules", "v": "6"}, {"k": "Rôles / Roles", "v": "7"}, {"k": "SPI (mois / months)", "v": "12"}, {"k": "Pluie / Rain (days)", "v": "7"}],
    demo: "",
    color: "#60a5fa",
    emoji: "🌦️",
    highlights: ["Déployée pour une agence nationale", "Réponses vérifiables : chaque source est citée", "Sécurité : JWT, RLS, 7 rôles et journal d'audit", "Deux modèles de prévision climatique"],
  },
  {
    id: "trafiq",
    tp: "tr",
    lb: "Computer Vision",
    nm: "TRAFIQ — Surveillance intelligente du trafic",
    dc: "Détection d'incidents routiers par vision et IA explicable, pendant mon stage chez Praxis Systems à Dubaï.",
    desc_long: "TRAFIQ analyse des flux vidéo pour repérer les incidents routiers et aider les opérateurs à réagir.\n\nMa contribution porte sur la partie IA : un détecteur YOLO repère les événements, un LLM de vision décrit la scène et un agent LangGraph évalue le risque et rédige un rapport. Des méthodes d'explicabilité montrent ce qui a motivé chaque décision.\n\nÀ la demande de mon maître de stage, la plateforme a été renommée TRAVIGI : c'est ce nom qui apparaît dans la démo.",
    tg: ["YOLO", "Vision LLM", "LangGraph", "EigenCAM", "LIME", "SHAP"],
    year: "2026",
    role: "AI Engineering Intern",
    status: "Internship",
    metrics: [{"k": "XAI", "v": "3"}, {"k": "Stage / Internship", "v": "Dubai"}, {"k": "Détection", "v": "YOLO"}, {"k": "Agent", "v": "LangGraph"}],
    demo: "https://youtu.be/4jM-1sNkpJ0",
    color: "#10b981",
    emoji: "🚦",
    highlights: ["Stage international, en anglais", "Pipeline YOLO + LLM de vision + agent LangGraph", "IA explicable : EigenCAM, LIME, SHAP", "Tableau de bord temps réel"],
  },
  {
    id: "koriaGroup",
    tp: "tm2",
    lb: "Startup",
    nm: "KORIA GROUP — Startup de conseil en IA",
    dc: "Ma startup de conseil en IA, tournée vers l'agriculture et l'Afrique, avec sa plateforme full-stack en ligne.",
    desc_long: "J'ai fondé KORIA GROUP pour rendre l'IA utile aux organisations africaines, en particulier dans l'agriculture.\n\nJ'assure la direction technique de la plateforme : site et tableau de bord en Next.js, API Django REST, authentification JWT et base PostgreSQL.",
    tg: ["Next.js", "Django REST", "PostgreSQL", "JWT", "React"],
    year: "2026",
    role: "Founder & Technical Lead",
    status: "Online",
    metrics: [{"k": "Depuis / Since", "v": "2026"}, {"k": "Focus", "v": "AgTech"}, {"k": "Région", "v": "Africa"}, {"k": "Stack", "v": "Full"}],
    demo: "https://www.koriagroup.com",
    color: "#a78bfa",
    emoji: "🌍",
    highlights: ["Fondatrice et responsable technique", "Plateforme full-stack déployée en ligne", "Conseil en IA, AgTech et Afrique"],
  },
  {
    id: "startwise",
    tp: "tm2",
    lb: "Multi-Agent AI",
    nm: "StartWise — Conseiller multi-agent pour startups",
    dc: "Un orchestrateur LLaMA 3 coordonne six agents spécialisés pour conseiller les créateurs d'entreprise.",
    desc_long: "StartWise accompagne les porteurs de projet avec plusieurs agents plutôt qu'un seul chatbot.\n\nL'orchestrateur analyse la demande, la confie aux agents compétents, puis rassemble leurs réponses. Un index vectoriel FAISS leur sert de mémoire.\n\n**Ma contribution :** j'ai conçu l'agent Marketing (identité de marque, stratégie de positionnement, génération de logos et de visuels, envoi des rapports sur Telegram), testé la plateforme de bout en bout sur des cas très différents (une marque de parfum de luxe et une start-up de biotech), et préparé le pitch, la démo et la documentation.",
    tg: ["LLaMA 3", "FAISS", "Multi-Agent", "RAG", "Python"],
    year: "2026",
    role: "AI Engineer",
    status: "Academic",
    metrics: [{"k": "Agents", "v": "6"}, {"k": "LLM", "v": "LLaMA 3"}, {"k": "Index", "v": "FAISS"}, {"k": "Type", "v": "RAG"}],
    demo: "https://youtu.be/KqEeI5pATDQ",
    color: "#f9a8d4",
    emoji: "🚀",
    highlights: ["Orchestrateur et six agents spécialisés", "Mémoire vectorielle FAISS", "Projet académique ESPRIT"],
  },
  {
    id: "gabesEye",
    tp: "tr",
    lb: "Environment AI",
    nm: "GabèsEye — Drone contre la pollution",
    dc: "Surveillance de la pollution par drone, segmentation d'images et prévision, au hackathon H12.",
    desc_long: "GabèsEye associe les images d'un drone à des modèles d'IA pour suivre la pollution.\n\nU-Net et YOLOv8 repèrent les zones touchées ; LSTM, Prophet et XGBoost estiment l'évolution à venir.\n\n**Ma contribution :** toute la partie IA, de l'entraînement des modèles de segmentation aux prévisions. Mes coéquipiers ont développé l'application.",
    tg: ["U-Net", "YOLOv8", "LSTM", "Prophet", "XGBoost", "Drone"],
    year: "2026",
    role: "AI Engineer (team)",
    status: "Hackathon",
    metrics: [{"k": "Hackathon", "v": "H12"}, {"k": "Vision", "v": "2"}, {"k": "Prévision", "v": "3"}, {"k": "Focus", "v": "Pollution"}],
    demo: "https://youtu.be/AFaM2NbFIWI",
    color: "#10b981",
    emoji: "🛰️",
    highlights: ["Segmentation avec U-Net et YOLOv8", "Prévisions avec LSTM, Prophet et XGBoost", "Prototype réalisé en hackathon"],
  },
  {
    id: "smartGreenCampus",
    tp: "tb2",
    lb: "IoT & AI Agents",
    nm: "Smart & Green Campus — 3e prix",
    dc: "Campus connecté associant réseau Cisco, capteurs ESP32 et agents IA pour la sécurité et l'énergie.",
    desc_long: "Ce projet relie l'infrastructure d'un campus à des agents IA.\n\nLes capteurs ESP32 remontent les données par un réseau Cisco ; les agents les exploitent pour renforcer la sécurité et réduire la consommation d'énergie.",
    tg: ["Cisco", "ESP32", "IoT", "AI Agents"],
    year: "2026",
    role: "AI & IoT Engineer (team)",
    status: "3rd Prize",
    metrics: [{"k": "Prix / Prize", "v": "#3"}, {"k": "IoT", "v": "ESP32"}, {"k": "Réseau", "v": "Cisco"}, {"k": "IA", "v": "Agents"}],
    demo: "https://youtu.be/1JZFbdmUpsk",
    color: "#3b82f6",
    emoji: "🏫",
    highlights: ["3e prix, ESPRIT 2026", "Réseau, capteurs et IA réunis", "Agents pour la sécurité et l'énergie"],
  },
  {
    id: "cleanGreen",
    tp: "tr",
    lb: "Computer Vision",
    nm: "Clean & Green — 1er prix",
    dc: "Détection de déchets par vision (ResNet50) et application mobile, réalisées en 48 heures.",
    desc_long: "Notre équipe a remporté le hackathon Clean & Green avec une application mobile qui reconnaît les déchets.\n\nLe modèle ResNet50 et l'application ont été réalisés en 48 heures.",
    tg: ["ResNet50", "Mobile App", "Computer Vision"],
    year: "2025",
    role: "AI Engineer (team)",
    status: "1st Prize",
    metrics: [{"k": "Prix / Prize", "v": "#1"}, {"k": "Durée", "v": "48 h"}, {"k": "Modèle", "v": "ResNet50"}, {"k": "App", "v": "Mobile"}],
    demo: "",
    photo: "/img/clean-green-1er-prix.jpg",
    color: "#10b981",
    emoji: "♻️",
    highlights: ["1er prix du hackathon 2025", "Classification d'images avec ResNet50", "Application mobile livrée en 48 h"],
  },
  {
    id: "santeConnect",
    tp: "tb2", // Style existant
    lb: "Health Tech", // Label court
    nm: "SANTÉ CONNECT — AI-Driven Post-Hospitalization Monitoring",
    dc: "Système de monitoring post-hospitalisation intégrant IA, IoT et plateformes web, développé avec le Ministère de la Santé.",
    desc_long: `Un système de télésurveillance innovant développé en collaboration avec le Ministère de la Santé (Tunisie) et l'ESPRIT.

**Composants clés :**
- ⌚ **Montre connectée** : Prototype ESP8266 avec capteurs MAX30102 (rythme cardiaque + SpO₂)
- 🤖 **Agents IA médicaux** : ClinicalBERT, LLM pour analyse clinique et détection de risques
- 📄 **OCR médical** : Extraction et structuration des prescriptions
- 💬 **Assistant patient** : Chatbot pour expliquer les traitements
- 📊 **Dashboards** : Interfaces médecin et patient

**Innovations techniques :**
- Pipeline complet : capteur → filtrage → IA → dashboard
- Multi-agents pour raisonnement médical
- IA explicable en contexte médical
- Traitement temps-réel des signaux physiologiques

**Technologies :** ESP8266, MAX30102, FastAPI, ClinicalBERT, React, PPG-DaLiA`,
    tg: ["ESP8266", "FastAPI", "ClinicalBERT", "IoT", "React"],
    year: "2025",
    role: "AI Engineer",
    status: "Prototype",
    metrics: [
      { k: "Modules", v: "5" },
      { k: "Capteur", v: "MAX30102" },
      { k: "Modèle", v: "ClinicalBERT" },
      { k: "Partenaire", v: "Ministère" }
    ],
    demo: "https://youtu.be/MJYDYnQYUc0",
    color: "#60a5fa", // Bleu médical
    emoji: "🏥",
    highlights: [
      "Projet Ministère de la Santé + ESPRIT",
      "Pipeline capteur → IA → dashboard",
      "Multi-agents médicaux (ClinicalBERT)",
      "IA explicable pour décisions cliniques"
    ],
  },
  {
    id: "droneProject",
    tp: "tr",
    lb: "Computer Vision & IoT",
    nm: "TerraMorph — Drone agricole intelligent",
    dc: "Drone agricole ESP32 à capteurs de sol (NPK, pH, GPS) et détection des maladies des plantes, réalisé chez SIKANET avec Mali-Météo.",
    desc_long: "TerraMorph est le projet de mon stage chez SIKANET (Bamako), mené avec Mali-Météo, pour suivre les cultures depuis les airs et au sol.\n\n**Ce que fait le drone :**\n- 🌱 Mesures du sol avec des capteurs NPK et pH, localisées par GPS\n- 📸 Images aériennes prises avec une ESP32-CAM\n- 🌿 Détection des maladies des plantes avec EfficientNet\n- 🎯 Détection d'objets avec YOLOv5, traitement d'images avec OpenCV\n\n**Architecture :**\nESP32-CAM et capteurs → transmission WiFi/RF → ordinateur au sol → inférence IA\n\n**Pourquoi cette architecture ?** L'ESP32 ne peut pas faire tourner de gros modèles de deep learning : les images sont donc analysées au sol.\n\n🏆 Ce travail a reçu le **prix de la meilleure communication orale** au colloque international EBC'2025 (ASTEE, Hammamet).",
    tg: ["ESP32", "ESP32-CAM", "EfficientNet", "YOLOv5", "OpenCV", "NPK / pH"],
    year: "2025",
    role: "AI & IoT Engineer",
    status: "Internship",
    metrics: [{ k: "Capteurs", v: "3" }, { k: "Prix / Prize", v: "EBC'25" }, { k: "Partenaire", v: "Mali-Météo" }, { k: "Stage / Internship", v: "SIKANET" }],
    demo: "https://youtu.be/bvIQ6ZaHMio",
    color: "#10b981",
    emoji: "🚁",
    highlights: ["Prix de la meilleure communication orale, EBC'2025", "Stage chez SIKANET, avec Mali-Météo", "Capteurs de sol NPK, pH et GPS", "Détection des maladies des plantes (EfficientNet)", "Capture à bord, analyse IA au sol"],
  },
  {
    id: "learnRoom",
    tp: "tm2",
    lb: "Web Platform",
    nm: "LearnRoom — Plateforme d'archivage d'examens",
    dc: "Plateforme d'archivage d'examens conçue et déployée pendant mon stage full-stack chez LogoneDigital (Django, API REST).",
    desc_long: "LearnRoom rassemble les sujets d'examens des années passées en un seul endroit, pour que les étudiants les retrouvent et les consultent facilement.\n\nPendant mon stage chez LogoneDigital, j'ai conçu et déployé l'application de bout en bout : back-end Django et API REST.",
    tg: ["Django", "REST API", "Python", "Full-Stack"],
    year: "2024",
    role: "Full-Stack Developer Intern",
    status: "Internship",
    metrics: [{ k: "Stage / Internship", v: "LogoneDigital" }, { k: "Framework", v: "Django" }, { k: "API", v: "REST" }, { k: "Type", v: "Full-stack" }],
    demo: "https://youtu.be/yjQvRkCK-QY",
    color: "#a78bfa",
    emoji: "📚",
    highlights: ["Stage full-stack chez LogoneDigital", "Back-end Django et API REST", "Conçue et déployée de bout en bout"],
  },
  {
    id: "smartRecruitment",
    tp: "tm2", // Style existant (violet comme MLOps)
    lb: "Recruitment AI",
    nm: "Smart Recruitment — Intelligent Hiring System",
    dc: "Plateforme de recrutement IA développée avec ACTIA, intégrant NLP, vision par ordinateur et orchestration multi-agents pour automatiser tout le processus d'embauche.",
    desc_long: `Une plateforme de recrutement complète développée en partenariat avec ACTIA, transformant la façon dont les entreprises identifient, évaluent et communiquent avec les candidats.

**Modules clés :**
- 💬 **Chatbot IA** : Interaction temps réel avec embeddings sémantiques + LLaMA 3
- 📄 **Parsing CV** : 5,554 CV traités (3,258 PDF + 2,296 DOCX)
- 🤝 **Matching** : Similarité sémantique avec BGE-M3 + LLaMA
- 📊 **Shortlisting** : Scoring automatique avec LLaMA 3.1
- 📧 **Communication** : Emails personnalisés générés par IA
- 🎥 **Interview virtuelle** : Analyse voix (Whisper) + visage (VGG19) + détection téléphone (YOLOv8)
- 🔍 **IA Explicable** : LIME pour expliquer les décisions

**Technologies :** LLaMA 3, BGE-M3, YOLOv8, Whisper, VGG19, MediaPipe, CrewAI, Gradio

**Impact :** un processus de sélection plus objectif et transparent`,
    tg: ["LLaMA 3", "YOLOv8", "Whisper", "CrewAI", "NLP", "Computer Vision"],
    year: "2025",
    role: "AI Engineer",
    status: "Completed",
    metrics: [
      { k: "CV traités", v: "5,554" },
      { k: "Modèles IA", v: "7+" },
      { k: "Modules", v: "5" },
      { k: "XAI", v: "LIME" }
    ],
    demo: "https://youtu.be/hCH41USDJT8",
    color: "#a78bfa", // Violet
    emoji: "🤖",
    highlights: [
      "Partenariat avec ACTIA",
      "Pipeline multimodal texte + voix + vision",
      "5,554 CV analysés automatiquement",
      "IA explicable avec LIME"
    ],
  },
  {
    id: "aspireHealth",
    tp: "tb2", // Style bleu comme Santé Connect
    lb: "ML Analytics",
    nm: "Aspire — Health Inspections ML Platform",
    dc: "Plateforme d'analyse prédictive pour inspections sanitaires utilisant 300,000+ enregistrements pour prédire les risques et prioriser les contrôles.",
    desc_long: `Une solution ML développée pour transformer les inspections sanitaires aux États-Unis, où 48 millions de personnes sont touchées chaque année par des maladies d'origine alimentaire.

**Le problème :**
- ❌ Subjectivité dans les scores d'inspection
- ❌ Données publiées avec des semaines de retard
- ❌ Manque de transparence pour le public
- ❌ Approche réactive (après les problèmes)

**Les données :**
- 📊 300,000+ enregistrements d'inspections
- 📊 160,000+ établissements analysés (Comté de LA)
- 📊 Données démographiques (densité population, revenus)

**Modèles ML déployés :**
- 📈 **Régression** : Prédiction de sévérité des violations
- 🏷️ **Classification** : Identification des établissements à risque
- ⏱️ **Time Series** : Prévision des tendances d'inspection

**KPIs suivis :**
- Nombre moyen d'inspections par établissement
- Score moyen par établissement
- Fréquence des violations graves
- Efficacité des inspecteurs
- Années moyennes de propriété

**Impact :** Prédiction proactive des risques, réduction des délais, transparence accrue pour le public.`,
    tg: ["Python", "Scikit-learn", "XGBoost", "Pandas", "Time Series", "BI"],
    year: "2024",
    role: "AI Engineer",
    status: "Completed",
    metrics: [
      { k: "Inspections analysées", v: "300K+" },
      { k: "Établissements", v: "160K+" },
      { k: "Modèles ML", v: "3 types" },
      { k: "KPIs suivis", v: "6" }
    ],
    demo: "https://youtu.be/jVbrtPiOvPY",
    color: "#10b981", // Vert émeraude (pour santé/propreté)
    emoji: "🏥",
    highlights: [
      "300,000+ inspections analysées",
      "Prédiction proactive des risques sanitaires",
      "KPIs temps réel pour inspecteurs",
      "Solution pour 48M de personnes concernées"
    ],
  },
  {
    id: "healthyLiving",
    tp: "tb2", // Style bleu
    lb: "Health Platform",
    nm: "Healthy Living — Predictive Health Platform",
    dc: "Application web Django intégrant l'IA pour centraliser les données patients, prédire les risques de réadmission et automatiser la priorisation des urgences.",
    desc_long: `Une solution numérique complète pour les hôpitaux face aux défis de gestion des données patients et de priorisation des urgences.

**Problèmes résolus :**
- 📊 Gestion inefficace des données patients
- 🚑 Difficulté à prioriser les urgences
- 📝 Charge administrative excessive
- 🤝 Coordination limitée entre services

**Solution technique :**
- 🔐 Authentification multi-rôles (admin, médecin, staff)
- 📋 Gestion complète des patients et dossiers médicaux
- 🤖 Système de rendez-vous avec priorisation IA
- 💬 Chatbot patient 24/7 (Kommunicate)
- 📈 Modèle prédictif de réadmission (NLP/Transformers)
- 💰 Facturation automatisée
- 📊 Tableaux de bord et rapports temps réel

**Technologies :** Django, Python, SQLite, Transformers (Hugging Face), NLP, Kommunicate, Bootstrap, Figma

**Impact :** moins de tâches administratives, priorisation plus rapide, meilleure coordination, support patient continu.`,
    tg: ["Django", "Python", "Transformers", "NLP", "Bootstrap", "SQLite"],
    year: "2024",
    role: "AI & Web Developer",
    status: "Completed",
    metrics: [
      { k: "Framework", v: "Django" },
      { k: "Rôles utilisateurs", v: "3" },
      { k: "Chatbot", v: "24/7" },
      { k: "Prédiction", v: "Réadmission" }
    ],
    demo: "", // the previous video is no longer available on YouTube
    color: "#3b82f6", // Bleu
    emoji: "🏥",
    highlights: [
      "Priorisation IA des urgences",
      "Modèle prédictif NLP pour réadmission",
      "Chatbot patient 24/7 avec Kommunicate",
      "Facturation automatisée"
    ],
  },
  {
    id: "adventureHub",
    tp: "tm2", // Style violet
    lb: "Social Platform",
    nm: "AdventureHub — Social Travel Platform",
    dc: "Plateforme sociale combinant networking voyageur et services touristiques, avec modules e-commerce, gestion d'événements et système de réclamations.",
    desc_long: `Une plateforme full-stack unifiant les mondes du partage social et de la réservation touristique pour créer une expérience utilisateur intégrée.

**Modules principaux :**
- 👥 **Gestion utilisateurs** : Profils différenciés (voyageurs/agences)
- 🛒 **E-commerce** : Catalogue produits avec gestion de stock
- 📅 **Événements** : Publication, recherche et inscription aux activités
- 🎫 **Système de réclamations** : Ticketing pour support client
- 📱 **Fil social** : Partage de posts et conseils voyage

**Architecture technique :**
- 🏗️ Architecture modulaire (séparation des préoccupations)
- 🔌 Pattern Singleton pour optimisation BDD
- 🌿 Multi-branches Git pour développement collaboratif

**Technologies :** PHP OOP, MySQL (PDO), HTML5/CSS3, JavaScript, Git/GitHub`,
    tg: ["PHP", "MySQL", "PDO", "OOP", "Git", "Singleton Pattern"],
    year: "2024",
    role: "Full-Stack Developer",
    status: "Completed",
    metrics: [
      { k: "Modules", v: "5" },
      { k: "Profils", v: "2" },
      { k: "Patterns", v: "Singleton" },
      { k: "Base de données", v: "Optimisée" }
    ],
    demo: "", // Lien YouTube à ajouter
    color: "#a78bfa", // Violet comme Smart Recruitment
    emoji: "🌍",
    highlights: [
      "Architecture modulaire PHP OOP",
      "Pattern Singleton pour connexions BDD",
      "Double profil voyageurs/agences",
      "Workflow Git multi-branches"
    ],
  },
  {
    id: "beautyCenterMgmt",
    tp: "tr", // Style rose comme Drone Project
    lb: "Desktop App",
    nm: "Beauty Center Management System — Professional Desktop Application",
    dc: "Application desktop complète en C++/Qt pour la gestion de salons de beauté avec 7 modules intégrés.",
    desc_long: `Une solution desktop complète transformant la gestion des salons de beauté et centres de bien-être.

**Les 7 modules :**
- 👥 **Clients** : CRUD avec validation, photos, alertes anniversaire
- 👩‍💼 **Employés** : Planning dynamique, matrice de compétences
- 💆 **Services** : Catalogue, tarifs, tendances mensuelles
- 📅 **Rendez-vous** : Calendrier interactif, détection conflits, export Google Calendar
- 📦 **Stock** : Alertes seuil bas, valeur totale
- 💎 **Loyauté** : Système Bronze/Silver/Gold, calcul points
- 📊 **Dashboard** : Graphiques temps réel, export PDF

**Innovations :**
- 🔐 Simulation reconnaissance faciale avec animation caméra
- 📅 Synchronisation Google Calendar via ICS
- 📧 Notifications email automatiques
- 👥 Interface double : Admin (accès complet) + Client (portail personnel)

**Technologies :** C++17, Qt 5.9, SQLite, MVC, QSS, Git

**Algorithmes clés :** Parsing dates multiples, détection conflits temps réel, calcul similarité, génération ICS, agrégation données temps réel`,
    tg: ["C++", "Qt", "SQLite", "MVC", "OOP", "Desktop"],
    year: "2023",
    role: "Software Developer",
    status: "Completed",
    metrics: [
      { k: "Langage", v: "C++17" },
      { k: "Modules", v: "7" },
      { k: "Tables SQL", v: "12" },
      { k: "Innovations", v: "4" }
    ],
    demo: "https://youtu.be/k7sG180tl9k",
    color: "#f9a8d4", // Rose comme Drone Project
    emoji: "💅",
    highlights: [
      "Application C++17 / Qt",
      "Architecture MVC",
      "Export Google Calendar (ICS)",
      "Double interface Admin/Client"
    ],
  }
];

function AN({ to, sx = "" }) { const [v, sv] = useState(0); const r = useRef(); useEffect(() => { const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { let c = 0; const t = () => { c++; sv(c); if (c < to) setTimeout(t, 28) }; t(); o.disconnect() } }, { threshold: .5 }); if (r.current) o.observe(r.current); return () => o.disconnect() }, [to]); return <span ref={r}>{v}{sx}</span> }

/* ── Traductions des projets ── */
const getProjectTranslation = (projectId, lang) => {
  const projectTranslations = T[lang]?.projects?.[projectId] || {};
  return projectTranslations;
};

/* ── Bitmap 5×7 pour chaque lettre ── */
const F = { " ": [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], "A": [[0, 1, 1, 1, 0], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 1, 1, 1, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1]], "B": [[1, 1, 1, 1, 0], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 1, 1, 1, 0], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 1, 1, 1, 0]], "C": [[0, 1, 1, 1, 1], [1, 0, 0, 0, 0], [1, 0, 0, 0, 0], [1, 0, 0, 0, 0], [1, 0, 0, 0, 0], [1, 0, 0, 0, 0], [0, 1, 1, 1, 1]], "D": [[1, 1, 1, 1, 0], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 1, 1, 1, 0]], "E": [[1, 1, 1, 1, 1], [1, 0, 0, 0, 0], [1, 0, 0, 0, 0], [1, 1, 1, 1, 0], [1, 0, 0, 0, 0], [1, 0, 0, 0, 0], [1, 1, 1, 1, 1]], "F": [[1, 1, 1, 1, 1], [1, 0, 0, 0, 0], [1, 0, 0, 0, 0], [1, 1, 1, 1, 0], [1, 0, 0, 0, 0], [1, 0, 0, 0, 0], [1, 0, 0, 0, 0]], "G": [[0, 1, 1, 1, 1], [1, 0, 0, 0, 0], [1, 0, 0, 0, 0], [1, 0, 1, 1, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [0, 1, 1, 1, 1]], "H": [[1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 1, 1, 1, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1]], "I": [[0, 1, 1, 1, 0], [0, 0, 1, 0, 0], [0, 0, 1, 0, 0], [0, 0, 1, 0, 0], [0, 0, 1, 0, 0], [0, 0, 1, 0, 0], [0, 1, 1, 1, 0]], "J": [[0, 0, 1, 1, 1], [0, 0, 0, 1, 0], [0, 0, 0, 1, 0], [0, 0, 0, 1, 0], [1, 0, 0, 1, 0], [1, 0, 0, 1, 0], [0, 1, 1, 0, 0]], "K": [[1, 0, 0, 0, 1], [1, 0, 0, 1, 0], [1, 0, 1, 0, 0], [1, 1, 0, 0, 0], [1, 0, 1, 0, 0], [1, 0, 0, 1, 0], [1, 0, 0, 0, 1]], "L": [[1, 0, 0, 0, 0], [1, 0, 0, 0, 0], [1, 0, 0, 0, 0], [1, 0, 0, 0, 0], [1, 0, 0, 0, 0], [1, 0, 0, 0, 0], [1, 1, 1, 1, 1]], "M": [[1, 0, 0, 0, 1], [1, 1, 0, 1, 1], [1, 0, 1, 0, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1]], "N": [[1, 0, 0, 0, 1], [1, 1, 0, 0, 1], [1, 0, 1, 0, 1], [1, 0, 0, 1, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1]], "O": [[0, 1, 1, 1, 0], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [0, 1, 1, 1, 0]], "P": [[1, 1, 1, 1, 0], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 1, 1, 1, 0], [1, 0, 0, 0, 0], [1, 0, 0, 0, 0], [1, 0, 0, 0, 0]], "Q": [[0, 1, 1, 1, 0], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 0, 1, 0, 1], [1, 0, 0, 1, 0], [0, 1, 1, 0, 1]], "R": [[1, 1, 1, 1, 0], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 1, 1, 1, 0], [1, 0, 1, 0, 0], [1, 0, 0, 1, 0], [1, 0, 0, 0, 1]], "S": [[0, 1, 1, 1, 1], [1, 0, 0, 0, 0], [1, 0, 0, 0, 0], [0, 1, 1, 1, 0], [0, 0, 0, 0, 1], [0, 0, 0, 0, 1], [1, 1, 1, 1, 0]], "T": [[1, 1, 1, 1, 1], [0, 0, 1, 0, 0], [0, 0, 1, 0, 0], [0, 0, 1, 0, 0], [0, 0, 1, 0, 0], [0, 0, 1, 0, 0], [0, 0, 1, 0, 0]], "U": [[1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [0, 1, 1, 1, 0]], "V": [[1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [0, 1, 0, 1, 0], [0, 0, 1, 0, 0]], "W": [[1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 0, 1, 0, 1], [1, 0, 1, 0, 1], [1, 1, 0, 1, 1], [1, 0, 0, 0, 1]], "X": [[1, 0, 0, 0, 1], [0, 1, 0, 1, 0], [0, 0, 1, 0, 0], [0, 0, 1, 0, 0], [0, 0, 1, 0, 0], [0, 1, 0, 1, 0], [1, 0, 0, 0, 1]], "Y": [[1, 0, 0, 0, 1], [0, 1, 0, 1, 0], [0, 0, 1, 0, 0], [0, 0, 1, 0, 0], [0, 0, 1, 0, 0], [0, 0, 1, 0, 0], [0, 0, 1, 0, 0]], "Z": [[1, 1, 1, 1, 1], [0, 0, 0, 0, 1], [0, 0, 0, 1, 0], [0, 0, 1, 0, 0], [0, 1, 0, 0, 0], [1, 0, 0, 0, 0], [1, 1, 1, 1, 1]], ":": [[0, 0, 0, 0, 0], [0, 0, 1, 0, 0], [0, 0, 1, 0, 0], [0, 0, 0, 0, 0], [0, 0, 1, 0, 0], [0, 0, 1, 0, 0], [0, 0, 0, 0, 0]], "!": [[0, 0, 1, 0, 0], [0, 0, 1, 0, 0], [0, 0, 1, 0, 0], [0, 0, 1, 0, 0], [0, 0, 1, 0, 0], [0, 0, 0, 0, 0], [0, 0, 1, 0, 0]] };

const WORDS = ["INTELLIGENCE", "ARTIFICIELLE", "AI:ENGINEER", "DEEP:LEARNING", "NEURAL:NET"];
const ROWS = 7, CGAP = 2;
const WIDEST = Math.max(...WORDS.map(w => w.length)) * (5 + CGAP);

function DotMatrix({ dk }) {
  const cvs = useRef();
  const st = useRef({ wi: 0, phase: "type", char: 0, pause: 0 });

  useEffect(() => {
    const c = cvs.current; if (!c) return;
    const ctx = c.getContext("2d");
    let raf, last = 0, onScreen = true;
    const watcher = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting });
    watcher.observe(c);
    // Image désert comme dans le portfolio original
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1600&q=85";
    let imgReady = false;
    img.onload = () => { imgReady = true };

    function resize() {
      c.width = c.offsetWidth * devicePixelRatio;
      c.height = c.offsetHeight * devicePixelRatio;
      ctx.scale(devicePixelRatio, devicePixelRatio);
    }
    resize();
    window.addEventListener("resize", resize);

    function cols(text, nch) {
      const cs = [];
      for (const ch of text.slice(0, nch)) {
        const g = F[ch] || F[" "];
        for (let col = 0; col < 5; col++) { cs.push(g.map(r => r[col])) }
        for (let s = 0; s < CGAP; s++)cs.push([0, 0, 0, 0, 0, 0, 0]);
      }
      return cs;
    }

    function frame(ts) {
      if (!onScreen) { raf = requestAnimationFrame(frame); return; }
      const W = c.offsetWidth, H = c.offsetHeight;
      const STEP = Math.min(13, (W - 24) / WIDEST), DOT = STEP * 10 / 13, RAD = DOT / 4;
      ctx.clearRect(0, 0, W, H);

      // Image désert en fond couvrant tout le cadre
      if (imgReady) {
        ctx.drawImage(img, 0, 0, W, H);
        ctx.fillStyle = "rgba(0,0,0,0.42)";
        ctx.fillRect(0, 0, W, H);
      } else {
        const bg = ctx.createLinearGradient(0, 0, W, 0);
        bg.addColorStop(0, "#7a1e00"); bg.addColorStop(.5, "#c03500"); bg.addColorStop(1, "#8b2000");
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      }

      // Grille de carreaux couvrant TOUT le cadre (pas juste le texte)
      const totalCols = Math.ceil(W / STEP) + 2;
      const totalRows = Math.ceil(H / STEP) + 2;
      ctx.beginPath();
      for (let ri = 0; ri < totalRows; ri++) {
        for (let ci = 0; ci < totalCols; ci++) ctx.rect(ci * STEP - 1, ri * STEP - 1, DOT, DOT);
      }
      ctx.fillStyle = "rgba(255,255,255,0.14)"; ctx.fill();

      const word = WORDS[st.current.wi];
      const full = cols(word, word.length);
      const visible = cols(word, st.current.char);
      const startX = Math.max(12, (W - full.length * STEP) / 2);
      const startY = (H - ROWS * STEP) / 2;

      // Carreaux allumés lettre par lettre avec glow
      visible.forEach((col, ci) => {
        col.forEach((on, ri) => {
          if (!on) return;
          const x = startX + ci * STEP, y = startY + ri * STEP;
          ctx.shadowBlur = 12; ctx.shadowColor = "rgba(255,240,200,0.9)";
          ctx.beginPath(); ctx.roundRect(x, y, DOT, DOT, RAD);
          ctx.fillStyle = "#ffffff"; ctx.fill();
          ctx.shadowBlur = 0;
        });
      });

      // Curseur clignotant
      if (st.current.phase === "type" && st.current.char < word.length) {
        const ci = visible.length;
        const blink = Math.floor(ts / 380) % 2 === 0;
        if (blink) {
          for (let ri = 0; ri < ROWS; ri++) {
            const x = startX + ci * STEP, y = startY + ri * STEP;
            ctx.beginPath(); ctx.roundRect(x, y, DOT, DOT, RAD);
            ctx.fillStyle = "rgba(255,210,120,0.9)"; ctx.fill();
          }
        }
      }

      // Machine à états
      const dt = ts - last;
      if (st.current.phase === "type") {
        if (dt > 75) {
          last = ts;
          if (st.current.char < word.length) st.current.char++;
          else { st.current.phase = "pause"; last = ts; }
        }
      } else if (st.current.phase === "pause") {
        if (dt > 2400) { st.current.phase = "erase"; last = ts; }
      } else if (st.current.phase === "erase") {
        if (dt > 38) {
          last = ts;
          if (st.current.char > 0) st.current.char--;
          else { st.current.wi = (st.current.wi + 1) % WORDS.length; st.current.phase = "type"; last = ts; }
        }
      }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); watcher.disconnect(); window.removeEventListener("resize", resize) };
  }, [dk]);

  return (
    <div style={{
      position: "relative", height: 220, overflow: "hidden",
      borderTop: "1px solid rgba(255,255,255,0.08)",
      borderBottom: "1px solid rgba(255,255,255,0.08)"
    }}>
      <canvas ref={cvs} style={{ width: "100%", height: "100%", display: "block" }} />
    </div>
  );
}

/* ══════════════════════════════════════════════
   PROJECT MODAL — vue détail plein écran
══════════════════════════════════════════════ */
function ProjectModal({ p, onClose, dk, t, lang }) {
  const c = CONTENT[lang];
  const term = x => c.terms[x] || x;
  const isVideo = /youtu\.?be/.test(p.demo);
  const closeRef = useRef();
  const [demoLoaded, setDemoLoaded] = useState(false);
  const [tab, setTab] = useState("overview"); // overview | demo
  
  // Récupérer les traductions du projet selon la langue
  const projTrans = getProjectTranslation(p.id, lang);
  
  // Utiliser les traductions si disponibles, sinon utiliser les valeurs par défaut (français)
  const displayProject = {
    ...p,
    nm: projTrans.nm || p.nm,
    dc: projTrans.dc || p.dc,
    desc_long: projTrans.desc_long || p.desc_long,
    highlights: projTrans.highlights || p.highlights,
  };

  // Fermer avec Escape
  useEffect(() => {
    const fn = e => { if (e.key === "Escape") onClose() };
    document.addEventListener("keydown", fn);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => { document.removeEventListener("keydown", fn); document.body.style.overflow = "" };
  }, [onClose]);

  const accent = displayProject.color;

  const getYoutubeEmbedUrl = (url) => {
    if (!url) return null;

    // Pour youtu.be/XXXXX
    let match = url.match(/youtu\.be\/([^?&]+)/);
    if (match) return `https://www.youtube-nocookie.com/embed/${match[1]}`;

    // Pour youtube.com/watch?v=XXXXX
    match = url.match(/[?&]v=([^?&]+)/);
    if (match) return `https://www.youtube-nocookie.com/embed/${match[1]}`;

    // Si c'est déjà un embed
    match = url.match(/youtube\.com\/embed\/([^?&]+)/);
    if (match) return url;

    // Fallback : utiliser l'URL originale (pour autres sites)
    return url;
  };

  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, zIndex: 2000,
      background: "rgba(0,0,0,0.82)",
      backdropFilter: "blur(14px)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "20px",
      animation: "fadeIn .25s ease",
    }}>
      <style>{`
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes slideUp{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:translateY(0)}}
        .modal-tab{padding:10px 22px;border-radius:30px;font-family:'DM Mono';font-size:10px;letter-spacing:2px;text-transform:uppercase;cursor:pointer;border:none;transition:all .2s}
        .modal-tab.active{color:#fff}
        .modal-tab.inactive{background:transparent;color:rgba(255,255,255,0.35);border:1px solid rgba(255,255,255,0.1)}
        .modal-tab.inactive:hover{color:rgba(255,255,255,0.7);border-color:rgba(255,255,255,0.25)}
        .hl-item{display:flex;align-items:flex-start;gap:10px;margin-bottom:10px;font-family:'DM Mono';font-size:11px;line-height:1.7;color:rgba(255,255,255,0.6)}
        .light .hl-item{color:rgba(13,10,46,0.6)}
        .metric-card{background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:12px;padding:16px 18px;text-align:center}
        .light .metric-card{background:rgba(30,58,138,0.05);border-color:rgba(30,58,138,0.1)}
      `}</style>

      {/* Panneau modal — stoppe la propagation pour ne pas fermer */}
      <div onClick={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={displayProject.nm} style={{
        width: "100%", maxWidth: 1100, maxHeight: "92dvh",
        background: dk ? "#0b1530" : "#fff",
        borderRadius: 24,
        border: `1px solid ${accent}33`,
        boxShadow: `0 40px 120px rgba(0,0,0,0.6), 0 0 0 1px ${accent}22`,
        overflow: "hidden",
        display: "flex", flexDirection: "column",
        animation: "slideUp .3s ease",
      }}>

        {/* ── Header ── */}
        <div className="m-head" style={{
          borderBottom: `1px solid ${dk ? "rgba(255,255,255,0.07)" : "rgba(30,58,138,0.1)"}`,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          background: `linear-gradient(90deg,${accent}11,transparent)`,
          flexShrink: 0,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{
              width: 50, height: 50, borderRadius: 14,
              background: `${accent}22`, border: `1px solid ${accent}44`,
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
            }}>{p.emoji}</div>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                <span style={{ fontFamily: "'DM Mono'", fontSize: 10, letterSpacing: 2, color: accent, textTransform: "uppercase" }}>{p.lb}</span>
                <span style={{
                  background: `${accent}22`, color: accent,
                  fontSize: 9, padding: "2px 8px", borderRadius: 20,
                  fontFamily: "'DM Mono'", letterSpacing: 1,
                }}>{term(p.status)}</span>
              </div>
              <h2 style={{ fontFamily: "'Bebas Neue'", fontSize: "clamp(22px,3vw,34px)", color: dk ? "#fff" : "#0d0a2e", lineHeight: 1 }}>{displayProject.nm}</h2>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {/* Tabs */}
            <div style={{ display: isVideo ? "flex" : "none", gap: 6, background: dk ? "rgba(255,255,255,0.05)" : "rgba(30,58,138,0.05)", padding: 4, borderRadius: 30 }}>
              {[["overview", t.modalOverview], ...(isVideo ? [["demo", t.modalDemo]] : [])].map(([id, label]) => (
                <button key={id} className={`modal-tab ${tab === id ? "active" : "inactive"}`}
                  style={tab === id ? { background: accent } : {}}
                  onClick={() => setTab(id)}>{label}</button>
              ))}
            </div>
            {/* Close */}
            <button ref={closeRef} aria-label={c.close} onClick={onClose} style={{
              flexShrink: 0,
              width: 38, height: 38, borderRadius: "50%", border: `1px solid ${dk ? "rgba(255,255,255,0.15)" : "rgba(30,58,138,0.15)"}`,
              background: "transparent", color: dk ? "rgba(255,255,255,0.5)" : "rgba(13,10,46,0.5)",
              fontSize: 18, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
              transition: "all .2s",
            }}
              onMouseOver={e => { e.currentTarget.style.background = accent; e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderColor = accent }}
              onMouseOut={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = dk ? "rgba(255,255,255,0.5)" : "rgba(13,10,46,0.5)"; e.currentTarget.style.borderColor = dk ? "rgba(255,255,255,0.15)" : "rgba(30,58,138,0.15)" }}
            >✕</button>
          </div>
        </div>

        {/* ── Corps scrollable ── */}
        <div style={{ overflowY: "auto", flex: 1 }}>

          {tab === "overview" && (
            <div className="m-body">

              {/* Colonne gauche */}
              <div>
                {/* Description longue */}
                <div style={{ marginBottom: 28 }}>
                  <div style={{ fontFamily: "'DM Mono'", fontSize: 10, letterSpacing: 3, color: accent, textTransform: "uppercase", marginBottom: 12 }}>{t.modalAbout}</div>
                  <RichText text={displayProject.desc_long} />
                </div>

                {/* Photo (when there is no video) */}
                {p.photo && (
                  <figure style={{ margin: "0 0 28px" }}>
                    <img src={p.photo} alt={t.modalPhoto} loading="lazy" style={{ width: "100%", maxWidth: 420, borderRadius: 14, display: "block", border: `1px solid ${accent}33` }} />
                    <figcaption style={{ fontFamily: "'DM Mono'", fontSize: 10, letterSpacing: 1, marginTop: 8, color: dk ? "rgba(255,255,255,0.45)" : "rgba(13,10,46,0.45)" }}>{t.modalPhoto}</figcaption>
                  </figure>
                )}

                {/* Points forts */}
                <div style={{ marginBottom: 28 }}>
                  <div style={{ fontFamily: "'DM Mono'", fontSize: 10, letterSpacing: 3, color: accent, textTransform: "uppercase", marginBottom: 14 }}>{t.modalKeys}</div>
                  {displayProject.highlights.map((h, i) => (
                    <div key={i} className="hl-item">
                      <span style={{ color: accent, flexShrink: 0, marginTop: 1 }}>▸</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                {/* Stack tech */}
                <div>
                  <div style={{ fontFamily: "'DM Mono'", fontSize: 10, letterSpacing: 3, color: accent, textTransform: "uppercase", marginBottom: 14 }}>{t.modalStack}</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {p.tg.map(tg => (
                      <span key={tg} style={{
                        background: `${accent}15`, border: `1px solid ${accent}33`,
                        color: accent, fontFamily: "'DM Mono'", fontSize: 11,
                        padding: "6px 14px", borderRadius: 6, letterSpacing: 1,
                      }}>{tg}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Colonne droite — métriques + infos */}
              <div>
                {/* Métriques */}
                <div style={{ marginBottom: 24 }}>
                  <div style={{ fontFamily: "'DM Mono'", fontSize: 10, letterSpacing: 3, color: accent, textTransform: "uppercase", marginBottom: 14 }}>{t.modalMetrics}</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    {p.metrics.map(m => (
                      <div key={m.k} className="metric-card">
                        <div style={{ fontFamily: "'Bebas Neue'", fontSize: 28, color: accent, lineHeight: 1 }}>{term(m.v)}</div>
                        <div style={{ fontFamily: "'DM Mono'", fontSize: 9, color: dk ? "rgba(255,255,255,0.4)" : "rgba(13,10,46,0.4)", letterSpacing: 1.5, marginTop: 4, textTransform: "uppercase" }}>{term(m.k)}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Infos projet */}
                <div style={{ background: dk ? "rgba(255,255,255,0.03)" : "rgba(30,58,138,0.04)", border: `1px solid ${dk ? "rgba(255,255,255,0.07)" : "rgba(30,58,138,0.08)"}`, borderRadius: 14, padding: "18px 20px", marginBottom: 20 }}>
                  {[[t.modalYear, p.year], [t.modalRole, term(p.role)], [t.modalStatus, term(p.status)]].map(([k, v]) => (
                    <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: `1px solid ${dk ? "rgba(255,255,255,0.05)" : "rgba(30,58,138,0.07)"}` }}>
                      <span style={{ fontFamily: "'DM Mono'", fontSize: 10, color: dk ? "rgba(255,255,255,0.35)" : "rgba(13,10,46,0.4)", letterSpacing: 1, textTransform: "uppercase" }}>{k}</span>
                      <span style={{ fontFamily: "'DM Mono'", fontSize: 11, color: dk ? "rgba(255,255,255,0.8)" : "rgba(13,10,46,0.8)", fontWeight: 500 }}>{v}</span>
                    </div>
                  ))}
                </div>

                {/* CTA démo */}
                {p.demo && !isVideo && <a className="m-visit" href={p.demo} target="_blank" rel="noreferrer" style={{ background: accent }}>↗ {c.visit}</a>}
                {isVideo && <button onClick={() => setTab("demo")} style={{
                  width: "100%", padding: "14px", borderRadius: 10,
                  background: `linear-gradient(135deg,${accent},${accent}aa)`,
                  border: "none", color: "#fff",
                  fontFamily: "'DM Mono'", fontSize: 11, letterSpacing: 2, textTransform: "uppercase",
                  cursor: "pointer", transition: "opacity .2s,transform .2s",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                }}
                  onMouseOver={e => { e.currentTarget.style.opacity = ".85"; e.currentTarget.style.transform = "translateY(-1px)" }}
                  onMouseOut={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "translateY(0)" }}
                >
                  {t.modalCta}
                </button>}
              </div>
            </div>
          )}

          {tab === "demo" && (
            <div style={{ height: "calc(92vh - 85px)", display: "flex", flexDirection: "column" }}>
              {/* Barre navigateur fictive */}
              <div style={{
                padding: "10px 16px",
                background: dk ? "rgba(255,255,255,0.04)" : "rgba(30,58,138,0.04)",
                borderBottom: `1px solid ${dk ? "rgba(255,255,255,0.07)" : "rgba(30,58,138,0.08)"}`,
                display: "flex", alignItems: "center", gap: 10, flexShrink: 0,
              }}>
                <div style={{ display: "flex", gap: 6 }}>
                  {["#ff5f57", "#febc2e", "#28c840"].map(c => (
                    <div key={c} style={{ width: 11, height: 11, borderRadius: "50%", background: c }} />
                  ))}
                </div>
                <div style={{
                  flex: 1, background: dk ? "rgba(255,255,255,0.06)" : "rgba(30,58,138,0.06)",
                  borderRadius: 6, padding: "5px 12px",
                  fontFamily: "'DM Mono'", fontSize: 10, color: dk ? "rgba(255,255,255,0.4)" : "rgba(13,10,46,0.4)",
                  letterSpacing: .5,
                }}>{p.demo}</div>
                <a href={p.demo} target="_blank" rel="noreferrer" style={{
                  fontFamily: "'DM Mono'", fontSize: 9, letterSpacing: 2,
                  color: accent, textDecoration: "none", textTransform: "uppercase",
                  border: `1px solid ${accent}44`, padding: "4px 10px", borderRadius: 6,
                }}>{t.modalOpen}</a>
              </div>
              {/* iFrame démo */}
              <div style={{ position: "relative", flex: 1 }}>
                {!demoLoaded && (
                  <div style={{
                    position: "absolute", inset: 0, display: "flex", flexDirection: "column",
                    alignItems: "center", justifyContent: "center", gap: 16,
                    background: dk ? "#060d1f" : "#f4f1ff",
                  }}>
                    <div style={{
                      width: 44, height: 44, borderRadius: "50%",
                      border: `3px solid ${accent}`, borderTopColor: "transparent",
                      animation: "spin 0.8s linear infinite",
                    }} />
                    <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
                    <span style={{ fontFamily: "'DM Mono'", fontSize: 11, color: dk ? "rgba(255,255,255,0.4)" : "rgba(13,10,46,0.4)", letterSpacing: 2 }}>{t.modalLoading}</span>
                  </div>
                )}
                <iframe
                  src={getYoutubeEmbedUrl(p.demo)}
                  title={p.nm}
                  onLoad={() => setDemoLoaded(true)}
                  style={{ width: "100%", height: "100%", border: "none", display: "block" }}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Language Selector ── */
function LangSelector({ lang, setLang, ho, hl }) {
  const [open, setOpen] = useState(false);
  const ref = useRef();
  useEffect(() => {
    const fn = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);
  const cur = LANGS.find(l => l.code === lang);
  return (
    <div className="lsel" ref={ref}>
      <button className="lsel-btn" onClick={() => setOpen(o => !o)} onMouseEnter={ho} onMouseLeave={hl}>
        <span>{cur.flag}</span><span>{cur.label}</span><span style={{ opacity: .5, fontSize: 8 }}>▾</span>
      </button>
      {open && (
        <div className="lsel-drop">
          {LANGS.map(l => (
            <div key={l.code} className={`lsel-item${lang === l.code ? " active" : ""}`}
              onClick={() => { setLang(l.code); setOpen(false) }}
              onMouseEnter={ho} onMouseLeave={hl}>
              <span>{l.flag}</span><span>{l.label}</span>
              {lang === l.code && <span style={{ marginLeft: "auto", color: "var(--rs)" }}>✓</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* Last choice, otherwise the browser language, otherwise English */
function initialLang() {
  const saved = localStorage.getItem("lang");
  if (T[saved]) return saved;
  const browser = navigator.language.slice(0, 2);
  return T[browser] ? browser : "en";
}

export default function Portfolio() {
  const [dk, sdk] = useState(true);
  const [lang, setLang] = useState(initialLang);
  const [filter, setFilter] = useState("all");
  const t = T[lang];
  const c = CONTENT[lang];
  const term = x => c.terms[x] || x;
  const shown = PRJ.filter(p => filter === "all" || CATEGORIES[p.id].includes(filter));
  const [selProj, setSelProj] = useState(null);
  const cc = useRef(), cr = useRef();

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("lang", lang);
  }, [lang]);

  useEffect(() => {
    const els = document.querySelectorAll(".rv");
    const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add("in") }), { threshold: .1 });
    els.forEach(el => o.observe(el));
    setTimeout(() => document.querySelectorAll(".hero .rv").forEach(el => el.classList.add("in")), 80);
    return () => o.disconnect();
  }, []);

  useEffect(() => {
    let mx = -100, my = -100, rx = -100, ry = -100, af;
    const mv = e => { mx = e.clientX; my = e.clientY };
    document.addEventListener("mousemove", mv);
    const lp = () => {
      if (cc.current) { cc.current.style.left = mx + "px"; cc.current.style.top = my + "px" }
      if (cr.current) { rx += (mx - rx) * .12; ry += (my - ry) * .12; cr.current.style.left = rx + "px"; cr.current.style.top = ry + "px" }
      af = requestAnimationFrame(lp)
    }; lp();
    return () => { document.removeEventListener("mousemove", mv); cancelAnimationFrame(af) };
  }, []);

  const cv = useRef();
  useEffect(() => {
    const c = cv.current; if (!c) return;
    const ctx = c.getContext("2d"); c.width = c.offsetWidth; c.height = c.offsetHeight;
    const st = Array.from({ length: 70 }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, r: Math.random() * 1.4 + .3, a: Math.random(), sp: Math.random() * .005 + .002 }));
    let af;
    const dr = () => { ctx.clearRect(0, 0, c.width, c.height); st.forEach(s => { s.a += s.sp; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fillStyle = `rgba(200,210,255,${Math.abs(Math.sin(s.a)) * .65})`; ctx.fill() }); af = requestAnimationFrame(dr) }; dr();
    return () => cancelAnimationFrame(af);
  }, []);

  const ho = () => { if (cr.current) cr.current.classList.add("rx") };
  const hl = () => { if (cr.current) cr.current.classList.remove("rx") };

  return (
    <div className={`${dk ? "dark" : "light"}${t.dir === "rtl" ? " rtl" : ""}`} dir={t.dir} style={{ minHeight: "100vh" }}>
      <div className="cc" ref={cc} />
      <div className="cr" ref={cr} />

      <nav className="nav">
        <a className="lc" href="#about" aria-label="Gniné Diarra">GD</a>
        <ul className="nl">
          {[["#about", 0], ["#projects", 2], ["#skills", 1], ["#contact", 3]].map(([href, i]) => (
            <li key={href}><a href={href} onMouseEnter={ho} onMouseLeave={hl}>{t.nav[i]}</a></li>
          ))}
        </ul>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginLeft: "auto" }}>
          <LangSelector lang={lang} setLang={setLang} ho={ho} hl={hl} />
          <button className="tb" aria-label={c.theme} title={c.theme} onClick={() => sdk(!dk)} onMouseEnter={ho} onMouseLeave={hl}>{dk ? "☀️" : "🌙"}</button>
        </div>
      </nav>

      <section className="hero" id="about">
        <canvas ref={cv} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: .4 }} />
        <div className="orb o1" /><div className="orb o2" />
        <div className="hg">
          <div>
            <div className="hbdg rv"><span className="pd" />{c.available}</div>
            <h1 className="ht rv" style={{ transitionDelay: ".1s" }}>{t.heroTitle("Gniné Diarra ")}</h1>
            <p className="hs rv" style={{ transitionDelay: ".2s" }}>{t.heroSub}</p>
            <div className="ctas rv" style={{ transitionDelay: ".3s" }}>
              <a href="#projects" className="bp" onMouseEnter={ho} onMouseLeave={hl}>{t.cta1}</a>
              <a href="#contact" className="bg2" onMouseEnter={ho} onMouseLeave={hl}>{t.cta2}</a>
              <a href={c.cvFile} download className="bg2" onMouseEnter={ho} onMouseLeave={hl}>↓ CV</a>
            </div>
            <div className="hst rv" style={{ transitionDelay: ".4s" }}>
              {[PRJ.length, 4, 3].map((n, i) => (
                <div key={i}><div className="sn"><AN to={n} /></div><div className="sl">{c.stats[i]}</div></div>
              ))}
            </div>
          </div>
          <div className="rv" style={{ transitionDelay: ".15s" }}>
            <div style={{ position: "relative" }}>
              <div className="pf">
                <div
                  className="pp"
                  style={{
                    width: "120px",
                    height: "120px",
                    borderRadius: "50%",
                    overflow: "hidden"
                  }}
                >
                  <img
                    src="/pp_linkedin.jpg"
                    alt="Gniné Diarra"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover"
                    }}
                  />
                </div>
              </div>
              <div className="pb">✨ {c.openBadge}</div>
            </div>
          </div>
        </div>
      </section>

      <div className="mq">
        <div className="mqt">
          {["MACHINE LEARNING", "DEEP LEARNING", "NLP", "COMPUTER VISION", "DATA ENGINEERING", "MLOps", "PYTORCH", "TRANSFORMERS", "MACHINE LEARNING", "DEEP LEARNING", "NLP", "COMPUTER VISION", "DATA ENGINEERING", "MLOps", "PYTORCH", "TRANSFORMERS"].map((t, i) => (
            <span key={i}><span className="mi">{t}</span><span className="ms">✦</span></span>
          ))}
        </div>
      </div>

      <section className="abs">
        <div className="si">
          <div className="slbl rv">
            {t.aboutLabel}
          </div>
          <h2 className="sh rv" style={{ transitionDelay: ".1s" }}>{t.aboutTitle}</h2>
          <div className="cr3">
            {t.cards.map((c, i) => (
              <div key={i} className="ac rv" style={{ transitionDelay: `${.1 + i * .12}s` }} onMouseEnter={ho} onMouseLeave={hl}>
                <div className={`acbg ${i === 0 ? "g1" : "g2"}`} />
                <div className="acb">
                  <span className="acp">+</span>
                  <div className={`aci ${i === 0 ? "i1" : "i2"}`}>{i === 0 ? "🔬" : "⚡"}</div>
                  <div className="act">{c.t}</div>
                  <div className="acd">{c.d}</div>
                  <div className="acft">{["Deep Learning", "NLP", "Research", "MLOps", "Scalability", "Production"].slice(i * 3, i * 3 + 3).map(p => <span key={p} className="apl">{p}</span>)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selProj && <ProjectModal p={selProj} onClose={() => setSelProj(null)} dk={dk} t={t} lang={lang} />}

      <section className="ps" id="projects">
        <div className="ph rv">
          <div>
            <div className="slbl">{t.projLabel}</div>
            <h2 style={{ fontFamily: "'Bebas Neue'", fontSize: "clamp(36px,5vw,70px)", lineHeight: ".92", color: "var(--tx)" }}>{t.projTitle}</h2>
          </div>
          <div className="flt" role="group" aria-label={t.projLabel}>
            {Object.entries(c.filters).map(([k, label]) => (
              <button key={k} className={filter === k ? "on" : ""} aria-pressed={filter === k} onClick={() => setFilter(k)}>{label}</button>
            ))}
          </div>
        </div>
        <div className="pg2">
          {shown.map((p, i) => {
            // Récupérer les traductions du projet
            const projTrans = getProjectTranslation(p.id, lang);
            const displayProject = {
              ...p,
              nm: projTrans.nm || p.nm,
              dc: projTrans.dc || p.dc,
            };
            return (
            <div key={p.id} className={`pc${filter === "all" && i === 0 ? " feat" : ""}`} style={{ animationDelay: `${Math.min(i, 8) * .05}s` }}
              onMouseEnter={ho} onMouseLeave={hl}
              role="button" tabIndex={0} aria-label={displayProject.nm}
              onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSelProj(p); } }}
              onClick={() => setSelProj(p)}>
              <span className={`pt ${p.tp}`}>{filter === "all" && i === 0 ? `★ ${c.featured}` : p.lb}</span>
              <div className="pdt" style={{ fontFamily: "'DM Mono'", fontSize: 9, letterSpacing: 1.5, color: p.color, textTransform: "uppercase", opacity: .7, display: "flex", alignItems: "center", gap: 4 }}>
                <span>↗</span> {t.projDetail}
              </div>
              <div className="pn">{displayProject.nm}</div>
              <div className="pd2">{displayProject.dc}</div>
              <div className="pft">{p.tg.map(tag => <span key={tag} className="ptc">{tag}</span>)}</div>
              <div style={{ marginTop: 16, paddingTop: 14, borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", gap: 16 }}>
                {p.metrics.slice(0, 2).map(m => (
                  <div key={m.k}>
                    <div style={{ fontFamily: "'Bebas Neue'", fontSize: 20, color: p.color, lineHeight: 1 }}>{term(m.v)}</div>
                    <div style={{ fontFamily: "'DM Mono'", fontSize: 8, letterSpacing: 1, color: "var(--tm)", textTransform: "uppercase", marginTop: 2 }}>{term(m.k)}</div>
                  </div>
                ))}
              </div>
            </div>
            );
          })}
        </div>
      </section>

      <Experience c={c} />

      <DotMatrix dk={dk} />

      <section className="ts" id="skills">
        <div className="tbg" />
        <h2 className="tt rv">{t.toolsTitle}</h2>
        <OrbitalTools ho={ho} hl={hl} />
        <ToolList />
      </section>

      <section className="cs" id="contact">
        {/* Animated rings */}
        {[320, 480, 640].map((r, i) => (
          <div key={i} className="cring" style={{
            width: r, height: r,
            left: "75%", top: "50%",
            borderColor: i === 0 ? "rgba(236,72,153,0.2)" : i === 1 ? "rgba(99,179,237,0.12)" : "rgba(236,72,153,0.07)",
            animationDelay: `${i * 1.3}s`, animationDuration: `${4 + i * 1.5}s`,
          }} />
        ))}
        {/* Floating tech icons */}
        {["🧠", "⚡", "🔬", "🤖", "📊", "🚀"].map((ic, i) => (
          <div key={i} className="cfloat" style={{
            left: `${[3, 4, 93, 95, 2, 90][i]}%`,
            top: `${[20, 70, 15, 65, 45, 40][i]}%`,
            animationDelay: `${i * 0.9}s`,
            animationDuration: `${5 + i * 0.7}s`,
            fontSize: 22,
          }}>{ic}</div>
        ))}
        {/* Radial glow */}
        <div style={{ position: "absolute", top: -180, left: "50%", transform: "translateX(-50%)", width: 650, height: 650, background: "radial-gradient(circle,rgba(236,72,153,.07),transparent 70%)", pointerEvents: "none" }} />

        <div className="cg" style={{ position: "relative", zIndex: 1 }}>
          <div className="rv">
            <div className="slbl">{t.contactLabel}</div>
            <h2 className="ctit" style={{ animation: "ctitleIn .8s ease both" }}>{t.contactTitle}</h2>
            <style>{`@keyframes ctitleIn{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}`}</style>
            <p className="csu">{t.contactSub}</p>
            <a href="mailto:manediarra100@gmail.com" className="cem" onMouseEnter={ho} onMouseLeave={hl}>manediarra100@gmail.com</a>
            <div className="sr">
              <a
                href="https://www.linkedin.com/in/gnine-diarra/"
                target="_blank"
                rel="noreferrer"
                className="sa"
                onMouseEnter={ho}
                onMouseLeave={hl}
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/gninediarra"
                target="_blank"
                rel="noreferrer"
                className="sa"
                onMouseEnter={ho}
                onMouseLeave={hl}
              >
                GitHub
              </a>
              <a href={c.cvFile} download className="sa" onMouseEnter={ho} onMouseLeave={hl}>↓ {c.cv}</a>
            </div>
            {/* Availability badge animée */}
            <div style={{
              marginTop: 28, display: "inline-flex", alignItems: "center", gap: 8,
              background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.25)",
              borderRadius: 30, padding: "8px 16px",
            }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", animation: "plsd 2s ease-in-out infinite", display: "block" }} />
              <span style={{ fontFamily: "'DM Mono'", fontSize: 10, letterSpacing: 2, color: "#22c55e", textTransform: "uppercase" }}>{c.available}</span>
            </div>
          </div>
          <div
            className="cpw"
            style={{
              width: "min(260px,100%)",
              height: "300px",
              borderRadius: "12px", // carré arrondi
              overflow: "hidden",
              position: "relative"
            }}
          >
            <img
              src="/pp_linkedin.jpg"
              alt="Gniné Diarra"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover"
              }}
            />
            <div className="cpov" />

            {/* Overlay info card */}
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 2,
              padding: "18px 20px",
              background: "linear-gradient(to top,rgba(6,13,31,.95) 0%,transparent 100%)",
              display: "flex", alignItems: "flex-end", justifyContent: "space-between",
            }}>
              <div>
                <div style={{ fontFamily: "'Syne'", fontSize: 15, fontWeight: 800, color: "#fff", marginBottom: 2 }}>
                  Gniné Diarra
                </div>
                <div style={{ fontFamily: "'DM Mono'", fontSize: 9, letterSpacing: 2, color: "rgba(255,255,255,0.5)", textTransform: "uppercase" }}>
                  AI Engineer
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <span>{t.footerLeft}</span>
        <span>{t.footerMid}</span>
        <span>{t.footerRight}</span>
      </footer>

      <ChatBot lang={lang} isDark={dk} />
    </div>
  );
}