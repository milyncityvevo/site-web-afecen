/* AFECEN Core Main Entrypoint JS */

function initApp() {
  initPreloader();
  initLanguageSwitcher();
}

function initPreloader() {
  const preloader = document.querySelector('.preloader');
  if (!preloader) return;

  // Add fade-out transition
  preloader.classList.add('fade-out');

  preloader.addEventListener('transitionend', () => {
    preloader.style.display = 'none';
    triggerHeroEntrance();
  });

  // Fallback safety timeout if transition doesn't fire
  setTimeout(() => {
    if (preloader.style.display !== 'none') {
      preloader.style.display = 'none';
      triggerHeroEntrance();
    }
  }, 1000);
}

function triggerHeroEntrance() {
  const heroSubtitle = document.querySelector('.hero-subtitle');
  const heroTitle = document.querySelector('.hero-title');
  const heroText = document.querySelector('.hero-text');
  const heroActions = document.querySelector('.hero-actions');

  if (heroSubtitle) heroSubtitle.style.animationPlayState = 'running';
  if (heroTitle) heroTitle.style.animationPlayState = 'running';
  if (heroText) heroText.style.animationPlayState = 'running';
  if (heroActions) heroActions.style.animationPlayState = 'running';
}

/* ==========================================================================
   BILINGUAL LANGUAGE TRANSLATION SYSTEM (FR <-> EN)
   Comprehensive, Systematic & Instantaneous
   ========================================================================== */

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
  "Actualités & Presse": "News & Press",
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
  "Voir toutes nos réalisations": "View All Case Studies",
  "Go": "Go",
  "Recherche...": "Search...",
  "Tout afficher": "Show All",
  "Sélectionner...": "Select...",
  "Veuillez choisir un bureau": "Please select an office",
  "Prendre contact maintenant": "Contact us now",

  // Titles & Hero (Home)
  "Formation • Expertise • Conseils": "Training • Expertise • Consulting",
  "L'excellence stratégique pour propulser votre croissance globale": "Strategic excellence to propel your global growth",
  "Depuis 2020, AFECEN accompagne les dirigeants et les organisations à travers l'Europe et l'Amérique du Nord dans la transformation de leurs compétences, de leur stratégie d'affaires et de leur efficacité opérationnelle.": "Since 2020, AFECEN supports leaders and organizations across Europe and North America in transforming skills, business strategy, and operational efficiency.",

  // About Section & Bento Cards (Home & About subpage)
  "Qui Sommes-nous": "Who We Are",
  "Une agence d'élite tournée vers l'avenir": "An elite agency focused on the future",
  "Créée en 2020 et rachetée en 2025 par un consortium de jeunes entrepreneurs européens et américains, l'AFECEN fait l'objet d'une dynamique d'expansion sans précédent. Notre ancrage stratégique à Montréal, Zurich, Dubaï et Singapour nous permet d'accompagner des clients internationaux avec une vision globale et des solutions adaptées aux spécificités occidentales et orientales.": "Founded in 2020 and acquired in 2025 by a consortium of young European and American entrepreneurs, AFECEN is experiencing unprecedented expansion. Our strategic presence in Montreal, Zurich, Dubai, and Singapore enables us to support international clients with a global perspective and tailored solutions.",
  "Notre vocation est simple : transformer le savoir et l'organisation de nos clients en un avantage concurrentiel durable. Nous intervenons en combinant rigueur académique européenne et agilité entrepreneuriale nord-américaine.": "Our mission is simple: to transform our clients' knowledge and organization into a lasting competitive advantage, combining European academic rigor with North American entrepreneurial agility.",
  "Notre Mission": "Our Mission",
  "Accélérer la performance et l'innovation des leaders d'affaires grâce à des solutions d'ingénierie éducative et de conseil d'élite.": "Accelerating the performance and innovation of business leaders through educational engineering and elite consulting solutions.",
  "Notre Vision": "Our Vision",
  "Devenir la passerelle de référence transatlantique et internationale pour l'adaptation professionnelle et la haute expertise.": "Becoming the benchmark transatlantic and international gateway for professional adaptation and high-level expertise.",
  "Ancrage Occidental <br>& Expansion Globale": "Western Roots <br>& Global Expansion",
  "Ancrage Occidental & Expansion Globale": "Western Roots & Global Expansion",
  "Notre ADN & Notre Vision": "Our DNA & Our Vision",
  "Notre Histoire": "Our History",
  "Depuis 2020 : Rigueur, Adaptation et Impact": "Since 2020: Rigor, Adaptation, and Impact",
  "AFECEN a été fondée en 2020 dans le but de combler le fossé entre les exigences théoriques académiques et les réalités changeantes du terrain d'affaires mondial.": "AFECEN was founded in 2020 to bridge the gap between academic theory and the evolving realities of global business.",
  "Notre agence s'est rapidement imposée comme un pilier du conseil professionnel de haut niveau au Canada et en Europe. En 2025, dans un élan de dynamisation et d'accélération stratégique, AFECEN a été rachetée par un groupe de jeunes entrepreneurs et chercheurs européens et américains de premier plan.": "Our firm rapidly established itself as a cornerstone of high-level professional consulting in Canada and Europe. In 2025, in a drive for strategic acceleration, AFECEN was acquired by a leading group of young European and American entrepreneurs and researchers.",
  "Cette transition marque une nouvelle ère : l'intégration d'outils analytiques avancés de transformation opérationnelle, de pédagogies d'apprentissage immersives, et le déploiement de représentations physiques dans quatre hubs d'affaires cruciaux : <strong>Montréal, Zurich, Dubaï et Singapour</strong>. Notre culture d'entreprise associe l'exigence intellectuelle suisse, l'ambition d'affaires de Singapour, l'audace de Dubaï et la bienveillance pragmatique canadienne.": "This transition marks a new era: integrating advanced analytical tools for operational transformation, immersive learning pedagogies, and deploying physical offices in four crucial business hubs: <strong>Montreal, Zurich, Dubai, and Singapore</strong>. Our corporate culture combines Swiss intellectual rigor, Singapore's business ambition, Dubai's boldness, and Canadian pragmatic benevolence.",
  "Cette transition marque une nouvelle ère : l'intégration d'outils analytiques avancés de transformation opérationnelle, de pédagogies d'apprentissage immersives, et le déploiement de représentations physiques dans quatre hubs d'affaires cruciaux : Montréal, Zurich, Dubaï et Singapour. Notre culture d'entreprise associe l'exigence intellectuelle suisse, l'ambition d'affaires de Singapour, l'audace de Dubaï et la bienveillance pragmatique canadienne.": "This transition marks a new era: integrating advanced analytical tools for operational transformation, immersive learning pedagogies, and deploying physical offices in four crucial business hubs: Montreal, Zurich, Dubai, and Singapore. Our corporate culture combines Swiss intellectual rigor, Singapore's business ambition, Dubai's boldness, and Canadian pragmatic benevolence.",
  "Nos Piliers": "Our Pillars",
  "Nos valeurs fondamentales": "Our core values",
  "Ce qui guide chacune de nos interventions et inspire notre équipe au quotidien.": "What guides each of our interventions and inspires our team daily.",
  "Intégrité & Rigueur": "Integrity & Rigor",
  "Nous suivons des protocoles d'audit stricts et fournissons des analyses d'une précision absolue pour mériter la confiance de nos partenaires.": "We follow strict audit protocols and deliver absolute precision analyses to earn our partners' trust.",
  "Innovation Continue": "Continuous Innovation",
  "Nous réinventons constamment nos méthodologies stratégiques et pédagogiques pour devancer l'évolution des compétences.": "We constantly reinvent our strategic and pedagogical methodologies to stay ahead of evolving competencies.",
  "Impact Pragmatique": "Pragmatic Impact",
  "Le succès de nos interventions s'évalue uniquement par les indicateurs opérationnels réels de croissance chez nos clients.": "The success of our engagements is measured solely by real operational growth metrics among our clients.",
  "Notre Présence": "Our Presence",
  "Nos bureaux mondiaux": "Our global offices",
  "Quatre centres d'affaires mondiaux interconnectés pour vous servir au plus près.": "Four interconnected global business hubs to serve you closely.",
  "Une présence continue sur les carrefours financiers mondiaux.": "A continuous presence at the world's financial crossroads.",
  "Montréal (Siège)": "Montreal (Headquarters)",
  "1411 rue Crescent<br>Québec, Canada": "1411 Crescent Street<br>Quebec, Canada",
  "1411 rue Crescent Québec, Canada": "1411 Crescent Street Quebec, Canada",
  "Bahnhofstrasse 100<br>Zurich, Suisse": "Bahnhofstrasse 100<br>Zurich, Switzerland",
  "Bahnhofstrasse 100 Zurich, Suisse": "Bahnhofstrasse 100 Zurich, Switzerland",
  "Marina Plaza, Dubai Marina<br>Dubaï, ÉAU": "Marina Plaza, Dubai Marina<br>Dubai, UAE",
  "Marina Plaza, Dubai Marina Dubaï, ÉAU": "Marina Plaza, Dubai Marina Dubai, UAE",
  "Marina Bay Sands Office<br>Singapour": "Marina Bay Sands Office<br>Singapore",
  "Marina Bay Sands Office Singapour": "Marina Bay Sands Office Singapore",
  "Québec, Canada": "Quebec, Canada",
  "Zurich, Suisse": "Zurich, Switzerland",
  "Dubaï, ÉAU": "Dubai, UAE",
  "Singapour": "Singapore",

  // Governance & Leadership
  "Gouvernance": "Governance",
  "Gouvernance d'Élite": "Elite Governance",
  "Notre Conseil d'Administration": "Our Board of Directors",
  "Le Conseil d'Administration d'AFECEN": "The Board of Directors of AFECEN",
  "Des leaders visionnaires pour piloter notre nouvelle ère d'expansion internationale.": "Visionary leaders steering our new era of international expansion.",
  "Un leadership global, alliant dynamisme, recherche et expertise corporative.": "A global leadership combining dynamism, research, and corporate expertise.",
  "Président du Conseil d'Administration": "Chairman of the Board",
  "Jeune ingénieur, chercheur et entrepreneur chevronné. Après s'être forgé une solide expérience dans l'écosystème entrepreneurial européen, il s'est établi sur le continent américain pour propulser l'expansion d'AFECEN entre les deux continents.": "A young engineer, researcher, and seasoned entrepreneur. After gaining solid experience in the European entrepreneurial ecosystem, he established himself on the American continent to propel AFECEN's expansion between both continents.",
  "Jeune ingénieur, chercheur et entrepreneur passionné. Après s'être forgé une solide expérience dans l'écosystème entrepreneurial européen, il s'est établi sur le continent américain pour propulser l'expansion d'AFECEN entre les deux continents.": "A young engineer, researcher, and passionate entrepreneur. After gaining solid experience in the European entrepreneurial ecosystem, he established himself on the American continent to propel AFECEN's expansion between both continents.",
  "Ses travaux de recherche appliquée se concentrent sur la numérisation des processus industriels et l'apprentissage organisationnel à grande échelle.": "His applied research focuses on industrial process digitization and large-scale organizational learning.",
  "Directeur Général": "Chief Executive Officer",
  "Spécialiste renommé de la restructuration d'entreprises et de la stratégie de croissance internationale. Marc pilote la direction stratégique d'AFECEN avec une rigueur acquise au sein de cabinets de conseil d'élite mondiaux.": "Renowned specialist in corporate restructuring and international growth strategy. Marc leads AFECEN's strategic direction with rigor forged in elite global consulting firms.",
  "Professionnel reconnu de la restructuration d'entreprises et de la stratégie de croissance internationale. Marc pilote la direction opérationnelle et stratégique d'AFECEN.": "Recognized professional in corporate turnaround and international growth strategy. Marc steers AFECEN's operational and strategic leadership.",
  "Riche d'un parcours exceptionnel de plus de 15 ans au sein de cabinets de conseils multinationaux de premier plan, il apporte une rigueur d'exécution absolue.": "With an exceptional track record of over 15 years in leading multinational consulting firms, he brings absolute execution rigor.",
  "Directrice des Opérations (COO)": "Chief Operating Officer (COO)",
  "Experte chevronnée en ingénierie pédagogique et en déploiement de programmes de formation professionnelle complexes. Elle assure la coordination opérationnelle de nos différentes antennes mondiales.": "Seasoned expert in educational engineering and deployment of complex professional training programs. She manages operational coordination across our global offices.",
  "Experte chevronnée en ingénierie pédagogique et en déploiement de programmes de formation professionnelle complexes à l'échelle internationale.": "Seasoned expert in educational engineering and deployment of complex professional training programs globally.",
  "Elle supervise l'intégralité du catalogue d'apprentissage et la mise en œuvre des méthodologies d'audit chez nos différents clients mondiaux.": "She oversees the entire learning catalog and the implementation of audit methodologies across our global clients.",

  // Services (Home & Subpage)
  "Expertises": "Expertise",
  "Des solutions de conseil sur mesure": "Tailored Consulting Solutions",
  "Nous vous offrons un accompagnement de classe mondiale, fondé sur trois piliers d'excellence.": "We provide world-class support founded on three pillars of excellence.",
  "Ingénierie de Formation": "Training Engineering",
  "Conception de parcours certifiants et sur mesure pour requalifier votre capital humain et anticiper les mutations du marché.": "Design of certified, custom curricula to upskill human capital and anticipate market shifts.",
  "Conseils en Stratégie": "Strategy Consulting",
  "Conseils en Stratégie d'Affaires": "Business Strategy Consulting",
  "Alignement de vos processus d'affaires, plans de croissance transatlantiques et fusions-acquisitions pour maximiser votre valeur.": "Alignment of business processes, transatlantic growth plans, and M&A to maximize corporate value.",
  "Expertise Opérationnelle": "Operational Expertise",
  "Expertise Opérationnelle & Digitale": "Operational & Digital Expertise",
  "Audits approfondis, conduite du changement et accélération de la numérisation pour une performance industrielle et administrative optimale.": "In-depth audits, change management, and accelerated digitization for optimal industrial and administrative performance.",
  "Nos Domaines d'Expertise": "Our Fields of Expertise",
  "Ingénierie de Formation Professionnelle": "Professional Training Engineering",
  "Pilier 01": "Pillar 01",
  "Pilier 02": "Pillar 02",
  "Pilier 03": "Pillar 03",
  "Nos axes d'intervention :": "Our key areas of intervention:",
  "Nous créons des dispositifs éducatifs complets et sur mesure pour le perfectionnement de vos collaborateurs. Notre approche se fonde sur l'analyse des lacunes de compétences et l'alignement sur vos enjeux de transition (numérique, écologique, managériale).": "We design comprehensive, tailored educational programs to develop your workforce. Our approach is grounded in skill gap analysis and alignment with your transition imperatives (digital, ecological, managerial).",
  "• Audit des compétences internes et conception de référentiels d'apprentissage.": "• Internal skills audit and development of learning frameworks.",
  "• Élaboration de cursus de haut niveau en présentiel, distanciel ou hybride.": "• Creation of high-level curricula delivered in-person, remotely, or hybrid.",
  "• Partenariats universitaires internationaux pour la co-validation de crédits certifiants.": "• International university partnerships for co-validation of certificate credits.",
  "• Accompagnement dans l'évaluation d'impact des plans de formation d'entreprise.": "• Guidance in assessing the business impact of corporate training plans.",
  "Nous épaulons les conseils d'administration et les directions générales dans la prise de décisions cruciales de restructuration ou de croissance. Notre regard analytique combine rigueur financière et agilité entrepreneuriale transatlantique.": "We assist boards of directors and executive leadership in critical restructuring and growth decisions. Our analytical perspective combines financial rigor with transatlantic entrepreneurial agility.",
  "• Diagnostics de positionnement concurrentiel et d'opportunités de marchés.": "• Competitive positioning diagnostics and market opportunity assessments.",
  "• Accompagnement à l'internationalisation et à l'implantation en Amérique du Nord (Montréal) et Europe (Zurich).": "• Support for international expansion and establishment in North America (Montreal) and Europe (Zurich).",
  "• Modélisation de plans d'affaires et cadrage stratégique lors de fusions-acquisitions.": "• Business plan modeling and strategic framing during mergers and acquisitions.",
  "• Formulation de stratégies d'ancrage territorial et de conquête de nouveaux segments de clientèle.": "• Formulation of market penetration strategies and acquisition of new customer segments.",
  "Nous intervenons sur le terrain pour rationaliser vos processus et accélérer la mise en œuvre de votre transformation numérique. L'excellence opérationnelle n'est pas un idéal théorique, mais une série de réformes incrémentales ciblées.": "We operate directly on-site to streamline your processes and accelerate digital transformation. Operational excellence is not a theoretical ideal, but a targeted series of incremental reforms.",
  "• Audits complets de processus industriels et administratifs (Lean Six Sigma).": "• Comprehensive audits of industrial and administrative processes (Lean Six Sigma).",
  "• Conduite du changement et gouvernance de projets technologiques d'envergure.": "• Change management and governance of major technology initiatives.",
  "• Alignement des systèmes d'information aux impératifs d'efficacité inter-bureaux.": "• Alignment of information systems with cross-office operational efficiency.",
  "• Optimisation de la supply chain et intégration de boucles logistiques éco-responsables.": "• Supply chain optimization and integration of eco-responsible logistics loops.",
  "Méthode": "Methodology",
  "Notre Processus": "Our Process",
  "Une méthode rigoureuse en 4 étapes": "A rigorous 4-step methodology",
  "Chaque projet d'accompagnement suit une feuille de route structurée pour garantir l'impact maximal.": "Each advisory project follows a structured roadmap to ensure maximum impact.",
  "Inspirée des standards les plus stricts de McKinsey et Deloitte, notre méthode d'audit assure un impact immédiat.": "Inspired by the strictest standards of McKinsey and Deloitte, our audit method ensures immediate impact.",
  "01": "01",
  "02": "02",
  "03": "03",
  "04": "04",
  "Audit & Diagnostic": "Audit & Diagnostic",
  "Immersion dans vos données opérationnelles et interviews terrains pour cerner les causes réelles de friction.": "Immersion into operational data and field interviews to pinpoint the root causes of friction.",
  "Coconception": "Co-Design",
  "Co-construction des livrables (cursus pédagogiques, plans de processus, cibles financières) avec vos équipes cadres.": "Collaborative design of deliverables (training curricula, process blueprints, financial targets) with executive teams.",
  "Déploiement Agile": "Agile Deployment",
  "Mise en œuvre concrète accompagnée par nos consultants séniors sur site pour lever les résistances au changement.": "Hands-on execution supported by senior on-site consultants to overcome resistance to change.",
  "Validation de l'Impact": "Impact Validation",
  "Vérification rigoureuse de l'atteinte des KPI de performance et ajustements pédagogiques fins après 3 mois.": "Rigorous verification of KPI achievement and fine pedagogical calibrations after 3 months.",

  // Stats / Numbers
  "Données clés": "Key Metrics",
  "Entreprises Accompagnées": "Enterprises Supported",
  "Taux de Satisfaction": "Satisfaction Rate",
  "Bureaux Internationaux": "International Offices",
  "Professionnels Formés": "Professionals Trained",

  // Projects & Case Studies (Subpage & Home)
  "Études de Cas": "Case Studies",
  "Études de Cas & Impacts": "Case Studies & Impacts",
  "Portfolio": "Portfolio",
  "Nos interventions marquantes": "Our Featured Engagements",
  "Découvrez nos réalisations concrètes": "Discover Our Real-World Achievements",
  "Découvrez des exemples concrets de transformations organisationnelles menées par nos équipes.": "Discover concrete examples of organizational transformations conducted by our teams.",
  "Filtrez nos cas pratiques par domaine d'expertise pour mesurer la portée de notre rigueur méthodologique.": "Filter case studies by area of expertise to measure the reach of our methodological rigor.",
  "Conseil en Stratégie": "Strategy Consulting",
  "Stratégie": "Strategy",
  "Expansion Transatlantique": "Transatlantic Expansion",
  "Déploiement stratégique d'un acteur SaaS de l'écosystème européen vers le marché canadien à Montréal.": "Strategic deployment of a European SaaS player to the Canadian market in Montreal.",
  "Déploiement stratégique complet d'un éditeur de logiciels de gestion des flux logistiques de l'Europe vers le Canada (Montréal).": "Full strategic deployment of a European logistics software vendor to Canada (Montreal).",
  "Client : Fret-Tech Corporation, 2025": "Client: Fret-Tech Corporation, 2025",
  "Expertise": "Expertise",
  "Refonte de Supply Chain": "Supply Chain Overhaul",
  "Audit opérationnel et optimisation des flux logistiques industriels, réduisant les goulots d'étranglement de 30%.": "Operational audit and optimization of industrial logistical flows, reducing bottlenecks by 30%.",
  "Audit des goulots d'étranglement et restructuration des flux de stockage pour un distributeur majeur européen.": "Audit of bottlenecks and restructuring of warehousing flows for a major European distributor.",
  "Client : Euro-Logistics Group, 2026": "Client: Euro-Logistics Group, 2026",
  "Formation": "Training",
  "Académie du Leadership": "Leadership Academy",
  "Création d'un cursus de formation sur-mesure pour 120 hauts potentiels en management stratégique.": "Creation of a customized training curriculum for 120 high potentials in strategic management.",
  "Conception de modules de formation certifiants et co-validés pour dynamiser l'agilité décisionnelle des directeurs d'agence.": "Design of certified, co-validated training modules to boost decision agility for branch directors.",
  "Client : Bank of Emirates, Dubaï": "Client: Bank of Emirates, Dubai",
  "Digitalisation Industrielle": "Industrial Digitalization",
  "Accompagnement technologique pour l'intégration de jumeaux numériques et de flux automatisés au sein d'une usine mécanique.": "Technological advisory for digital twin integration and automated workflows within a mechanical manufacturing plant.",
  "Client : Méca-West Québec, 2025": "Client: Méca-West Quebec, 2025",
  "Restructuration Financière": "Financial Restructuring",
  "Diagnostic de rentabilité et redéfinition des priorités d'investissement d'un groupe pharmaceutique en crise de croissance.": "Profitability diagnostic and realignment of investment priorities for a pharmaceutical group facing rapid scale challenges.",
  "Client : SwissPharma Partners, Zurich": "Client: SwissPharma Partners, Zurich",
  "Requalification Tech": "Tech Reskilling",
  "Parcours d'acculturation et de perfectionnement intensif sur l'intelligence artificielle pour 80 ingénieurs réseaux.": "Intensive acculturation and upskilling track on artificial intelligence for 80 network engineers.",
  "Client : Singapour Networks Ltd": "Client: Singapore Networks Ltd",

  // Publications Page & Modal
  "Notre Centre de Recherche": "Our Research Center",
  "Analyses & Publications": "Analysis & Publications",
  "Think Tank": "Think Tank",
  "Livres Blancs & Rapports Stratégiques": "White Papers & Strategic Reports",
  "Explorez nos mémoires techniques et analyses sectorielles rédigés par notre comité scientifique et nos experts séniors.": "Explore our technical papers and sector analyses authored by our scientific committee and senior experts.",
  "Rechercher par mot-clé, auteur, thématique...": "Search by keyword, author, topic...",
  "Tous": "All",
  "Rapports": "Reports",
  "Guides": "Guides",
  "Livres Blancs": "White Papers",
  "Rapport Annuel": "Annual Report",
  "Mars 2026": "March 2026",
  "L'impact de l'IA sur l'apprentissage organisationnel": "The Impact of AI on Organizational Learning",
  "Une analyse approfondie du déploiement des outils cognitifs d'intelligence artificielle pour l'adaptation rapide des compétences en entreprise.": "An in-depth analysis of cognitive AI deployment for rapid corporate skill adaptation.",
  "Auteur : Dr. Malick Dao, PhD": "Author: Dr. Malick Dao, PhD",
  "Guide Pratique": "Practical Guide",
  "Février 2026": "February 2026",
  "Réussir son implantation d'affaires au Canada": "Succeeding in Your Business Establishment in Canada",
  "Les clés indispensables de fiscalité, de droit des sociétés et d'adaptation interculturelle pour s'établir durablement à Montréal.": "The essential keys of taxation, corporate law, and intercultural adaptation to establish durably in Montreal.",
  "Auteur : Marc Delanoy & Consultants": "Author: Marc Delanoy & Consultants",
  "Rapport Opérations": "Operations Report",
  "Janvier 2026": "January 2026",
  "La délocalisation logistique à l'ère post-crise": "Logistics Reshoring and Nearshoring in the Post-Crisis Era",
  "Comment restructurer ses flux physiques logistiques transatlantiques pour résister aux chocs inflationnistes et climatiques.": "How to restructure transatlantic physical logistics flows to withstand inflationary and climate shocks.",
  "Auteur : Cabinet AFECEN Conseils": "Author: AFECEN Consulting Firm",
  "Livre Blanc": "White Paper",
  "Décembre 2025": "December 2025",
  "L'ingénierie éducative comme levier de rétention des talents": "Educational Engineering as a Talent Retention Lever",
  "Comment le sur-mesure pédagogique améliore la marque employeur et réduit l'attrition des cadres de haut vol de 20%.": "How tailored pedagogical programs enhance employer branding and reduce executive attrition by 20%.",
  "Auteur : Eliana Mizeva (COO)": "Author: Eliana Mizeva (COO)",
  "Manuel Opérationnel": "Operational Manual",
  "Octobre 2025": "October 2025",
  "Optimiser son Lean Six Sigma pour le secteur tertiaire": "Optimizing Lean Six Sigma for the Service Sector",
  "Méthodologie détaillée pour adapter les protocoles industriels d'élimination de gaspillages aux flux administratifs.": "Detailed methodology for adapting industrial waste elimination protocols to administrative workflows.",
  "Auteur : Consultants Opérations": "Author: Operations Consultants",
  "Analyse Macro": "Macro Analysis",
  "Septembre 2025": "September 2025",
  "Zurich face aux nouveaux hubs d'affaires d'Asie": "Zurich Facing New Asian Business Hubs",
  "Analyse comparative des forces réglementaires, de confidentialité et opérationnelles de l'écosystème financier helvétique.": "Comparative analysis of regulatory, confidentiality, and operational strengths of the Swiss financial ecosystem.",
  "Auteur : Marc Delanoy & Équipe Finance": "Author: Marc Delanoy & Finance Team",
  "Aucun document ne correspond à vos critères de recherche.": "No documents match your search criteria.",
  "PDF": "PDF",
  "Télécharger la publication": "Download Publication",
  "Veuillez insérer votre adresse e-mail professionnelle. Le document PDF vous sera immédiatement envoyé par courriel.": "Please enter your work email address. The PDF document will be sent to you immediately by email.",
  "Document sélectionné :": "Selected document:",
  "Adresse e-mail professionnelle *": "Work email address *",
  "Envoyer la requête de téléchargement": "Send download request",
  "Requête envoyée avec succès !": "Request sent successfully!",
  "Fermer": "Close",
  "Fermer la boîte de dialogue": "Close dialog",
  "Données protégées. Aucun spam, transmission confidentielle.": "Protected data. Zero spam, confidential transmission.",

  // News / Actualités Page
  "Espace Presse": "Press Room",
  "Chroniques": "Dispatches",
  "Les actualités de l'agence": "Firm News & Updates",
  "Suivez les coulisses de notre expansion globale, nos lancements de cursus et nos contributions institutionnelles.": "Follow behind-the-scenes updates of our global expansion, program launches, and institutional contributions.",
  "12 Février 2026 • Communiqué": "February 12, 2026 • Press Release",
  "AFECEN accélère sa numérisation après son rachat historique": "AFECEN Accelerates Digitalization Following Historic Acquisition",
  "Rachetée fin 2025 par un consortium de jeunes repreneurs transatlantiques menés par Malick Dao, l'agence dévoile sa feuille de route de numérisation pédagogique et d'implantation multi-hubs.": "Acquired in late 2025 by a transatlantic consortium of young leaders headed by Malick Dao, the firm reveals its pedagogical digitalization and multi-hub roadmap.",
  "Lire la suite": "Read More",
  "28 Janvier 2026 • Événement": "January 28, 2026 • Event",
  "Keynote de Malick Dao sur l'éducation continue à Zurich": "Malick Dao's Keynote on Continuing Education in Zurich",
  "Le Président de notre Conseil d'Administration, Malick Dao, a animé un panel de discussion sur l'agilité éducative face à l'essor technologique lors du Forum helvétique d'Économie Appliquée.": "Chairman of the Board Malick Dao moderated an executive panel on educational agility amid technological disruption at the Swiss Applied Economics Forum.",
  "14 Décembre 2025 • International": "December 14, 2025 • International",
  "Inauguration de notre nouvelle antenne à Dubaï": "Inauguration of Our New Dubai Branch",
  "AFECEN franchit une nouvelle étape de son internationalisation en ouvrant des bureaux physiques au cœur de Dubai Marina pour accompagner le développement des industries pétrolières et financières de la zone.": "AFECEN marks a major international milestone by opening physical offices in the heart of Dubai Marina to support oil & gas and financial industries in the region.",

  // Formations Page
  "Executive Education": "Executive Education",
  "Formations de pointe": "Advanced Programs",
  "Cursus Académiques": "Academic Curricula",
  "Programmes Certifiants ExecEd": "ExecEd Certificate Programs",
  "Des cursus de haute volée conçus par notre comité académique d'experts et de chercheurs chevronnés.": "High-caliber curricula designed by our academic committee of seasoned experts and researchers.",
  "Technologie & Strategie": "Technology & Strategy",
  "Gouvernance & IA": "Governance & AI",
  "Maîtrisez les leviers d'intégration des modèles génératifs et prédictifs pour optimiser la prise de décision au sein de votre comité exécutif.": "Master the adoption levers of generative and predictive models to streamline decision-making in your executive committee.",
  "Durée :": "Duration:",
  "Public :": "Audience:",
  "Lieu :": "Location:",
  "5 jours (35 heures)": "5 days (35 hours)",
  "Cadres Dirigeants & VP": "Senior Executives & VPs",
  "Montréal / En distanciel": "Montreal / Remote",
  "Se pré-inscrire": "Pre-Register",
  "Efficacité Opérationnelle": "Operational Efficiency",
  "Lean Six Sigma Green Belt": "Lean Six Sigma Green Belt",
  "Méthodes d'excellence opérationnelle, de cartographie des processus complexes et d'éradication des goulots d'étranglement administratifs.": "Operational excellence methods, complex process mapping, and eradication of administrative bottlenecks.",
  "10 jours (70 heures)": "10 days (70 hours)",
  "Ingénieurs, Chefs de Projet": "Engineers, Project Managers",
  "Zurich / Singapour / Hybride": "Zurich / Singapore / Hybrid",
  "Leadership & Management": "Leadership & Management",
  "Management Transatlantique": "Transatlantic Management",
  "Leadership d'affaires, gestion des différences managériales Amérique-Europe, et techniques de négociation avancées.": "Business leadership, managing American-European organizational nuances, and advanced negotiation techniques.",
  "3 jours (21 heures)": "3 days (21 hours)",
  "Managers Senior, Repreneurs": "Senior Managers, Business Acquirers",
  "Dubaï / En distanciel": "Dubai / Remote",

  // Contact Page
  "Entrons en Contact": "Get In Touch",
  "Contact & Localisation": "Contact & Location",
  "Disponibilité": "Availability",
  "Planifier une séance d'audit": "Schedule an Audit Session",
  "Que vous soyez à Montréal, Zurich, Dubaï ou Singapour, nos consultants vous apportent des solutions d'une rigueur absolue.": "Whether you are in Montreal, Zurich, Dubai, or Singapore, our consultants provide solutions of absolute rigor.",
  "Nom complet / Raison Sociale *": "Full Name / Corporate Entity *",
  "Ex: Jean Dupont / Société ACME": "e.g. John Doe / ACME Corp",
  "Adresse e-mail corporative *": "Corporate Email Address *",
  "Ex: j.dupont@entreprise.com": "e.g. j.doe@company.com",
  "Antenne AFECEN souhaitée *": "Desired AFECEN Office *",
  "Description de vos enjeux stratégiques *": "Description of Your Strategic Challenges *",
  "Décrivez succinctement les processus à auditer ou le catalogue de formations à co-concevoir...": "Briefly describe the processes to audit or the training catalog to co-design...",
  "Coordonnées Globales": "Global Coordinates",
  "Adresse e-mail unique :": "Single Email Address:",
  "Nos secrétariats inter-bureaux assurent une gestion en continu de vos demandes d'audit opérationnel et de conseil.": "Our cross-office secretariats ensure continuous management of your operational audit and consulting inquiries.",
  "Localisation AFECEN Montréal, Crescent Street": "AFECEN Montreal Location, Crescent Street",

  // Insights Page
  "Décryptages Stratégiques": "Strategic Insights",
  "Insights de Direction": "Executive Insights",
  "Perspectives": "Perspectives",
  "Éclairer la prise de décision": "Enlightening Decision-Making",
  "Nos directeurs d'expertises décortiquent les grandes évolutions de la formation professionnelle, de la géopolitique industrielle et des flux réglementaires.": "Our practice leaders dissect major developments in professional training, industrial geopolitics, and regulatory developments.",
  "Thématique : Formation Continue & IA": "Theme: Continuing Education & AI",
  "La fin de l'obsolescence programmée des compétences": "The End of Planned Skill Obsolescence",
  "Traditionnellement, un diplôme universitaire conférait des compétences viables sur quinze à vingt ans. Aujourd'hui, la numérisation fulgurante et l'avènement de modèles prédictifs réduisent cette demi-vie à moins de trois ans.": "Traditionally, a university degree conferred viable skills for fifteen to twenty years. Today, rapid digitization and predictive models shorten this half-life to under three years.",
  "Face à cette réalité, l'AFECEN défend un modèle d'ingénierie éducative active ou <i>Continuous Upskilling</i>. Nos modules de formation sont revus semestriellement par des comités de chercheurs pour garantir l'immédiateté opérationnelle des livrables.": "Facing this reality, AFECEN champions active educational engineering or <i>Continuous Upskilling</i>. Our training modules are reviewed semiannually by academic committees to ensure the immediate operational relevance of deliverables.",
  "Face à cette réalité, l'AFECEN défend un modèle d'ingénierie éducative active ou Continuous Upskilling. Nos modules de formation sont revus semestriellement par des comités de chercheurs pour garantir l'immédiateté opérationnelle des livrables.": "Facing this reality, AFECEN champions active educational engineering or Continuous Upskilling. Our training modules are reviewed semiannually by academic committees to ensure the immediate operational relevance of deliverables.",
  "S'inscrire à une formation": "Enroll in a Program",
  "Thématique : Géopolitique & Implantation": "Theme: Geopolitics & Establishment",
  "Le couloir transatlantique Montréal-Zurich": "The Montreal-Zurich Transatlantic Corridor",
  "Les places européennes et américaines font face à des architectures réglementaires de plus en plus distinctes, notamment sur la protection des données et les subventions d'excellence technologique.": "European and North American hubs face increasingly distinct regulatory architectures, particularly regarding data privacy and technological excellence subsidies.",
  "Implanter un hub de services au Canada exige une parfaite lecture croisée. Notre agence conseille les comités exécutifs pour modéliser des passerelles financières d'une sécurité totale entre l'écosystème francophone nord-américain et les capitaux helvétiques.": "Establishing a service hub in Canada requires rigorous cross-jurisdictional clarity. Our firm advises executive boards in architecting secure financial bridges connecting the French North American ecosystem with Swiss capital.",
  "Demander un audit d'implantation": "Request Establishment Audit",

  // Testimonials
  "Témoignages": "Testimonials",
  "Ce que disent nos partenaires": "What Our Partners Say",
  "La satisfaction de nos clients est notre meilleure reconnaissance de rigueur professionnelle.": "Our clients' satisfaction is our greatest endorsement of professional excellence.",
  "L'intervention d'AFECEN a été décisive dans notre fusion transatlantique. Leur double ancrage Montréal-Zurich nous a apporté une rigueur réglementaire et une agilité incomparable.": "AFECEN's intervention was decisive in our transatlantic merger. Their dual Montreal-Zurich presence provided regulatory rigor and incomparable agility.",
  "Vice-président, SwissFintech Group": "Vice President, SwissFintech Group",
  "Le programme d'ingénierie de formation élaboré par AFECEN a profondément transformé la productivité de nos équipes techniques. Un travail sur mesure remarquable et un retour sur investissement immédiat.": "The training engineering program designed by AFECEN transformed our technical teams' productivity. Remarkable custom work with immediate ROI.",
  "Directeur des Ressources Humaines, Gulf Energy": "Chief Human Resources Officer, Gulf Energy",
  "Un cabinet exceptionnel avec des leaders accessibles. Le leadership de Malick Dao apporte un regard frais, dynamique et novateur sur le marché américain. Nous recommandons vivement.": "An outstanding consulting firm with accessible leaders. Malick Dao's leadership brings a fresh, dynamic, and innovative vision to the American market. Highly recommended.",
  "CEO, VentureTech Montreal": "CEO, VentureTech Montreal",

  // Corporate Partners
  "Nos partenaires corporatifs": "Our Corporate Partners",

  // FAQ Section (All 8 Questions and Comprehensive Answers)
  "Questions fréquentes": "Frequently Asked Questions",
  "Des réponses claires et détaillées à vos questions sur notre positionnement, nos méthodes et notre accompagnement d'élite.": "Clear and detailed answers to your questions about our positioning, methodologies, and elite advisory.",
  "Des réponses claires à vos questions sur notre positionnement et notre fonctionnement.": "Clear answers to your questions on our positioning and operations.",

  "Dans quels secteurs d'activité l'AFECEN intervient-elle principalement ?": "In which business sectors does AFECEN mainly operate?",
  "L'AFECEN intervient auprès d'organisations de premier plan dans des secteurs à haute intensité technologique et réglementaire : services financiers & bancaires, technologies de pointe & IA, énergie & infrastructures, santé & pharmaceutique, ainsi que dans le secteur manufacturier avancé. Notre méthodologie d'audit hybride permet d'adapter nos diagnostics stratégiques et nos référentiels de formation aux contraintes réglementaires propres à chaque juridiction (Amérique du Nord, Union Européenne, Moyen-Orient, Asie).": "AFECEN works with leading organizations in sectors with high technological and regulatory demands: financial & banking services, advanced technologies & AI, energy & infrastructure, healthcare & pharmaceuticals, and advanced manufacturing. Our hybrid audit methodology adapts our strategic diagnoses and training frameworks to the regulatory requirements of each jurisdiction (North America, European Union, Middle East, Asia).",

  "Comment s'articule votre présence transatlantique entre Montréal, Zurich, Dubaï et Singapour ?": "How is your transatlantic presence structured across Montreal, Zurich, Dubai, and Singapore?",
  "Notre siège mondial est établi à Montréal (1411 rue Crescent), plaque tournante de notre gouvernance et de notre pôle d'ingénierie éducative pour l'Amérique du Nord. Notre antenne de Zurich pilote nos mandats stratégiques et financiers au sein de l'espace européen et suisse. Nos bureaux de Dubaï (Marina Plaza) et de Singapour (Marina Bay Sands) assurent la coordination opérationnelle continue sur les fuseaux horaires du Moyen-Orient et de l'Asie-Pacifique. Cette architecture 'Follow the Sun' garantit à nos clients une réactivité sous 24h et un pilotage international sans discontinuité.": "Our global headquarters is based in Montreal (1411 Crescent Street), the hub of our governance and educational engineering center for North America. Our Zurich branch steers strategic and financial mandates across Europe and Switzerland. Our offices in Dubai (Marina Plaza) and Singapore (Marina Bay Sands) provide continuous operational coordination across Middle East and Asia-Pacific time zones. This 'Follow the Sun' architecture guarantees our clients 24-hour responsiveness and seamless international oversight.",

  "Vos formations professionnelles ouvrent-elles droit à des certifications reconnues ?": "Do your professional training programs provide recognized certifications?",
  "Oui. Tous les cursus élaborés par notre pôle Ingénierie de Formation répondent aux normes d'excellence académique les plus exigeantes. En partenariat avec des universités, des grandes écoles et des instituts de certification internationaux, nos parcours attribuent des unités de formation continue (CEU/UFC) et des certifications professionnelles reconnues par les ordres professionnels et les organismes paritaires au Canada, en Suisse et dans l'Union Européenne.": "Yes. All curricula developed by our Training Engineering division meet the highest standards of academic excellence. In partnership with universities, top schools, and international certification bodies, our programs award continuing education units (CEU) and professional certifications recognized by professional orders and joint bodies in Canada, Switzerland, and the European Union.",

  "Quelle est la durée moyenne d'une mission de conseil stratégique ou d'audit opérationnel ?": "What is the average duration of a strategic consulting or operational audit engagement?",
  "La temporalité s'adapte à la criticité de vos objectifs : un diagnostic flash ou un audit de pré-implantation s'effectue généralement sous 3 à 4 semaines avec remise d'un rapport exécutif complet. Les missions de transformation organisationnelle approfondie, de refonte de chaîne logistique ou d'accompagnement à l'expansion transatlantique s'échelonnent quant à elles sur 3 à 9 mois, rythmées par des revues de projet bimensuelles et des indicateurs de performance (KPIs) mesurables.": "The timeline adapts to the criticality of your objectives: a rapid diagnosis or pre-establishment audit is typically completed within 3 to 4 weeks with delivery of a comprehensive executive report. In-depth organizational transformation, supply chain redesign, or transatlantic expansion engagements range from 3 to 9 months, structured around bi-monthly project reviews and measurable key performance indicators (KPIs).",

  "Comment se déroule la première consultation et comment solliciter vos associés ?": "How does the initial consultation proceed and how can one contact your partners?",
  "Nous offrons une première séance d'évaluation stratégique de 45 minutes, confidentielle et sans engagement, avec l'un de nos directeurs associés. Cette séance permet d'auditer vos priorités, d'évaluer la faisabilité opérationnelle de votre projet et de vous proposer une feuille de route chiffrée. Vous pouvez réserver votre créneau directement via notre formulaire en ligne ou par courriel à contact@afecen.com.": "We offer an initial 45-minute confidential, no-obligation strategic evaluation session with one of our partner directors. This session allows us to audit your priorities, assess the operational feasibility of your project, and propose a quantified roadmap. You can book your slot directly through our online form or by email at contact@afecen.com.",

  "Comment garantissez-vous la confidentialité des dossiers et des données d'entreprise ?": "How do you ensure the confidentiality of enterprise records and data?",
  "La confidentialité absolue constitue le fondement même de notre réputation. Avant tout échange de données sensibles ou d'informations financières, nous signons un accord de non-divulgation bilatéral (NDA) rigoureux conforme aux standards juridiques canadiens, suisses et européens. L'ensemble des documents d'audit et des plans stratégiques est sécurisé selon les protocoles de chiffrement les plus stricts.": "Absolute confidentiality is the cornerstone of our reputation. Prior to any exchange of sensitive data or financial information, we execute a rigorous bilateral non-disclosure agreement (NDA) governed by Canadian, Swiss, or European legal standards. All audit documents and strategic plans are secured under the strictest encryption protocols.",

  "Les formations d'AFECEN sont-elles éligibles à des aides financières et crédits d'impôt ?": "Are AFECEN training programs eligible for financial subsidies and tax credits?",
  "Absolument. Au Québec et au Canada, nos formations sont éligibles à la Loi favorisant le développement et la reconnaissance des compétences de la main-d'œuvre (règle du 1%) ainsi qu'aux subventions d'Emploi-Québec. En Europe, nos cursus s'inscrivent dans le cadre des plans de développement des compétences et des financements OPCO. Nos conseillers vous assistent gracieusement dans le montage de vos dossiers administratifs pour optimiser votre prise en charge.": "Absolutely. In Quebec and Canada, our training programs are eligible under the Act to promote workforce skills development and recognition (1% rule) and Emploi-Québec subsidies. In Europe, our courses qualify for workforce skills development plans and OPCO financing. Our advisors assist you free of charge in preparing administrative filings to maximize financial coverage.",

  "Quelle est votre valeur ajoutée par rapport aux cabinets de conseil généralistes traditionnels ?": "What is your competitive advantage over traditional generalist consulting firms?",
  "L'AFECEN conjugue la rigueur analytique des plus grands cabinets mondiaux et l'agilité entrepreneuriale d'une équipe de direction accessible. Nous ne nous contentons pas de produire des rapports théoriques : nos associés interviennent directement sur le terrain aux côtés de vos équipes pour animer les formations, piloter le déploiement opérationnel et mesurer le retour sur investissement concret à chaque étape.": "AFECEN combines the analytical rigor of world-leading consulting firms with the entrepreneurial agility of an accessible leadership team. We do not stop at producing theoretical reports: our partners work directly on-site alongside your teams to deliver training, steer operational rollouts, and measure tangible return on investment at every milestone.",

  // Contact Section & Form (Home & Subpage)
  "Nous Joindre": "Get In Touch",
  "Planifions votre prochaine étape": "Let's Plan Your Next Step",
  "Remplissez le formulaire de contact ou prenez directement rendez-vous avec un conseiller auprès de notre bureau le plus proche.": "Fill out the contact form or schedule an appointment directly with an advisor at our nearest office.",
  "Bureau Global (Montréal)": "Global Headquarters (Montreal)",
  "Email Secrétariat": "Executive Secretariat Email",
  "Nos autres antennes mondiales :": "Our Other Global Offices:",
  "Demander une consultation": "Request a Consultation",
  "Nom Complet *": "Full Name *",
  "M. / Mme Nom de famille": "Mr. / Ms. Last Name",
  "Adresse E-mail Professionnelle *": "Work Email Address *",
  "nom@entreprise.com": "name@company.com",
  "Sujet de votre démarche *": "Purpose of Your Request *",
  "-- Sélectionnez une option --": "-- Select an Option --",
  "Ingénierie de formation": "Training Engineering",
  "Conseil stratégique d'affaires": "Business Strategic Advisory",
  "Audit & Expertise Opérationnelle": "Audit & Operational Expertise",
  "Demande de partenariat": "Partnership Inquiry",
  "Détaillez votre projet ou besoin *": "Detail Your Project or Need *",
  "Décrivez succinctement les contours de votre dossier...": "Briefly describe the contours of your project...",
  "Valider et envoyer la demande": "Submit Consultation Request",
  "Réseaux sociaux AFECEN": "AFECEN Social Media",

  // Footer & Newsletter
  "L'Arborescence": "Navigation",
  "Ressources": "Resources",
  "Bulletin Mensuel": "Monthly Newsletter",
  "Inscrivez-vous à notre revue d'actualités et d'analyses stratégiques.": "Subscribe to our news and strategic analysis journal.",
  "revue@entreprise.com": "journal@company.com",
  "S'abonner": "Subscribe",
  "Mentions Légales": "Legal Notice",
  "Politique de Confidentialité": "Privacy Policy",
  "Montréal - Zurich - Dubaï - Singapour": "Montreal - Zurich - Dubai - Singapore",
  "Cabinet premium d'ingénierie éducative, d'expertise globale et de conseils en stratégie organisationnelle. Présent sur 4 places financières et industrielles mondiales.": "Premium educational engineering, global expertise, and organizational strategy consulting firm. Present in 4 global financial and industrial hubs.",
  "© 2026 AFECEN Group Inc. Tous droits réservés.": "© 2026 AFECEN Group Inc. All rights reserved.",
  "&copy; 2026 AFECEN Group Inc. Tous droits réservés.": "© 2026 AFECEN Group Inc. All rights reserved.",
  "Revenir en haut de la page": "Back to top of page",
  "Revenir en haut": "Back to top",

  // Page Titles
  "AFECEN | Agence de Formation, Expertise et Conseils aux Entreprises": "AFECEN | Agency for Training, Expertise and Business Consulting",
  "À propos de nous | AFECEN": "About Us | AFECEN",
  "Nos Expertises & Services | AFECEN": "Our Expertise & Services | AFECEN",
  "Nos Services | AFECEN": "Our Services | AFECEN",
  "Nos Projets & Réalisations | AFECEN": "Our Projects & Case Studies | AFECEN",
  "Nos Réalisations & Études de Cas | AFECEN": "Our Projects & Case Studies | AFECEN",
  "Publications & Rapports | AFECEN": "Publications & Reports | AFECEN",
  "Nos Publications & Livres Blancs | AFECEN": "Our Publications & White Papers | AFECEN",
  "Actualités & Communiqués | AFECEN": "News & Press Releases | AFECEN",
  "Actualités & Presse | AFECEN": "News & Press | AFECEN",
  "Formations Professionnelles | AFECEN": "Professional Training | AFECEN",
  "Catalogue de Formations Professionnelles | AFECEN": "Professional Training Catalogue | AFECEN",
  "Contactez nos équipes d'experts | AFECEN": "Contact Our Expert Teams | AFECEN",
  "Contactez AFECEN | Bureaux Internationaux": "Contact AFECEN | International Offices",
  "Insights stratégiques | AFECEN": "Strategic Insights | AFECEN",

  // Geographic Hubs & Option labels
  "Montréal": "Montreal",
  "Zurich": "Zurich",
  "Dubaï": "Dubai",
  "Singapour": "Singapore",
  "Montréal (Siège)": "Montreal (Headquarters)",
  "Veuillez choisir un bureau": "Please select an office",

  // Publications Success Message details
  "Le document PDF a été transmis à l'adresse": "The PDF document has been sent to the address",
  "Merci de consulter votre boîte de réception.": "Please check your inbox.",
  "Le document PDF a été transmis à l'adresse <strong id=\"pub-modal-sent-email\"></strong>. Merci de consulter votre boîte de réception.": "The PDF document has been sent to <strong id=\"pub-modal-sent-email\"></strong>. Please check your inbox.",

  // Multi-line Services Paragraphs with HTML
  "<strong>Nos axes d'intervention :</strong><br> • Audit des compétences internes et conception de référentiels d'apprentissage.<br> • Élaboration de cursus de haut niveau en présentiel, distanciel ou hybride.<br> • Partenariats universitaires internationaux pour la co-validation de crédits certifiants.<br> • Accompagnement dans l'évaluation d'impact des plans de formation d'entreprise.": "<strong>Our key areas of intervention:</strong><br> • Internal skills audit and development of learning frameworks.<br> • Creation of high-level curricula delivered in-person, remotely, or hybrid.<br> • International university partnerships for co-validation of certificate credits.<br> • Guidance in assessing the business impact of corporate training plans.",
  "<strong>Nos axes d'intervention :</strong><br> • Diagnostics de positionnement concurrentiel et d'opportunités de marchés.<br> • Accompagnement à l'internationalisation et à l'implantation en Amérique du Nord (Montréal) et Europe (Zurich).<br> • Modélisation de plans d'affaires et cadrage stratégique lors de fusions-acquisitions.<br> • Formulation de stratégies d'ancrage territorial et de conquête de nouveaux segments de clientèle.": "<strong>Our key areas of intervention:</strong><br> • Competitive positioning diagnostics and market opportunity assessments.<br> • Support for international expansion and establishment in North America (Montreal) and Europe (Zurich).<br> • Business plan modeling and strategic framing during mergers and acquisitions.<br> • Formulation of market penetration strategies and acquisition of new customer segments.",
  "<strong>Nos axes d'intervention :</strong><br> • Audits complets de processus industriels et administratifs (Lean Six Sigma).<br> • Conduite du changement et gouvernance de projets technologiques d'envergure.<br> • Alignement des systèmes d'information aux impératifs d'efficacité inter-bureaux.<br> • Optimisation de la supply chain et intégration de boucles logistiques éco-responsables.": "<strong>Our key areas of intervention:</strong><br> • Comprehensive audits of industrial and administrative processes (Lean Six Sigma).<br> • Change management and governance of major technology initiatives.<br> • Alignment of information systems with cross-office operational efficiency.<br> • Supply chain optimization and integration of eco-responsible logistics loops.",

  // Multi-line Formations Meta Details
  "<strong>Durée :</strong> 5 jours (35 heures)<br> <strong>Public :</strong> Cadres Dirigeants & VP<br> <strong>Lieu :</strong> Montréal / En distanciel": "<strong>Duration:</strong> 5 days (35 hours)<br> <strong>Audience:</strong> Senior Executives & VPs<br> <strong>Location:</strong> Montreal / Remote",
  "<strong>Durée :</strong> 10 jours (70 heures)<br> <strong>Public :</strong> Ingénieurs, Chefs de Projet<br> <strong>Lieu :</strong> Zurich / Singapour / Hybride": "<strong>Duration:</strong> 10 days (70 hours)<br> <strong>Audience:</strong> Engineers, Project Managers<br> <strong>Location:</strong> Zurich / Singapore / Hybrid",
  "<strong>Durée :</strong> 3 jours (21 heures)<br> <strong>Public :</strong> Managers Senior, Repreneurs<br> <strong>Lieu :</strong> Dubaï / En distanciel": "<strong>Duration:</strong> 3 days (21 hours)<br> <strong>Audience:</strong> Senior Managers, Business Acquirers<br> <strong>Location:</strong> Dubai / Remote",

  // UI Accessibility & Action labels
  "Changer de langue / Switch language": "Change language / Passer en Français",
  "Changer la langue / Change language": "Change language / Passer en Français",
  "Passer en Français": "Passer en Français",
  "Switch to English": "Switch to English",
  "Ouvrir le menu de navigation": "Open navigation menu",
  "Fermer le menu de navigation": "Close navigation menu",
  "Sélection de la langue / Language selection": "Language selection / Sélection de la langue",
  "Adresse e-mail pour le bulletin": "Email address for newsletter",
  "Adresse E-mail Professionnelle *": "Work Email Address *",
  "Localisation AFECEN Montréal, Crescent Street": "AFECEN Montreal Location, Crescent Street",
  "Localisation des bureaux d'AFECEN à Montréal": "AFECEN Montreal Office Location",

  // Home page extra strings (HTML tags & addresses)
  "Créée en 2020 et rachetée en 2025 par un consortium de jeunes entrepreneurs européens et américains, l'AFECEN fait l'objet d'une dynamique d'expansion sans précédent. Notre ancrage stratégique à <strong>Montréal, Zurich, Dubaï et Singapour</strong> nous permet d'accompagner des clients internationaux avec une vision globale et des solutions adaptées aux spécificités occidentales et orientales.": "Founded in 2020 and acquired in 2025 by a consortium of young European and American entrepreneurs, AFECEN is experiencing unprecedented expansion. Our strategic presence in <strong>Montreal, Zurich, Dubai, and Singapore</strong> enables us to support international clients with a global perspective and tailored solutions.",
  "Fret-Tech Corporation, 2025": "Fret-Tech Corporation, 2025",
  "Euro-Logistics Group, 2026": "Euro-Logistics Group, 2026",
  "Bank of Emirates, Dubaï": "Bank of Emirates, Dubai",
  "1411 rue Crescent, Montréal, QC, H3G 2B2, Canada": "1411 Crescent Street, Montreal, QC, H3G 2B2, Canada",
  "• <strong>Zurich :</strong> Bahnhofstrasse 100, 8001 Zurich, Suisse <br> • <strong>Dubaï :</strong> Marina Plaza, Dubai Marina, Dubaï, ÉAU <br> • <strong>Singapour :</strong> Marina Bay Sands Office, Singapour 018956": "• <strong>Zurich:</strong> Bahnhofstrasse 100, 8001 Zurich, Switzerland <br> • <strong>Dubai:</strong> Marina Plaza, Dubai Marina, Dubai, UAE <br> • <strong>Singapore:</strong> Marina Bay Sands Office, Singapore 018956",

  // Contact Subpage Labels & Coordinates (with child span/strong/a)
  "Nom complet / Raison Sociale <span style=\"color: var(--color-secondary-dark);\">*</span>": "Full Name / Corporate Entity <span style=\"color: var(--color-secondary-dark);\">*</span>",
  "Adresse e-mail corporative <span style=\"color: var(--color-secondary-dark);\">*</span>": "Corporate Email Address <span style=\"color: var(--color-secondary-dark);\">*</span>",
  "Antenne AFECEN souhaitée <span style=\"color: var(--color-secondary-dark);\">*</span>": "Desired AFECEN Office <span style=\"color: var(--color-secondary-dark);\">*</span>",
  "Description de vos enjeux stratégiques <span style=\"color: var(--color-secondary-dark);\">*</span>": "Description of Your Strategic Challenges <span style=\"color: var(--color-secondary-dark);\">*</span>",
  "<strong>Adresse e-mail unique :</strong> <a href=\"mailto:contact@afecen.com\" style=\"color: var(--color-secondary-light); text-decoration: underline;\">contact@afecen.com</a>": "<strong>Single Email Address:</strong> <a href=\"mailto:contact@afecen.com\" style=\"color: var(--color-secondary-light); text-decoration: underline;\">contact@afecen.com</a>",

  // Aria-labels across sections
  "AFECEN Accueil": "AFECEN Home",
  "Bannière d'accueil": "Home banner",
  "Bannière À propos": "About banner",
  "Bannière Nos Services": "Services banner",
  "Bannière Nos Projets": "Projects banner",
  "Bannière Publications": "Publications banner",
  "Bannière Actualités": "News banner",
  "Bannière Formations": "Training banner",
  "Bannière Contact": "Contact banner",
  "Bannière Insights": "Insights banner",
  "Détail des expertises": "Expertise details",
  "Nos interventions": "Our engagements",
  "Publications de recherche": "Research publications",
  "Dernières nouvelles": "Latest news",
  "Notre catalogue": "Our catalog",
  "Analyses de fond": "In-depth analysis",
  "X (anciennement Twitter)": "X (formerly Twitter)",
  "X (anciennement Twitter) AFECEN": "AFECEN on X (formerly Twitter)",
  "Instagram AFECEN": "AFECEN on Instagram",
  "LinkedIn AFECEN": "AFECEN on LinkedIn"
};

