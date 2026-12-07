/* All the text of the site. Change a sentence here and every place that shows it follows. */

export const EMAIL = 'contact@adamsirri.com';

export const OFFERS = [
  { to: 'w-immo', title: 'Des agents branchés sur vos outils', text: "Vos équipes leur confient une tâche depuis WhatsApp, et l'agent l'exécute dans votre CRM.", link: 'Agents pour agences immobilières' },
  { to: 'w-hcp', title: 'Des assistants qui répondent à partir de vos documents', text: 'Statistiques, catalogue, qualité des données : la réponse vient de vos sources, calcul compris.', link: "Assistant sur les statistiques de l'HCP" },
  { to: 'w-osint', title: 'Des recherches en sources ouvertes, recoupées', text: "L'IA cherche dans les sources publiques, recoupe chaque fait et le cite, en respectant la vie privée.", link: "Outil d'OSINT pour journalistes" },
  { to: 'w-mail', title: 'Vos mails et réclamations lus, résumés et réunis', text: "L'IA classe chaque mail, le résume, explique ce que le client attend et remplit un seul tableau de bord.", link: 'Processus mails et réclamations' },
  { to: 'w-ca', title: 'Des pipelines et des tableaux de bord fiables', text: 'Vos données arrivent chaque jour, contrôlées, avec une alerte quand un volume baisse.', link: 'Assistant qualité des données, Crédit Agricole' },
  { to: 'w-odoo', title: 'Un ERP architecturé selon vos besoins métier', text: "J'analyse vos métiers, je choisis et configure les modules Odoo qu'il vous faut, puis je les relie entre eux et à l'IA.", link: 'ERP Odoo' }
];

export const CONSOLE = [
  ['09:41', 'WhatsApp', "Fiche de l'appartement 308 Hills envoyée à l'agent"],
  ['09:42', 'HCP', 'Taux de chômage à Fès calculé'],
  ['09:43', 'Boutique', 'Théière en argent proposée au client'],
  ['09:44', 'Alerte', 'Domaine B sous son propre historique', true],
  ['09:45', 'Mail', 'Réclamation résumée et ajoutée au tableau de bord'],
  ['09:46', 'Odoo', 'Opportunité Hôtel Atlas créée, devis préparé']
];

