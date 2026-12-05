window.donnees = window.donnees || {};

window.donnees.veille = {
  question: "Comment une entreprise peut-elle protéger ses données contre les ransomwares et les récupérer après une attaque ?",

  /* 0. rappel : qu'est-ce qu'une veille technologique ? */
  definition: "Une veille technologique, c'est surveiller régulièrement les nouveautés techniques d'un domaine (menaces, outils, normes), résumer l'information avec ses propres mots et en tirer un avis personnel. Ce n'est pas un dossier complet sur un sujet, mais un suivi dans le temps, avec des sources datées et fiables.",

  /* 1. mon dispositif de veille*/
  mots_cles: ["ransomware", "rançongiciel", "double extorsion", "sauvegarde immuable", "ANSSI", "CERT-FR"],
  frequence: "1 fois toutes les 2 semaines",
  debut: "novembre 2026",
  outils: [
    { nom: "Inoreader (CERT-FR, LeMagIT, Infosecurity,...)", usage: "est un flux RSS (fichier publié par un site qui rassemble ses dernières actualités, avec leurs titres, résumés et liens, pour les suivre dans un lecteur RSS sans visiter chaque site)" },
    { nom: "Google Alerts", usage: "Alertes par e-mail en français et en anglais (service gratuit qui envoie par e-mail des notifications lorsqu'un mot-clé ou une expression que l'on a choisis apparaît sur le Web)." },
    { nom : "Youtube", usage: "Des vidéos sur les rançongiciels (le monde, cnn, Micode,...)."}
  ],
  alertes: [
    "rançongiciel OR ransomware France",
    "\"attaque par rançongiciel\" (mairie OR hôpital OR entreprise OR PME)",
    "ANSSI rançongiciel",
    "\"CERT-FR\" rançongiciel",
    "ransomware \"double extorsion\"",
    "ransomware sauvegarde (immuable OR \"3-2-1\" OR restauration)",
    "ransomware ESXi OR VMware",
  ],

  /* 2. mes veilles, de la plus ancienne à la plus récente. */
  veilles: [
    { numero: 1,
      date: "2026-11-07",
      fiches: [
        { exemple: false,
          date_collecte: "2026-11-07", date_article: "2026-03-11",
          source: "ANSSI (cyber.gouv.fr)", fiabilite: "Source officielle (agence nationale de cybersécurité)",
          titre: "Panorama de la cybermenace 2025 : La France toujours sous la pression des cyber attaquants",
          url: "https://cyber.gouv.fr/actualites/panorama-de-la-cybermenace-2025/",
          resume: "Bilan annuel de l'ANSSI : 3 586 événements de sécurité traités en 2025 (−18 % par rapport à 2024, année des Jeux olympiques). Les secteurs les plus visés sont l'éducation et la recherche (34 %), les ministères et collectivités (24 %), la santé (10 %) et les télécoms (9 %). La cybercriminalité progresse, mais seulement 42 % des 460 fuites de données signalées sont avérées. Les équipements de bordure (pare-feu, VPN) restent des cibles privilégiées, d'où l'importance de la gestion des vulnérabilités.", },
        { exemple: false,
          date_collecte: "2026-11-07", date_article: "2026-03-11",
          source: "Infosecurity Magazine", fiabilite: "Presse spécialisée reconnue, qui reprend les données de l'ANSSI",
          titre: "France: National Cybersecurity Agency Reports Ransomware Attack Drop in 2025",
          url: "https://www.infosecurity-magazine.com/news/france-anssi-ransomware-attack/",
          resume: "D'après l'ANSSI, 128 attaques par rançongiciel ont été recensées en France en 2025, contre 141 en 2024. Les PME restent les premières victimes, mais la santé et l'éducation progressent le plus. Les groupes les plus présents sont Qilin (21 %), Akira (9 %) et LockBit (5 %). L'ANSSI explique la baisse en partie par les opérations de police comme Endgame et par la prévention des défenseurs, mais précise que la menace reste importante.", },
        { exemple: false,
          date_collecte: "2026-11-07", date_article: "2026-10-21",
          source: "Infosecurity Magazine (d'après l'avis conjoint CISA/FBI AA26-293A)", fiabilite: "Presse spécialisée reconnue, qui reprend un avis officiel des agences américaines, allemande et britannique",
          titre: "SafePay Has Compromised 600 Critical Infrastructure Victims Worldwide, CISA Warns",
          url: "https://www.infosecurity-magazine.com/news/safepay-compromised-critical/",
          resume: "Un avis conjoint de la CISA, du FBI et d'agences allemande et britannique indique que le groupe SafePay a touché au moins 600 organisations depuis août 2024. Il entre par des identifiants exposés, des attaques par force brute, le VPN ou des failles d'équipements en bordure de réseau, puis vole les données avant de chiffrer (double extorsion). Les agences recommandent : corriger les failles connues, MFA sur tous les comptes, sauvegardes hors ligne, chiffrées et immuables, testées régulièrement, et segmentation du réseau.", },
        { exemple: false,
          date_collecte: "2026-11-07", date_article: "2026-06-09",
          source: "Sophos", fiabilite: "Éditeur de sécurité, enquête indépendante (Vanson Bourne) commandée par Sophos, à croiser",
          titre: "L'état des ransomwares 2026",
          url: "https://assets.sophos.com/X24WTUEQ/at/b7c7h9w85346t7kpt8tf4qtk/sophos-state-ransomware-report-2026-fr.pdf",
          resume: "Enquête auprès de 2 158 responsables informatiques de 17 pays, tous victimes d'un ransomware. Les données sont chiffrées dans 56 % des attaques. Les causes principales sont les emails malveillants (26 %) et le phishing (24 %), devant les failles exploitées (18 %). 66 % des victimes chiffrées ont restauré leurs données avec leurs sauvegardes et 48 % ont payé la rançon. Le MFA était activé dans 97 % des attaques par identifiants volés : il ne suffit pas seul.", }
      ],
      synthese: {
        exemple: false,
        appris: "Les sources officielles (ANSSI, CISA/FBI) et les enquêtes convergent : les attaquants entrent surtout par les identifiants volés, le phishing et les équipements exposés (VPN, pare-feu), puis volent les données avant de chiffrer. En France, l'ANSSI note une légère baisse des rançongiciels en 2025 (128 contre 141 en 2024), mais la menace reste importante, surtout pour les PME.",
        reflexion: "Pour se protéger d'un ransomware, une entreprise doit faire attention au phishing, aux équipements de bordure et aux fuites de mots de passe ou d'identifiants, et former ses employés avec des campagnes de prévention. Mais rien n'est parfait et il y aura toujours des failles : il faut aussi se préparer à un scénario catastrophe et anticiper. Les attaquants visent les sauvegardes avant de chiffrer, donc il faut les protéger (hors ligne, chiffrées, immuables) et les tester pour pouvoir récupérer ses données : 66 % des victimes chiffrées ont pu restaurer ainsi. L'authentification multifacteur (MFA, un deuxième élément en plus du mot de passe) aide contre les identifiants volés, mais elle ne suffit pas seule : elle était activée dans 97 % des attaques par identifiants volés. Je retiens que les PME sont les premières victimes en France, et qu'il faut vérifier les chiffres : seules 42 % des fuites signalées étaient avérées.",
        surveiller: [
          "Les attaques visant les sauvegardes, les VPN et les équipements en bordure de réseau",
          "Les conséquences financières et humaines des rançongiciels pour les organisations",
          "Comment une PME peut se protéger avec peu de moyens",
          "Les groupes les plus actifs : Qilin, Akira, SafePay",
          "Le prochain panorama de l'ANSSI, pour comparer avec 2025"
        ]
      }
    },
    { numero: 2,
      date: "2026-11-21",
      fiches: [
        { exemple: false,
          date_collecte: "2026-11-27", date_article: "2026-08-10",
          source: "FBI, CISA, NSA et autres agences (avis AA26-222A, publié sur ic3.gov)", fiabilite: "Source officielle (agences gouvernementales américaines et sud-coréenne)",
          titre: "#StopRansomware: Gunra Ransomware",
          url: "https://www.ic3.gov/CSA/2026/260810.pdf",
          resume: "Avis sur Gunra, un ransomware vendu en location (RaaS = ransomware-as-a-service), qui vole les données puis les chiffre (double extorsion). Il entre surtout par des failles connues de pare-feu et de VPN exposés sur Internet. Les attaquants suppriment les copies instantanées Windows et, chez une victime, ont supprimé les sauvegardes du centre de données principal et du centre de secours. Les agences recommandent de corriger les failles des équipements exposés, de faire des sauvegardes hors ligne, immuables, dans un lieu séparé et testées, de segmenter le réseau, d'activer le MFA partout et de limiter les droits des comptes administrateur.", },
        { exemple: false,
          date_collecte: "2026-11-27", date_article: "2026-11-08",
          source: "Gridinsoft (d'après le rapport de l'équipe GERT de Kaspersky, publié sur Securelist le 6 novembre 2026)", fiabilite: "Blog d'un éditeur de sécurité qui reprend un rapport d'un autre éditeur, à croiser avec le rapport d'origine",
          titre: "How Ransomware Reached ESXi and Proxmox With Stolen Root Credentials",
          url: "https://blog.gridinsoft.com/esxi-proxmox-ransomware-root-access/",
          resume: "Deux attaques sur des hyperviseurs ont réussi sans faille logicielle. Sur VMware ESXi (groupe BlackNevas), le mot de passe root du système de supervision (PRTG) était le même sur plusieurs serveurs, et l'attaquant, connecté en root, a pu désactiver la protection de l'hyperviseur qui bloquait son programme. Sur Proxmox (groupe The Gentlemen, août 2026), les identifiants root étaient notés en clair sur le poste d'un administrateur. L'article conseille un compte dédié pour la supervision, de chercher où les mots de passe root sont réutilisés ou stockés, et d'envoyer les journaux hors des serveurs.", },
        { exemple: false,
          date_collecte: "2026-11-27", date_article: "2026-11-18",
          source: "IT for Business", fiabilite: "Presse spécialisée informatique, à croiser avec le dossier législatif de l'Assemblée nationale",
          titre: "NIS 2 : l'Assemblée adopte le projet de loi Résilience",
          url: "https://www.itforbusiness.fr/loi-resilience-nis-2-assemblee-adopte-110073",
          resume: "Le 17 novembre 2026, l'Assemblée nationale a adopté la loi Résilience qui transpose NIS 2 (464 voix pour, 64 contre). Plus de 18 000 organisations seraient concernées, avec des obligations de gestion des risques et d'alerte à l'ANSSI en cas d'incident. Le texte n'est pas encore définitif : il faut un accord avec le Sénat, puis des décrets.", },
        { exemple: false,
          date_collecte: "2026-11-27", date_article: "2026-11-19",
          source: "BleepingComputer", fiabilite: "Presse spécialisée reconnue",
          titre: "NVIDIA investigating Gentlemen ransomware breach claims",
          url: "https://www.bleepingcomputer.com/news/security/nvidia-investigating-gentlemen-ransomware-breach-claims/",
          resume: "Le groupe The Gentlemen affirme avoir piraté NVIDIA, avec un compte à rebours jusqu'au 28 novembre, mais sans aucune preuve. NVIDIA n'a trouvé aucun signe que ses systèmes soient touchés et enquête sur un incident chez un partenaire.", }
      ],
      synthese: {
        exemple: false,
        appris: "Les attaquants entrent surtout par les équipements exposés (VPN, pare-feu) et les mots de passe, et ils s'attaquent aux sauvegardes. Sur deux hyperviseurs (ESXi et Proxmox), un mot de passe root réutilisé ou noté en clair a suffi. La loi Résilience (NIS 2) a été adoptée par l'Assemblée mais n'est pas encore définitive. Enfin, une revendication d'un groupe ne prouve pas une attaque.",
        reflexion: "Pour protéger ses données, un technicien doit mettre à jour les VPN et pare-feu, utiliser des mots de passe uniques et ne jamais les noter en clair. Pour les récupérer, il faut des sauvegardes hors ligne ou immuables, testées régulièrement, car les attaquants cherchent à les supprimer. Je retiens que les failles ne sont pas toujours techniques : un mot de passe réutilisé a suffi.",
        surveiller: [
          "Les attaques sur les VPN, pare-feu et accès à distance",
          "La sécurisation des hyperviseurs (ESXi, Proxmox)",
          "Les sauvegardes immuables, hors ligne et testées",
          "La loi Résilience (NIS 2) : vote définitif et décrets"
        ]
      }
    },
    { numero: 3,
      date: "2026-12-05",
      fiches: [
        { exemple: false,
          date_collecte: "2026-12-05", date_article: "2026-12-03",
          source: "Yahoo Finance (communiqué NAKIVO)",
          fiabilite: "Presse financière, informations techniques vérifiées sur la page produit",
          titre: "NAKIVO v11.3 ajoute la détection de ransomware sur les sauvegardes",
          url: "https://finance.yahoo.com/technology/articles/nakivo-v11-3-introduces-platform-135400855.html",
          resume: "NAKIVO est un éditeur de logiciels de sauvegarde et de protection contre les ransomwares, utilisé par des entreprises pour sauvegarder leurs serveurs et machines virtuelles. Sa nouvelle version 11.3 ajoute la détection de ransomware sur les sauvegardes déjà réalisées : chaque sauvegarde est analysée par un antivirus pour vérifier qu'elle n'est pas infectée, et l'outil peut remonter dans l'historique jusqu'à trouver la dernière sauvegarde saine. La fonctionnalité de sauvegarde immuable (déjà existante) est aussi étendue à deux nouvelles plateformes, HPE Morpheus et IBM AIX, avec en plus un isolement physique (air-gap) et un chiffrement.", },
        { exemple: false,
          date_collecte: "2026-12-05", date_article: "2026-09-16",
          source: "Picus Security (blog éditeur de sécurité)",
          fiabilite: "Blog technique d'un éditeur de sécurité, analyse basée sur du reverse engineering du malware",
          titre: "Comment fonctionne le ransomware Payload : chiffrement ChaCha20 + Curve25519",
          url: "https://www.picussecurity.com/resource/blog/how-payload-ransomware-works-and-how-to-test-your-defenses",
          resume: "Payload est un ransomware (apparu en février 2026) qui chiffre les fichiers Windows et Linux/ESXi en générant une clé Curve25519 unique pour chaque fichier, puis en chiffrant son contenu avec l'algorithme ChaCha20. Cette méthode rend la récupération des données impossible sans la clé privée de l'attaquant, car chaque fichier a sa propre clé éphémère qui n'est jamais écrite sur le disque. Le malware pratique aussi la double extorsion (vol puis chiffrement des données) et désactive les journaux Windows pour gêner l'enquête après coup.", },
        { exemple: false,
          date_collecte: "2026-12-05", date_article: "2026-05-28",
          source: "Microsoft Security Blog (Microsoft Threat Intelligence)",
          fiabilite: "Source officielle d'un éditeur majeur, analyse technique directe du malware",
          titre: "The Gentlemen : un ransomware en Go qui se propage seul sur le réseau",
          url: "https://microsoft.com/en-us/security/blog/2026/05/28/the-gentlemen-ransomware-dissecting-a-self-propagating-go-encryptor",
          resume: "Microsoft Threat Intelligence (qui suit le groupe sous le nom Storm-2697) a analysé le ransomware The Gentlemen, écrit en langage Go. The Gentlemen désigne à la fois le groupe de pirates qui loue ce ransomware à d'autres attaquants et le programme malveillant lui-même. En plus de chiffrer les fichiers avec des clés Curve25519 et XChaCha20 propres à chaque fichier, ce malware tente automatiquement de se propager vers chaque machine qu'il peut atteindre sur le réseau, avec jusqu'à 21 techniques différentes (PsExec, WMI, tâches planifiées...). Une seule machine infectée peut donc suffire à propager l'infection bien au-delà du poste initial, surtout si le réseau n'est pas segmenté.", },
        { exemple: false,
          date_collecte: "2026-12-05", date_article: "2026-03-19",
          source: "ANSSI (cyber.gouv.fr)",
          fiabilite: "Source officielle (agence nationale de cybersécurité)",
          titre: "L'ANSSI consulte sur les architectures de référence de sa doctrine de supervision de sécurité",
          url: "https://cyber.gouv.fr/actualites/lanssi-lance-un-appel-a-commentaires-supervision-de-securite/",
          resume: "L'ANSSI a lancé une consultation publique sur les architectures techniques de référence pour sa future doctrine de supervision de sécurité (la façon de surveiller un système d'information pour détecter les incidents : journalisation, détection, traitement des alertes). Cette consultation s'adresse aux entreprises qui utilisent ces outils de supervision comme à celles qui les fabriquent, afin de construire un référentiel commun.", }
      ],
      synthese: {
        exemple: false,
        appris: "Les ransomwares récents (Payload, The Gentlemen) utilisent des techniques de chiffrement modernes très robustes (Curve25519, ChaCha20/XChaCha20, clé unique par fichier), rendant toute récupération impossible sans payer. The Gentlemen ajoute une capacité de propagation automatique sur le réseau, ce qui démultiplie l'impact d'une seule machine infectée selon l'architecture du réseau visé. Côté défense, les éditeurs de sauvegarde (NAKIVO) intègrent désormais une détection de ransomware directement sur les sauvegardes, et l'ANSSI travaille à normaliser les architectures de supervision de sécurité en France.",
        reflexion: "The Gentlemen tente de se propager automatiquement vers toutes les machines qu'il peut atteindre sur le réseau : une seule machine infectée peut donc suffire à propager l'infection bien au-delà du poste initial, surtout si le réseau n'est pas segmenté, ce qui rend ce type de ransomware plus difficile à contenir qu'une attaque limitée à un poste.\nAvec Payload, chaque fichier a sa propre clé de chiffrement pour empêcher un déchiffrement facile : retrouver une clé ne débloquerait qu'un seul fichier, ce qui rend la récupération quasiment impossible sans payer.\nCette propagation automatique peut aussi atteindre le serveur de sauvegarde avant même le chiffrement. Une sauvegarde prise à ce moment-là peut donc déjà contenir le ransomware, d'où l'intérêt de la vérifier avant toute restauration, comme le propose désormais NAKIVO.\nPar rapport à mes deux premières veilles, centrées sur les conséquences des attaques (chiffres, secteurs touchés, coûts), celle-ci apporte un angle plus technique : comprendre comment un ransomware chiffre et se propage permet de mieux justifier certaines protections, comme les sauvegardes immuables, leur vérification avant restauration, ou la segmentation du réseau.",
        surveiller: [
          "Les nouvelles techniques de chiffrement utilisées par les ransomwares (Curve25519, ChaCha20)",
          "Les ransomwares à propagation automatique sur le réseau (comme The Gentlemen)",
          "Les nouvelles fonctionnalités des outils de sauvegarde contre les ransomwares",
          "La publication de la doctrine de supervision de sécurité de l'ANSSI"
        ]
      }
    }
  ],

  /* 3. ma conclusion de toutes les veilles : je réponds à ma question avec mes mots. */
  conclusion: ""
};