// Normalized Dictionary for Robust Whitespace & Entity-Insensitive Matching
function cleanString(str) {
  if (!str) return '';
  return str
    .replace(/&amp;/g, '&')
    .replace(/<br\s*\/?>/gi, '<br>')
    .replace(/\s+/g, ' ')
    .trim();
}

const NORMALIZED_FR_TO_EN = new Map();
const NORMALIZED_EN_TO_FR = new Map();

for (const [frKey, enVal] of Object.entries(TRANSLATION_DICT)) {
  const normFr = cleanString(frKey);
  const normEn = cleanString(enVal);
  NORMALIZED_FR_TO_EN.set(normFr, enVal);
  NORMALIZED_EN_TO_FR.set(normEn, frKey);
}

/**
 * Lightweight bilingual toast notification (replaces native browser alert)
 */
window.showAfecenToast = function(frMessage, enMessage) {
  const isEn = localStorage.getItem('afecen-lang') === 'en';
  const text = isEn && enMessage ? enMessage : frMessage;

  let toast = document.getElementById('afecen-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'afecen-toast';
    toast.setAttribute('role', 'status');
    toast.style.cssText = [
      'position: fixed',
      'bottom: 24px',
      'left: 50%',
      'transform: translateX(-50%) translateY(20px)',
      'background: #0A0F1D',
      'color: #FFFFFF',
      'border: 1px solid #DFBA6B',
      'padding: 12px 22px',
      'border-radius: 10px',
      'font-size: 0.9rem',
      'font-weight: 500',
      'box-shadow: 0 12px 32px rgba(0, 0, 0, 0.28)',
      'z-index: 10001',
      'opacity: 0',
      'transition: opacity 0.25s ease, transform 0.25s ease',
      'max-width: 90vw',
      'text-align: center'
    ].join(';');
    document.body.appendChild(toast);
  }

  toast.textContent = text;
  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });

  clearTimeout(toast._hideTimer);
  toast._hideTimer = setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
  }, 4000);
};

