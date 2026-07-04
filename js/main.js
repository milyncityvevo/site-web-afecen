/* AFECEN Core Main Entrypoint JS */

window.addEventListener('load', () => {
  initPreloader();
  initLanguageSwitcher();
});

function initPreloader() {
  const preloader = document.querySelector('.preloader');
  if (!preloader) return;

  // Add fade-out transition
  preloader.classList.add('fade-out');

  // Completely remove or hide preloader after the transition finishes
  preloader.addEventListener('transitionend', () => {
    preloader.style.display = 'none';
    
    // Trigger entrance animation for hero subtitles/titles on the home page
    triggerHeroEntrance();
  });
}

function triggerHeroEntrance() {
  const heroSubtitle = document.querySelector('.hero-subtitle');
  const heroTitle = document.querySelector('.hero-title');
  const heroText = document.querySelector('.hero-text');
  const heroActions = document.querySelector('.hero-actions');

  // Trigger animations if elements exist
  if (heroSubtitle) heroSubtitle.style.animationPlayState = 'running';
  if (heroTitle) heroTitle.style.animationPlayState = 'running';
  if (heroText) heroText.style.animationPlayState = 'running';
  if (heroActions) heroActions.style.animationPlayState = 'running';
}

/* ==========================================================================
   BILINGUAL LANGUAGE TRANSLATION SYSTEM (FR & EN)
   ========================================================================== */