/* group: "processus" = offers shown as business processes, "travaux" = past work. */
export const WORKS = [
  {
    "id": "w-mail",
    "group": "processus",
    "title": "Mails et réclamations : lus, résumés, sur un seul tableau de bord",
    "meta": "Offre · processus métier",
    "paras": [
      "Une IA lit chaque mail entrant et reconnaît une réclamation, une question ou une demande commerciale. Elle la résume en une ligne et explique ce que le client attend, avec l'action à mener.",
      "Tout arrive sur le même tableau de bord, trié par priorité, pour que votre équipe traite d'abord ce qui compte au lieu de trier sa boîte de réception."
    ],
    "tags": [
      "LLM",
      "Boîte mail",
      "Classification",
      "Résumé",
      "Tableau de bord"
    ],
    "demo": {
      "name": "mail",
      "className": "d-mail",
      "label": "Démonstration : quatre mails arrivent, l'IA les classe en réclamation, question ou vente, les résume, et le tableau de bord se remplit avec les réclamations triées par priorité.",
      "ex": "Exemple"
    }
  },
  {
    "id": "w-odoo",
    "group": "processus",
    "title": "Votre ERP Odoo, architecturé selon vos métiers",
    "meta": "Offre · ERP et CRM",
    "paras": [
      "Je pars de la façon dont votre entreprise travaille, ventes, achats, stock, facturation, équipes, pour choisir les modules Odoo utiles, les configurer et les relier entre eux. Vous équipez l'entreprise d'un seul outil au lieu de cinq.",
      "Ensuite j'y branche l'IA : une demande de devis reçue par mail devient une opportunité dans le CRM, liée au bon client, avec un devis préparé que votre commercial n'a plus qu'à vérifier."
    ],
    "tags": [
      "Odoo",
      "ERP",
      "CRM",
      "Architecture",
      "Agent IA",
      "MCP"
    ],
    "demo": {
      "name": "odoo",
      "className": "d-odoo",
      "label": "Démonstration : dans un ERP Odoo avec les modules CRM, Ventes, Stock et Facturation, un mail de demande de devis arrive, l'IA crée l'opportunité Hôtel Atlas, la qualifie, vérifie le stock puis la passe en proposition avec un devis à vérifier.",
      "ex": "Exemple"
    }
  },
  {
    "id": "w-immo",
    "themes": ["agents"],
    "group": "travaux",
    "title": "Agents IA pour agences immobilières",
    "meta": "Freelance · 2024 à 2026",
    "paras": [
      "Des agents IA connectés au CRM d'agences immobilières. Les agents immobiliers les pilotent depuis WhatsApp et leur délèguent des tâches qu'ils faisaient auparavant à la main.",
      "J'ai écrit le serveur MCP qui expose toutes les actions du CRM sous forme d'outils appelés via ses API, la couche sécurisée qui stocke les identifiants de chaque agent immobilier et exécute les appels authentifiés, et un agent personnalisé pour chaque utilisateur, avec sa mémoire et son contexte."
    ],
    "tags": [
      "MCP",
      "Tool calling",
      "Python",
      "Node.js",
      "WhatsApp",
      "Architecture orientée services"
    ],
    "demo": {
      "name": "immo",
      "className": "d-immo",
      "label": "Démonstration : un agent immobilier demande sur WhatsApp l'appartement 308 Hills, l'IA appelle le CRM via le serveur MCP et la couche sécurisée, puis lui renvoie les détails de l'appartement.",
      "ex": "Exemple"
    }
  },
  {
    "id": "w-ca",
    "themes": ["assistants", "data"],
    "group": "travaux",
    "title": "Assistant IA sur la qualité des données",
    "meta": "Crédit Agricole · stage 2026",
    "paras": [
      "J'ai conçu de bout en bout un assistant à base de LLM qui répond aux questions des agents sur la qualité des données. Ce n'est pas un RAG : les KPI sont donnés au modèle dans son contexte.",
      "Ces KPI viennent des pipelines que j'ai construits. Ils chargent environ 48 millions de lignes par jour dans un data lake Azure (ADLS), puis des notebooks Databricks / Spark en tirent les KPI de volume, de complétude et de régularité des arrivées. Une alerte se déclenche quand le volume d'un domaine baisse par rapport à son propre historique, et un tableau de bord Power BI sert à superviser l'ingestion."
    ],
    "tags": [
      "Azure",
      "ADLS",
      "Databricks",
      "Spark",
      "Delta",
      "Power BI",
      "LLM"
    ],
    "demo": {
      "name": "ca",
      "className": "d-ca",
      "label": "Démonstration : les données arrivent dans le data lake, le volume d'un domaine passe sous son historique, une alerte se déclenche et l'assistant explique pourquoi à partir des KPI.",
      "ex": "Exemple"
    }
  },
  {
    "id": "w-nomen",
    "themes": ["assistants"],
    "group": "travaux",
    "title": "Classification des emplois selon une nomenclature",
    "meta": "Haut Commissariat au Plan · stage 2026",
    "paras": [
      "Pour classer un type d'emploi, un RAG extrait les 10 candidats les plus proches depuis la nomenclature stockée dans un fichier JSON, puis un reranker BGE retient le plus compatible."
    ],
    "tags": [
      "RAG",
      "BGE reranker",
      "Python"
    ],
    "demo": {
      "name": "nomen",
      "className": "d-nomen",
      "label": "Démonstration : un emploi est saisi, le RAG remonte 10 candidats de la nomenclature, puis le reranker BGE les réordonne et retient Coursier.",
      "ex": "Exemple"
    }
  },
  {
    "id": "w-hcp",
    "themes": ["assistants"],
    "group": "travaux",
    "title": "Assistant IA sur les statistiques de l'HCP",
    "meta": "Haut Commissariat au Plan · stage 2026",
    "paras": [
      "Un assistant basé sur un LLM local avec une architecture RAG : on lui demande par exemple le chômage dans une ville, il retrouve les documents de l'HCP qui en parlent, en fait la synthèse et calcule le résultat à partir de leur contenu.",
      "Il fait partie d'une application web et mobile que j'ai développée entièrement : backend en C avec PostgreSQL, microservices conteneurisés avec Docker et communiquant en gRPC."
    ],
    "tags": [
      "C",
      "PostgreSQL",
      "Docker",
      "gRPC",
      "Microservices",
      "LLM local",
      "RAG"
    ],
    "demo": {
      "name": "hcp",
      "className": "d-hcp",
      "label": "Démonstration : on demande le taux de chômage à Fès, le RAG retrouve l'enquête emploi, et le LLM local répond avec le calcul, pendant que les microservices échangent en gRPC.",
      "ex": "Exemple"
    }
  },
  {
    "id": "w-osint",
    "themes": ["agents"],
    "group": "travaux",
    "title": "Outil d'OSINT pour journalistes",
    "meta": "Projet · Python et LLM",
    "paras": [
      "On lui donne un nom et un contexte, il reconstitue le parcours public de la personne sous forme de graphe. L'IA planifie les recherches, les lance sur SearXNG ou Bright Data, interroge les sources officielles comme Légifrance, Pappers, la HATVP et les PDF publics, trie les résultats et en extrait les faits.",
      "Chaque lien est recoupé : confirmé par plusieurs sources, source unique ou contradictoire. La déontologie est dans le code : uniquement des faits d'intérêt public, jamais d'adresse, de téléphone ni de proches, et les sites de courtiers de données sont bloqués. Le modèle tourne en local avec Ollama ou via Claude, et une mémoire évite de reposer deux fois la même requête."
    ],
    "tags": [
      "Python",
      "OSINT",
      "SearXNG",
      "Bright Data",
      "Ollama",
      "Claude",
      "Graphe"
    ],
    "demo": {
      "name": "osint",
      "className": "d-osint",
      "label": "Démonstration : pour une personne fictive, l'outil lance des recherches dans Pappers, Légifrance et des PDF publics, puis le graphe du parcours se construit avec des liens confirmés, à source unique ou contradictoires.",
      "ex": "Exemple · personne fictive"
    }
  },
  {
    "id": "w-study",
    "themes": ["assistants"],
    "group": "travaux",
    "title": "Plateforme d'aide aux études par l'IA",
    "meta": "Projet académique",
    "paras": [
      "Une plateforme qui regroupe les dossiers de cours des étudiants pour les aider dans leurs études. L'agent répond directement quand il le peut, et n'appelle le RAG via MCP que quand la question porte sur les cours."
    ],
    "tags": [
      "RAG",
      "MCP",
      "Node.js",
      "Spring Boot",
      "Architecture orientée services"
    ],
    "demo": {
      "name": "study",
      "className": "d-study",
      "label": "Démonstration : une question générale reçoit une réponse directe, une question sur le cours déclenche un appel au RAG via MCP qui retrouve le bon chapitre.",
      "ex": "Exemple"
    }
  },
  {
    "id": "w-shop",
    "themes": ["agents"],
    "group": "travaux",
    "title": "Assistant d'achat en chat sur un site de vente",
    "meta": "Good Apps, startup · stage 2024",
    "paras": [
      "Avec l'équipe, nous avons construit un site web pour des vendeurs, en React.js avec un serveur Spring Boot, et un agent IA en chat : le client écrit ce qu'il veut, et l'agent l'aide à retrouver l'article dans le catalogue."
    ],
    "tags": [
      "React.js",
      "Spring Boot",
      "Agent IA",
      "Architecture en couches"
    ],
    "demo": {
      "name": "shop",
      "className": "d-shop",
      "label": "Démonstration : un client demande une théière à offrir pour moins de 30 €, l'agent cherche dans le catalogue et propose la Théière en argent.",
      "ex": "Exemple"
    }
  },
  {
    "id": "w-bank",
    "themes": ["data"],
    "group": "travaux",
    "title": "Pipeline d'avis sur les agences bancaires",
    "meta": "Projet académique",
    "paras": [
      "Un pipeline orchestré avec Apache Airflow et Docker : collecte des avis Google Maps des agences bancaires par scraping, structuration dans PostgreSQL avec dbt, nettoyage en Python, puis analyse de sentiment par NLP pour classer les avis de chaque agence en positifs ou négatifs."
    ],
    "tags": [
      "Airflow",
      "Docker",
      "Kafka",
      "PostgreSQL",
      "dbt",
      "Python",
      "NLP"
    ],
    "demo": {
      "name": "bank",
      "className": "d-bank",
      "label": "Démonstration : les tâches du DAG Airflow s'exécutent l'une après l'autre, puis chaque avis est classé positif ou négatif et un bilan s'affiche par agence.",
      "ex": "Exemple"
    }
  },
  {
    "id": "w-svm",
    "themes": ["data"],
    "group": "travaux",
    "title": "Classification de tumeurs du sein",
    "meta": "Projet académique",
    "paras": [
      "Un SVM à noyau non linéaire entraîné sur 500 échantillons de tumeurs du sein, bénignes et malignes, sur Databricks. Les hyperparamètres sont optimisés par grid search pour maximiser le rappel, qui atteint 0,93."
    ],
    "tags": [
      "SVM",
      "Grid search",
      "Databricks",
      "Python"
    ],
    "demo": {
      "name": "svm",
      "className": "d-svm",
      "label": "Démonstration : la frontière de décision du SVM change à chaque combinaison testée par la grid search, jusqu'à la meilleure, avec un rappel de 0,93.",
      "ex": "Points illustratifs"
    }
  }
];