/**
 * Robust Data-Attribute-Driven Translation Management System
 * Scans DOM once in pristine French state and records both FR and EN values
 * in data attributes: data-fr-content / data-en-content, data-fr-placeholder / data-en-placeholder, etc.
 * This guarantees 100% stable, reversible, and instantaneous language switching.
 */
function indexTranslatableElements() {
  // Document Title
  if (!document.documentElement.hasAttribute('data-fr-title')) {
    document.documentElement.setAttribute('data-fr-title', document.title);
    const cleanedTitle = cleanString(document.title);
    if (NORMALIZED_FR_TO_EN.has(cleanedTitle)) {
      document.documentElement.setAttribute('data-en-title', NORMALIZED_FR_TO_EN.get(cleanedTitle));
    }
  }

  // 1. Input & Textarea Placeholders
  document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(input => {
    if (input.hasAttribute('data-fr-placeholder')) return;
    const cleaned = cleanString(input.placeholder);
    if (NORMALIZED_FR_TO_EN.has(cleaned)) {
      input.setAttribute('data-fr-placeholder', input.placeholder);
      input.setAttribute('data-en-placeholder', NORMALIZED_FR_TO_EN.get(cleaned));
    }
  });

  // 2. Select Options
  document.querySelectorAll('select option').forEach(opt => {
    if (opt.hasAttribute('data-fr-text')) return;
    const cleaned = cleanString(opt.textContent);
    if (NORMALIZED_FR_TO_EN.has(cleaned)) {
      opt.setAttribute('data-fr-text', opt.textContent.trim());
      opt.setAttribute('data-en-text', NORMALIZED_FR_TO_EN.get(cleaned));
    }
  });

  // 3. Elements with Title and Aria-label
  document.querySelectorAll('[title], [aria-label]').forEach(el => {
    if (el.closest('.lang-switcher-floating') || el.closest('.lang-switcher-header') || el.closest('.lang-switcher')) return;

    if (el.title && !el.hasAttribute('data-fr-title')) {
      const cleaned = cleanString(el.title);
      if (NORMALIZED_FR_TO_EN.has(cleaned)) {
        el.setAttribute('data-fr-title', el.title);
        el.setAttribute('data-en-title', NORMALIZED_FR_TO_EN.get(cleaned));
      }
    }

    const aria = el.getAttribute('aria-label');
    if (aria && !el.hasAttribute('data-fr-aria')) {
      const cleaned = cleanString(aria);
      if (NORMALIZED_FR_TO_EN.has(cleaned)) {
        el.setAttribute('data-fr-aria', aria);
        el.setAttribute('data-en-aria', NORMALIZED_FR_TO_EN.get(cleaned));
      }
    }
  });

  // 4. HTML Text Elements (including leaf/formatted divs such as badges and formation metadata)
  const targetSelectors = [
    'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'span', 'a', 'button', 'label', 'li', 'strong', 'b', 'i', 'div',
    '.section-subtitle', '.section-title', '.stat-label', '.team-role', '.team-bio', '.service-title',
    '.service-description', '.project-category', '.project-title', '.project-desc',
    '.project-meta', '.testimonial-quote', '.testimonial-author', '.testimonial-role',
    '.faq-content-inner', '.bento-card-title', '.bento-card-text', '.breadcrumbs a',
    '.breadcrumbs span', '.pub-row-title', '.pub-row-summary', '.pub-author', '.pub-tag',
    '.pub-date', '.pub-modal-title', '.pub-modal-subtitle', '.pub-modal-doc-label',
    '.pub-modal-doc-title', '.pub-modal-success-title', '.pub-modal-success-desc',
    '.pub-modal-privacy span', '.news-date', '.news-title', '.news-summary',
    '.filter-btn', '.pub-filter-btn', '.form-label', '.about-text'
  ];

  const matched = document.querySelectorAll(targetSelectors.join(', '));
  matched.forEach(el => {
    if (el.closest('script') || el.closest('style') || el.closest('svg') ||
        el.closest('.lang-switcher-floating') || el.closest('.lang-switcher-header') || el.closest('.lang-switcher')) {
      return;
    }
    if (el.parentElement && el.parentElement.closest('[data-fr-content]')) return;
    if (el.hasAttribute('data-fr-content') || el.hasAttribute('data-fr-text')) return;

    // Check innerHTML first (handles formatting like <strong>, <br>, <span>)
    const cleanedInner = cleanString(el.innerHTML);
    if (NORMALIZED_FR_TO_EN.has(cleanedInner)) {
      el.setAttribute('data-fr-content', el.innerHTML);
      el.setAttribute('data-en-content', NORMALIZED_FR_TO_EN.get(cleanedInner));
      return;
    }

    // Check textContent if element has no child element tags
    if (el.children.length === 0) {
      const cleanedText = cleanString(el.textContent);
      if (NORMALIZED_FR_TO_EN.has(cleanedText)) {
        el.setAttribute('data-fr-text', el.textContent.trim());
        el.setAttribute('data-en-text', NORMALIZED_FR_TO_EN.get(cleanedText));
      }
    }
  });

  // 5. Deep text-node traversal for mixed nodes not caught above
  indexDeepTextNodes(document.body);
}