// Rich English Translation Dictionary mapping French terms/phrases to English
const TRANSLATION_DICT = {
  // Navigation & General UI
  "Accueil": "Home",
  "À propos": "About",
  "À propos de nous": "About Us",
  "Services": "Services",
  "Expertises & Services": "Expertise & Services",
  "Projets": "Projects",
  "Projets d'Excellence": "Projects of Excellence",
  "Publications": "Publications",
  "Publications & Rapports": "Publications & Reports",
  "Actualités": "News",
  "Communiqués & Actualités": "News & Press",
  "Formations": "Training",
  "Formations Certifiantes": "Certificate Programs",
  "Contact": "Contact",
  "Demande de Séance": "Request a Session",
  "Prendre RDV": "Book Appointment",
  "Nous contacter": "Contact Us",
  "Prendre Rendez-vous": "Book an Appointment",
  "Découvrir nos services": "Discover Our Services",
  "Consulter notre calendrier": "Consult Our Calendar",
  "Solliciter un conseiller": "Request an Advisor",
  "Découvrir nos études de cas": "Discover Our Case Studies",
  "Télécharger le PDF": "Download PDF",
  "En savoir plus": "Learn More",
  "Retour": "Back",
  "Voir tous": "See All",
  "Go": "Go",

  // Header Search Input
  "Recherche...": "Search...",

  // Footer & Newsletter
  "Bulletin Mensuel": "Monthly Newsletter",
  "Inscrivez-vous à notre revue d'actualités et d'analyses stratégiques.": "Subscribe to our news and strategic analysis journal.",
  "S'abonner": "Subscribe",
  "Ressources": "Resources",
  "Liens Rapides": "Quick Links",
  "Mentions Légales": "Legal Notice",
  "Politique de Confidentialité": "Privacy Policy",
  "Montréal - Zurich - Dubaï - Singapour": "Montreal - Zurich - Dubai - Singapore",
  "Tous droits réservés.": "All rights reserved.",
  "Cabinet premium d'ingénierie éducative, d'expertise globale et de conseils en stratégie organisationnelle. Présent sur 4 places financières et industrielles mondiales.": "Premium educational engineering, global expertise, and organizational strategy consulting firm. Present in 4 global financial and industrial hubs.",

  // Contact Form & Side Columns
  "Nom complet": "Full Name",
  "Adresse e-mail professionnelle": "Professional Email Address",
  "Entreprise / Organisation": "Company / Organization",
  "Secteur d'activité": "Industry Sector",
  "Sélectionner...": "Select...",
  "Ingénierie de Formation": "Training Engineering",
  "Conseils en Stratégie d'Affaires": "Business Strategy Consulting",
  "Efficacité Opérationnelle": "Operational Efficiency",
  "Autre besoin stratégique": "Other Strategic Need",
  "Message / Précisez votre besoin": "Message / Specify your needs",
  "Planifier la séance": "Schedule Session",
  "En soumettant ce formulaire, vous acceptez qu'AFECEN vous recontacte pour convenir d'une séance d'évaluation stratégique sans frais.": "By submitting this form, you agree that AFECEN may contact you to arrange a free strategic evaluation session.",
  "Formulaire soumis avec succès ! Notre secrétariat de direction vous recontactera sous 24 heures pour planifier votre audit gratuit.": "Form submitted successfully! Our executive office will contact you within 24 hours to schedule your free audit.",

  // Headings & Subtitles (All Pages)
  "Formation • Expertise • Conseils": "Training • Expertise • Consulting",
  "L'excellence stratégique pour propulser votre croissance globale": "Strategic excellence to propel your global growth",
  "Depuis 2020, AFECEN accompagne les dirigeants et les organisations à travers l'Europe et l'Amérique du Nord dans la transformation de leurs compétences, de leur stratégie d'affaires et de leur efficacité opérationnelle.": "Since 2020, AFECEN has been supporting leaders and organizations across Europe and North America in transforming their skills, business strategy, and operational efficiency.",
  "Qui Sommes-nous": "Who We Are",
  "Une agence d'élite tournée vers l'avenir": "An elite agency focused on the future",
  "Gouvernance": "Governance",
  "Notre Conseil d'Administration": "Our Board of Directors",
  "Des leaders visionnaires pour piloter notre nouvelle ère d'expansion internationale.": "Visionary leaders to steer our new era of international expansion.",
  "Expertises": "Expertise",
  "Des solutions de conseil sur mesure": "Customized consulting solutions",
  "Nous vous offrons un accompagnement de classe mondiale, fondé sur trois piliers d'excellence.": "We offer you world-class support, based on three pillars of excellence.",
  "Données clés": "Key Figures",
  "Entreprises Accompagnées": "Companies Supported",
  "Taux de Satisfaction": "Satisfaction Rate",
  "Bureaux Internationaux": "International Offices",
  "Professionnels Formés": "Professionals Trained",
  "Études de Cas": "Case Studies",
  "Nos interventions marquantes": "Our Key Interventions",
  "Découvrez des exemples concrets de transformations organisationnelles menées par nos équipes.": "Discover concrete examples of organizational transformations led by our teams.",
  "Ce que disent nos partenaires": "What our partners say",
  "Questions fréquentes": "Frequently Asked Questions",
  "Planifions votre prochaine étape": "Let's plan your next step",
  "Prêt à transformer vos compétences et vos opérations ? Contactez notre bureau le plus proche pour une première consultation stratégique sans engagement.": "Ready to transform your skills and operations? Contact our nearest office for a first, no-obligation strategic consultation.",
  "Entrer en contact": "Get in touch",

  // About Page (about/index.html)
  "Notre ADN & Notre Vision": "Our DNA & Our Vision",
  "Notre Histoire": "Our History",
  "Depuis 2020 : Rigueur, Adaptation et Impact": "Since 2020: Rigor, Adaptation, and Impact",
  "Nos Piliers": "Our Pillars",
  "Nos valeurs fondamentales": "Our core values",
  "Ce qui guide chacune de nos interventions et inspire notre équipe au quotidien.": "What guides each of our interventions and inspires our team daily.",
  "Gouvernance d'Élite": "Elite Governance",
  "Le Conseil d'Administration d'AFECEN": "The Board of Directors of AFECEN",
  "Un leadership global, alliant dynamisme, recherche et expertise corporative.": "A global leadership combining dynamism, research, and corporate expertise.",
  "Nos bureaux mondiaux": "Our global offices",
  "Une présence continue sur les carrefours financiers mondiaux.": "A continuous presence at the world's financial crossroads.",

  // Services Page (services/index.html)
  "Nos Domaines d'Expertise": "Our Fields of Expertise",
  "Détail des expertises": "Expertise Details",
  "Ingénierie de Formation Professionnelle": "Professional Training Engineering",
  "Conseils en Stratégie d'Affaires": "Business Strategy Consulting",
  "Expertise Opérationnelle & Digitale": "Operational & Digital Expertise",
  "Méthode": "Methodology",
  "Une méthode rigoureuse en 4 étapes": "A rigorous 4-step methodology",
  "Chaque projet d'accompagnement suit une feuille de route structurée pour garantir l'impact maximal.": "Each support project follows a structured roadmap to ensure maximum impact.",

  // Projects Page (projects/index.html)
  "Portfolio": "Portfolio",
  "Filtrez nos cas pratiques par domaine d'expertise pour mesurer la portée de notre rigueur méthodologique.": "Filter our practical cases by field of expertise to measure the scope of our methodological rigor.",
  "Tout afficher": "Show All",
  "Conseil en Stratégie": "Strategy Consulting",
  "Efficacité Opérationnelle": "Operational Efficiency",

  // Publications Page (publications/index.html)
  "Notre Centre de Recherche": "Our Research Center",
  "Livres Blancs & Rapports Stratégiques": "White Papers & Strategic Reports",
  "Découvrez les dernières analyses prospectives et méthodologies de pointe de nos directeurs de recherche.": "Discover the latest prospective analyses and state-of-the-art methodologies from our research directors.",

  // Insights Page (insights/index.html)
  "Décryptages Stratégiques": "Strategic Insights",
  "Éclairer la prise de décision": "Informing decision-making",
  "Retrouvez les notes d'analyse, tribunes libres et publications de nos associés sur l'économie globale et la formation.": "Find analysis notes, opinion columns, and publications from our partners on the global economy and education.",

  // Actualites Page (actualites/index.html)
  "Actualités & Presse": "News & Press",
  "Les actualités de l'agence": "The agency's latest news",
  "Restez informé des temps forts de notre développement international, de nos nominations et de nos nouveaux partenariats académiques.": "Stay informed about the highlights of our international development, our appointments, and our new academic partnerships.",

  // Formations Page (formations/index.html)
  "Executive Education": "Executive Education",
  "Programmes Certifiants ExecEd": "ExecEd Certificate Programs",
  "Accélérez votre trajectoire de leader avec nos formations intensives pour cadres et dirigeants d'entreprises.": "Accelerate your leadership trajectory with our intensive training courses for executives and business leaders.",

  // Contact Page (contact/index.html)
  "Entrons en Contact": "Let's Get in Touch",
  "Planifier une séance d'audit": "Schedule an audit session",
  "Nos directeurs associés sont à votre entière disposition pour analyser vos besoins d'ingénierie éducative, de conseils stratégiques et d'audit opérationnel.": "Our partner directors are at your entire disposal to analyze your educational engineering, strategic advice, and operational audit needs.",

  // Bento cards & boxes
  "Notre Mission": "Our Mission",
  "Accélérer la performance et l'innovation des leaders d'affaires grâce à des solutions d'ingénierie éducative et de conseil d'élite.": "To accelerate the performance and innovation of business leaders through educational engineering and elite consulting solutions.",
  "Notre Vision": "Our Vision",
  "Devenir la passerelle de référence transatlantique et internationale pour l'adaptation professionnelle et la haute expertise.": "To become the benchmark transatlantic and international gateway for professional adaptation and high expertise.",
  "Ancrage Occidental <br>& Expansion Globale": "Western Roots &<br>Global Expansion",
  "Ancrage Occidental & Expansion Globale": "Western Roots & Global Expansion",

  // Leadership bios
  "Président du Conseil d'Administration": "Chairman of the Board",
  "Jeune ingénieur, chercheur et entrepreneur chevronné. Après s'être forgé une solide expérience dans l'écosystème entrepreneurial européen, il s'est établi sur le continent américain pour propulser l'expansion d'AFECEN entre les deux continents.": "A young engineer, researcher, and seasoned entrepreneur. After building a strong experience in the European entrepreneurial ecosystem, he moved to the American continent to propel AFECEN's expansion between both continents.",
  "Directeur Général": "Managing Director",
  "Spécialiste renommé de la restructuration d'entreprises et de la stratégie de croissance internationale. Marc pilote la direction stratégique d'AFECEN avec une rigueur acquise au sein de cabinets de conseil d'élite mondiaux.": "A renowned specialist in corporate restructuring and international growth strategy. Marc steers AFECEN's strategic direction with rigor acquired within elite global consulting firms.",
  "Directrice des Opérations (COO)": "Chief Operating Officer (COO)",
  "Experte chevronnée en ingénierie pédagogique et en déploiement de programmes de formation professionnelle complexes. Elle assure la coordination opérationnelle de nos différentes antennes mondiales.": "A seasoned expert in educational engineering and the deployment of complex professional training programs. She ensures operational coordination across our various global branches.",

  // Values Page Details
  "Intégrité & Rigueur": "Integrity & Rigor",
  "Nous suivons des protocoles d'audit stricts et fournissons des analyses d'une précision absolue pour mériter la confiance de nos partenaires.": "We follow strict audit protocols and provide analyses of absolute precision to earn the trust of our partners.",
  "Innovation Continue": "Continuous Innovation",
  "Nous réinventons constamment nos méthodologies stratégiques et pédagogiques pour devancer l'évolution des compétences.": "We constantly reinvent our strategic and pedagogical methodologies to stay ahead of skills evolution.",
  "Impact Pragmatique": "Pragmatic Impact",
  "Le succès de nos interventions s'évalue uniquement par les indicateurs opérationnels réels de croissance chez nos clients.": "The success of our interventions is evaluated solely by the actual operational growth indicators of our clients.",

  // Service Pills / Pillars
  "Pilier 01": "Pillar 01",
  "Pilier 02": "Pillar 02",
  "Pilier 03": "Pillar 03",
  "Nous créons des dispositifs éducatifs complets et sur mesure pour le perfectionnement de vos collaborateurs. Notre approche se fonde sur l'analyse des lacunes de compétences et l'alignement sur vos enjeux de transition (numérique, écologique, managériale).": "We create comprehensive, tailored educational programs for upskilling your employees. Our approach is based on analyzing skills gaps and aligning with your transition challenges (digital, ecological, managerial).",
  "• Audit des compétences internes et conception de référentiels d'apprentissage.": "• Internal skills audit and curriculum framework design.",
  "• Élaboration de cursus de haut niveau en présentiel, distanciel ou hybride.": "• Development of high-level in-person, online, or hybrid courses.",
  "• Partenariats universitaires internationaux pour la co-validation de crédits certifiants.": "• International university partnerships for the co-validation of professional credits.",
  "• Accompagnement dans l'évaluation d'impact des plans de formation d'entreprise.": "• Support in evaluating the impact of corporate training plans.",
  "Nous épaulons les conseils d'administration et les directions générales dans la prise de décisions cruciales de restructuration ou de croissance. Notre regard analytique combine rigueur financière et agilité entrepreneuriale transatlantique.": "We support boards of directors and general managements in making crucial restructuring or growth decisions. Our analytical perspective combines financial rigor and transatlantic entrepreneurial agility.",
  "• Diagnostics de positionnement concurrentiel et d'opportunités de marchés.": "• Diagnostics of competitive positioning and market opportunities.",
  "• Accompagnement à l'internationalisation et à l'implantation en Amérique du Nord (Montréal) et Europe (Zurich).": "• Support for internationalization and establishment in North America (Montreal) and Europe (Zurich).",
  "• Modélisation de plans d'affaires et cadrage stratégique lors de fusions-acquisitions.": "• Business plan modeling and strategic scoping during mergers and acquisitions.",
  "• Formulation de stratégies d'ancrage territorial et de conquête de nouveaux segments de clientèle.": "• Formulation of territorial anchoring and new customer segment conquest strategies.",
  "Nous intervenons sur le terrain pour rationaliser vos processus et accélérer la mise en œuvre de votre transformation numérique. L'excellence opérationnelle n'est pas un idéal théorique, mais une série de réformes incrémentales ciblées.": "We intervene on-site to streamline your processes and accelerate the implementation of your digital transformation. Operational excellence is not a theoretical ideal, but a series of targeted incremental reforms.",
  "• Audits complets de processus industriels et administratifs (Lean Six Sigma).": "• In-depth audits of industrial and administrative processes (Lean Six Sigma).",
  "• Conduite du changement et gouvernance de projets technologiques d'envergure.": "• Change management and governance of large-scale technological projects.",
  "• Alignement des systèmes d'information aux impératifs d'efficacité inter-bureaux.": "• Information systems alignment with inter-office efficiency imperatives.",
  "• Optimisation de la supply chain et intégration de boucles logistiques éco-responsables.": "• Supply chain optimization and integration of eco-friendly logistical loops.",

  // Methodology Steps
  "01 / Diagnostic & Cadrage": "01 / Diagnosis & Scoping",
  "02 / Conception & Modélisation": "02 / Design & Modeling",
  "03 / Déploiement & Transfert": "03 / Deployment & Transfer",
  "04 / Évaluation d'Impact": "04 / Impact Evaluation",
  "Audit initial, entretiens, identification des goulots d'étranglement et définition d'indicateurs de succès clairs.": "Initial audit, interviews, identification of bottlenecks, and definition of clear success indicators.",
  "Élaboration de solutions sur mesure, conception pédagogique et modélisation de processus optimisés.": "Development of tailored solutions, instructional design, and optimized process modeling.",
  "Mise en œuvre sur le terrain, animation de formations et accompagnement au changement technologique.": "On-site implementation, training delivery, and support for technological change.",
  "Mesure finale des indicateurs opérationnels, ajustements et remise du rapport d'impact final.": "Final measurement of operational indicators, adjustments, and delivery of the final impact report.",

  // Project cards
  "Stratégie": "Strategy",
  "Expansion Transatlantique": "Transatlantic Expansion",
  "Déploiement stratégique d'un acteur SaaS de l'écosystème européen vers le marché canadien à Montréal.": "Strategic deployment of a SaaS player from the European ecosystem to the Canadian market in Montreal.",
  "Fret-Tech Corporation, 2025": "Fret-Tech Corporation, 2025",
  "Client : Fret-Tech Corporation, 2025": "Client: Fret-Tech Corporation, 2025",
  "Audit Opérationnel": "Operational Audit",
  "Optimisation des processus de production d'un leader industriel européen basé à Zurich.": "Process optimization of a European industrial leader based in Zurich.",
  "Swiss-Industries, 2026": "Swiss-Industries, 2026",
  "Conseil": "Consulting",
  "Gouvernance & Stratégie": "Governance & Strategy",
  "Restructuration organisationnelle et alignement des compétences pour un fonds d'investissement à Singapour.": "Organizational restructuring and skills alignment for an investment fund in Singapore.",
  "Apex Capital, 2024": "Apex Capital, 2024",
  "Expertise": "Expertise",
  "Refonte de Supply Chain": "Refonte de Supply Chain",
  "Audit des goulots d'étranglement et restructuration des flux de stockage pour un distributeur majeur européen.": "Audit of bottlenecks and restructuring of storage flows for a major European distributor.",
  "Client : Euro-Logistics Group, 2026": "Client: Euro-Logistics Group, 2026",
  "Formation": "Training",
  "Académie du Leadership": "Leadership Academy",
  "Conception de modules de formation certifiants et co-validés pour dynamiser l'agilité décisionnelle des directeurs d'agence.": "Design of certifying and co-validated training modules to boost the decision-making agility of branch managers.",
  "Client : Bank of Emirates, Dubaï": "Client: Bank of Emirates, Dubai",
  "Digitalisation Industrielle": "Industrial Digitization",
  "Accompagnement technologique pour l'intégration de jumeaux numériques et de flux automatisés au sein d'une usine mécanique.": "Technological support for the integration of digital twins and automated flows within a mechanical plant.",
  "Client : Méca-West Québec, 2025": "Client: Meca-West Quebec, 2025",
  "Restructuration Financière": "Financial Restructuring",
  "Diagnostic de rentabilité et redéfinition des priorités d'investissement d'un groupe pharmaceutique en crise de croissance.": "Profitability diagnosis and redefinition of investment priorities of a pharmaceutical group in growth crisis.",
  "Client : SwissPharma Partners, Zurich": "Client: SwissPharma Partners, Zurich",
  "Requalification Tech": "Tech Upskilling",
  "Parcours d'acculturation et de perfectionnement intensif sur l'intelligence artificielle pour 80 ingénieurs réseaux.": "Intensive acculturation and development course on artificial intelligence for 80 network engineers.",
  "Client : Singapour Networks Ltd": "Client: Singapore Networks Ltd",

  // Testimonials
  "L'accompagnement de l'AFECEN a été le catalyseur de notre implantation nord-américaine. Leur rigueur académique mêlée à un pragmatisme d'affaires hors pair fait d'eux un partenaire d'exception.": "AFECEN's support was the catalyst for our North American establishment. Their academic rigor combined with outstanding business pragmatism makes them an exceptional partner.",
  "Une équipe de haut niveau, réactive et d'une rigueur exemplaire. Grâce à leurs programmes de formation sur mesure, nos équipes ont opéré une transition numérique sans friction.": "A top-tier, responsive team with exemplary rigor. Thanks to their tailored training programs, our teams made a friction-free digital transition.",
  "Vice-Présidente, Fret-Tech Canada": "Vice-President, Fret-Tech Canada",
  "Directeur Général, Swiss-Industries": "General Manager, Swiss-Industries",

  // FAQ
  "Quels sont les principaux domaines d'intervention d'AFECEN ?": "What are the main areas of intervention for AFECEN?",
  "Nous intervenons principalement dans trois grands secteurs : l'ingénierie de formation professionnelle (programmes sur mesure), le conseil en stratégie d'affaires (croissance, fusions, restructuration) et l'expertise opérationnelle et digitale (Lean Six Sigma, numérisation, supply chain).": "We mainly operate in three major sectors: professional training engineering (custom programs), business strategy consulting (growth, mergers, restructuring), and operational and digital expertise (Lean Six Sigma, digitization, supply chain).",
  "Où sont situés vos bureaux ?": "Where are your offices located?",
  "Nos bureaux physiques sont établis à Montréal (Canada), Zurich (Suisse), Dubaï (Émirats Arabes Unis) et Singapour. Cette présence nous permet de couvrir l'ensemble des fuseaux horaires majeurs et de conseiller nos clients dans leurs projets d'internationalisation.": "Our physical offices are established in Montreal (Canada), Zurich (Switzerland), Dubai (UAE), and Singapore. This presence allows us to cover all major time zones and advise our clients on their internationalization projects.",
  "Comment s'effectue la personnalisation d'un programme de formation ?": "How is a training program customized?",
  "Chaque programme commence par un audit approfondi des compétences actuelles et des objectifs stratégiques de votre organisation. Nous concevons ensuite un parcours pédagogique sur mesure, validé par nos experts et partenaires académiques, disponible en présentiel ou hybride.": "Each program starts with an in-depth audit of your organization's current skills and strategic objectives. We then design a customized learning path, validated by our experts and academic partners, available in person or in hybrid format.",

  // Offices Detail
  "Bureau Montréal (Siège Amériques)": "Montreal Office (Americas HQ)",
  "Bureau Zurich (Siège Europe)": "Zurich Office (Europe HQ)",
  "Bureau Dubaï (Siège Moyen-Orient)": "Dubai Office (Middle East HQ)",
  "Bureau Singapour (Siège Asie-Pacifique)": "Singapore Office (Asia-Pacific HQ)",
  "Adresse :": "Address:",

  // Additional elements
  "À propos de l'AFECEN": "About AFECEN",
  "Nos implantations": "Our Offices"
};