export const THEMES = [
  ['agents', 'Agents IA'],
  ['assistants', 'Assistants et RAG'],
  ['data', 'Données et ML']
];

export const TIMELINE = [
  { when: '2026', who: 'Crédit Agricole', what: 'stage', text: 'Pipelines vers un data lake Azure, notebooks Databricks / Spark, alertes, tableau de bord Power BI et assistant IA pour les agents.' },
  { when: '2026', who: 'Haut Commissariat au Plan', what: 'stage', text: "Application de collecte de terrain avec assistant RAG, classification d'emplois par RAG et reranker BGE, RAG local sur les documents de l'HCP." },
  { when: '2025', who: 'Eval-Lab et Sciences Po Paris', what: 'étude sur les jeunes et les médias', text: "Enquêtes téléphoniques auprès d'étudiants, puis traitement des réponses sous Excel : moyenne, réponses dominantes et écart-type." },
  { when: '2024 à 2026', who: 'Ingénieur IA freelance', text: "Agents IA connectés au CRM d'agences immobilières, agents commerciaux avec base de connaissances, sites web en Node.js et Spring Boot." },
  { when: '2024', who: 'Good Apps', what: 'stage en startup', text: 'Site vendeur en React.js et Spring Boot avec un agent IA qui agit sur le site.' },
  { when: 'Formation', who: 'INSEA', text: "Grande école d'ingénieurs réputée pour son enseignement de la statistique." },
  { when: 'Expérience', who: 'Deloitte', what: 'ERP', text: 'Missions sur des projets ERP.' }
];

export const ENGAGEMENTS = [
  { title: "Ateliers sur l'IA à Sofia (OIF)", text: "J'ai animé des ateliers pour des lycéens sur le fonctionnement de l'IA, des concepts de base jusqu'au mécanisme des têtes d'attention.",
    photo: { src: '/sofia-atelier.jpg', alt: "Photo de groupe avec les lycéens de l'atelier sur l'IA, dans leur salle de classe à Sofia", w: 1200, h: 675 } },
  { title: "Assemblée des Jeunes pour l'Enfance (UNICEF Maroc)", text: "À l'UM6P, les jeunes participants ont proposé à l'État de nouvelles mesures innovantes pour la protection de l'enfance." }
];

export const ATTN_DEMO = {
  "name": "attn",
  "className": "d-attn",
  "label": "Illustration d'une tête d'attention : le mot il regarde surtout le mot chat.",
  "ex": "Une tête d'attention"
};