function indexDeepTextNodes(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    const text = cleanString(node.textContent);
    if (text && NORMALIZED_FR_TO_EN.has(text)) {
      const parent = node.parentElement;
      if (parent && 
          !parent.closest('script') && 
          !parent.closest('style') && 
          !parent.closest('svg') &&
          !parent.closest('.lang-switcher-floating') && 
          !parent.closest('.lang-switcher-header') &&
          !parent.closest('.lang-switcher') &&
          !parent.hasAttribute('data-fr-content') &&
          !parent.hasAttribute('data-fr-text')) {
        
        if (parent.childNodes.length === 1) {
          parent.setAttribute('data-fr-text', node.textContent.trim());
          parent.setAttribute('data-en-text', NORMALIZED_FR_TO_EN.get(text));
        }
      }
    }
  } else {
    if (node.nodeName !== 'SCRIPT' && 
        node.nodeName !== 'STYLE' && 
        node.nodeName !== 'SVG' && 
        (!node.classList || (!node.classList.contains('lang-switcher-floating') && !node.classList.contains('lang-switcher-header') && !node.classList.contains('lang-switcher')))) {
      for (let i = 0; i < node.childNodes.length; i++) {
        indexDeepTextNodes(node.childNodes[i]);
      }
    }
  }
}

/**
 * Apply the requested language systematically across all indexed nodes
 */