// Main Initialization of Language Switcher
function initLanguageSwitcher() {
  const currentLang = localStorage.getItem('afecen-lang') || 'fr';

  // 1. Inject the floating capsule switcher dynamically
  injectFloatingSwitcher();

  // 2. Inject the switcher into the navigation list (mobile and desktop)
  injectHeaderSwitcher();

  // 3. Set initial active state in UI
  updateSwitcherUI(currentLang);

  // 4. Run initial translation pass
  if (currentLang === 'en') {
    translatePage('en');
  }

  // 5. Setup event listeners
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-lang]');
    if (btn) {
      e.preventDefault();
      const lang = btn.getAttribute('data-lang');
      switchLanguage(lang);
    }
  });
}

function injectFloatingSwitcher() {
  if (document.querySelector('.lang-switcher-floating')) return;

  const div = document.createElement('div');
  div.className = 'lang-switcher-floating';
  div.setAttribute('aria-label', 'Changer la langue / Change language');
  div.innerHTML = `
    <button class="lang-btn" data-lang="fr" title="Français">FR</button>
    <button class="lang-btn" data-lang="en" title="English">EN</button>
  `;
  document.body.appendChild(div);
}

function injectHeaderSwitcher() {
  const navList = document.querySelector('.nav-list');
  if (!navList || document.querySelector('.nav-item-lang')) return;

  const li = document.createElement('li');
  li.className = 'nav-item-lang';
  li.innerHTML = `
    <div class="lang-switcher-header">
      <button class="lang-link" data-lang="fr">FR</button>
      <span class="lang-divider">/</span>
      <button class="lang-link" data-lang="en">EN</button>
    </div>
  `;
  navList.appendChild(li);
}