function applyLanguage(lang) {
  document.documentElement.lang = lang;
  document.body.setAttribute('data-site-lang', lang);

  if (lang === 'en') {
    // 1. Swap HTML contents
    document.querySelectorAll('[data-en-content]').forEach(el => {
      el.innerHTML = el.getAttribute('data-en-content');
    });

    // 2. Swap text contents
    document.querySelectorAll('[data-en-text]').forEach(el => {
      el.textContent = el.getAttribute('data-en-text');
    });

    // 3. Swap input placeholders
    document.querySelectorAll('[data-en-placeholder]').forEach(el => {
      el.placeholder = el.getAttribute('data-en-placeholder');
    });

    // 4. Swap titles & aria labels
    document.querySelectorAll('[data-en-title]').forEach(el => {
      if (el !== document.documentElement) {
        el.title = el.getAttribute('data-en-title');
      }
    });

    document.querySelectorAll('[data-en-aria]').forEach(el => {
      el.setAttribute('aria-label', el.getAttribute('data-en-aria'));
    });

    // Document Title
    if (document.documentElement.hasAttribute('data-en-title')) {
      document.title = document.documentElement.getAttribute('data-en-title');
    }
  } else {
    // 1. Restore French HTML contents
    document.querySelectorAll('[data-fr-content]').forEach(el => {
      el.innerHTML = el.getAttribute('data-fr-content');
    });

    // 2. Restore French text contents
    document.querySelectorAll('[data-fr-text]').forEach(el => {
      el.textContent = el.getAttribute('data-fr-text');
    });

    // 3. Restore input placeholders
    document.querySelectorAll('[data-fr-placeholder]').forEach(el => {
      el.placeholder = el.getAttribute('data-fr-placeholder');
    });

    // 4. Restore titles & aria labels
    document.querySelectorAll('[data-fr-title]').forEach(el => {
      if (el !== document.documentElement) {
        el.title = el.getAttribute('data-fr-title');
      }
    });

    document.querySelectorAll('[data-fr-aria]').forEach(el => {
      el.setAttribute('aria-label', el.getAttribute('data-fr-aria'));
    });

    // Document Title
    if (document.documentElement.hasAttribute('data-fr-title')) {
      document.title = document.documentElement.getAttribute('data-fr-title');
    }
  }

  // Update all switcher buttons in the DOM
  updateSwitcherUI(lang);

  // Recalculate any open FAQ accordion height
  if (window.recalculateFaqHeights) {
    window.recalculateFaqHeights();
  }
}

/**
 * Language switch handler: saves choice, updates UI, and applies content
 */
function switchLanguage(lang) {
  if (lang !== 'fr' && lang !== 'en') return;
  localStorage.setItem('afecen-lang', lang);
  applyLanguage(lang);
}

/**
 * Synchronize all language switcher button active states
 */
function updateSwitcherUI(lang) {
  document.querySelectorAll('[data-lang]').forEach(btn => {
    const btnLang = btn.getAttribute('data-lang');
    if (btnLang === lang) {
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
    } else {
      btn.classList.remove('active');
      btn.setAttribute('aria-pressed', 'false');
    }
  });
}

/**
 * Initialize Language Switcher Component & Indexing
 */
function initLanguageSwitcher() {
  // 1. Ensure switcher components exist in Header and Floating positions
  injectHeaderSwitcher();
  injectFloatingSwitcher();

  // 2. Index all translatable DOM nodes in pristine French
  indexTranslatableElements();

  // 3. Retrieve saved preference or default to 'fr'
  const savedLang = localStorage.getItem('afecen-lang') || 'fr';
  
  // 4. Update UI buttons
  updateSwitcherUI(savedLang);

  // 5. Apply English if selected
  if (savedLang === 'en') {
    applyLanguage('en');
  }

  // 6. Cross-tab synchronization
  window.addEventListener('storage', (e) => {
    if (e.key === 'afecen-lang' && (e.newValue === 'fr' || e.newValue === 'en')) {
      applyLanguage(e.newValue);
    }
  });
}