function updateSwitcherUI(lang) {
  document.querySelectorAll('[data-lang]').forEach(btn => {
    if (btn.getAttribute('data-lang') === lang) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

function switchLanguage(lang) {
  localStorage.setItem('afecen-lang', lang);
  updateSwitcherUI(lang);
  translatePage(lang);
}

function translatePage(lang) {
  // If French, restore original texts
  if (lang === 'fr') {
    document.querySelectorAll('[data-orig-fr]').forEach(el => {
      el.innerHTML = el.getAttribute('data-orig-fr');
    });
    document.querySelectorAll('[data-orig-placeholder]').forEach(el => {
      el.placeholder = el.getAttribute('data-orig-placeholder');
    });
    return;
  }

  // If English, translate using dictionary
  const dict = TRANSLATION_DICT;

  // Select all text-heavy elements
  const allElements = document.querySelectorAll(
    'h1, h2, h3, h4, h5, h6, p, a, span, button, li, label, option, .section-subtitle, .stat-label, .team-role, .team-bio, .service-title, .service-description, .project-category, .project-title, .project-desc, .project-meta, .testimonial-text, .testimonial-author, .faq-question, .faq-answer, .breadcrumbs a, .breadcrumbs span, .bento-card-title, .bento-card-text'
  );

  allElements.forEach(el => {
    // Skip script, style tags and language switchers
    if (el.closest('script') || el.closest('style') || el.closest('.lang-switcher-floating') || el.closest('.lang-switcher-header')) return;

    // 1. Handle Input Placeholders
    if (el.placeholder) {
      const pText = el.placeholder.trim();
      if (dict[pText]) {
        if (!el.getAttribute('data-orig-placeholder')) {
          el.setAttribute('data-orig-placeholder', el.placeholder);
        }
        el.placeholder = dict[pText];
      }
    }

    // 2. Translate InnerHTML Exact Match (handles simple embedded formats like <br> or <strong>)
    const htmlText = el.innerHTML.trim();
    if (dict[htmlText]) {
      if (!el.getAttribute('data-orig-fr')) {
        el.setAttribute('data-orig-fr', el.innerHTML);
      }
      el.innerHTML = dict[htmlText];
      return;
    }

    // 3. Translate InnerText Exact Match
    const textText = el.innerText.trim();
    if (dict[textText]) {
      if (!el.getAttribute('data-orig-fr')) {
        el.setAttribute('data-orig-fr', el.innerHTML);
      }
      el.innerHTML = dict[textText];
      return;
    }
  });

  // Secondary Pass: translate individual text nodes recursively for robust translation of mixed elements
  translateTextNodes(document.body, dict);
}

function translateTextNodes(node, dict) {
  if (node.nodeType === Node.TEXT_NODE) {
    const trimmed = node.textContent.trim();
    if (dict[trimmed]) {
      const parent = node.parentElement;
      // Skip script/style/switcher containers
      if (parent && 
          !parent.closest('script') && 
          !parent.closest('style') && 
          !parent.closest('.lang-switcher-floating') && 
          !parent.closest('.lang-switcher-header') &&
          node.textContent.trim() !== '') {
        
        if (!parent.getAttribute('data-orig-fr')) {
          parent.setAttribute('data-orig-fr', parent.innerHTML);
        }
        node.textContent = node.textContent.replace(trimmed, dict[trimmed]);
      }
    }
  } else {
    // Avoid parsing scripts, styles, SVGs, or the switcher widgets recursively
    if (node.nodeName !== 'SCRIPT' && 
        node.nodeName !== 'STYLE' && 
        node.nodeName !== 'SVG' && 
        node.classList && 
        !node.classList.contains('lang-switcher-floating') && 
        !node.classList.contains('lang-switcher-header')) {
      for (let i = 0; i < node.childNodes.length; i++) {
        translateTextNodes(node.childNodes[i], dict);
      }
    }
  }
}