// Global click delegation for language switcher buttons
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-lang]');
  if (btn) {
    e.preventDefault();
    const lang = btn.getAttribute('data-lang');
    switchLanguage(lang);
  }
});

function injectHeaderSwitcher() {
  const headerContainer = document.querySelector('.header-container');
  if (!headerContainer) return;

  // Check if header switcher already exists
  if (document.querySelector('.lang-switcher-header')) return;

  const switcher = document.createElement('div');
  switcher.className = 'lang-switcher-header';
  switcher.setAttribute('role', 'group');
  switcher.setAttribute('aria-label', 'Changer de langue / Switch language');
  switcher.innerHTML = `
    <button type="button" class="lang-btn active" data-lang="fr" aria-label="Passer en Français" title="Français">FR</button>
    <span class="lang-divider" aria-hidden="true">|</span>
    <button type="button" class="lang-btn" data-lang="en" aria-label="Switch to English" title="English">EN</button>
  `;

  // Insert before the burger menu or at the end of header-container
  const burger = headerContainer.querySelector('.burger');
  if (burger) {
    burger.parentNode.insertBefore(switcher, burger);
  } else {
    headerContainer.appendChild(switcher);
  }
}

function injectFloatingSwitcher() {
  if (document.querySelector('.lang-switcher-floating')) return;

  const div = document.createElement('div');
  div.className = 'lang-switcher-floating';
  div.setAttribute('id', 'floating-lang-switcher');
  div.setAttribute('role', 'group');
  div.setAttribute('aria-label', 'Changer la langue / Switch language');
  div.innerHTML = `
    <button type="button" class="lang-btn active" data-lang="fr" title="Français" aria-label="Passer en Français">FR</button>
    <button type="button" class="lang-btn" data-lang="en" title="English" aria-label="Switch to English">EN</button>
  `;
  document.body.appendChild(div);
}

// Execute only after all dictionaries and helper functions are initialized
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

