/**
 * Liste des articles de veille technologique.
 *
 * Sujet suivi toute l'année : la cybersécurité dans l'environnement Linux.
 * Les articles sont triés automatiquement du plus récent au plus ancien
 * (voir js/cards.js -> sortByDate), donc l'ordre dans ce tableau n'a
 * aucune importance.
 *
 * Champs d'un article :
 *   id      (obligatoire) identifiant unique, en minuscules-avec-tirets
 *   title   (obligatoire) { fr, en } titre affiché — ou une simple chaîne si
 *                         le titre est le même dans les deux langues
 *   summary (obligatoire) { fr, en } ton résumé de l'article, 2 à 3 phrases
 *   source  (obligatoire) site ou organisme qui publie l'article
 *   date    (obligatoire) "AAAA-MM", utilisée pour le tri et l'affichage
 *   url     (obligatoire) lien vers l'article original
 *   tags    (optionnel)   tableau de thèmes — sert aussi aux filtres
 *
 * Pour ajouter un article, il suffit d'ajouter un objet à ce tableau :
 * la carte, les filtres et le compteur se mettent à jour tout seuls.
 * Le titre et l'image ne sont pas récupérés depuis l'URL : on écrit le
 * titre à la main dans la langue voulue, c'est plus fiable et ça évite
 * d'afficher un titre tronqué ou dans la mauvaise langue.
 */
export const VEILLE = [
  {
    id: "linux-malware-2026",
    title: {
      fr: "Panorama des malwares Linux en 2026",
      en: "The 2026 Linux malware landscape",
    },
    summary: {
      fr: "Un état des lieux des menaces qui visent Linux : rançongiciels, rootkits, cryptojacking et botnets. L'article insiste sur les causes récurrentes — logiciels non patchés, SSH mal configuré, permissions trop larges — et sur les outils de détection comme Lynis, Rkhunter ou ClamAV.",
      en: "An overview of the threats targeting Linux: ransomware, rootkits, cryptojacking and botnets. The article focuses on recurring causes — unpatched software, misconfigured SSH, overly broad permissions — and on detection tools such as Lynis, Rkhunter or ClamAV.",
    },
    source: "TuxCare",
    date: "2026-04",
    url: "https://tuxcare.com/blog/linux-malware/",
    tags: ["Linux", "Malware", "Cybersecurity"],
  },
  {
    id: "sshstalker-botnet",
    title: {
      fr: "SSHStalker : un botnet compromet 7 000 serveurs Linux via SSH",
      en: "SSHStalker: a botnet compromises 7,000 Linux servers over SSH",
    },
    summary: {
      fr: "Retour sur un botnet découvert début 2026 qui brute-force les accès SSH mal protégés. Il mélange des exploits de noyaux 2.6.x et un canal de commande IRC pour prendre le contrôle de serveurs cloud. Le rappel est simple : des clés plutôt que des mots de passe, et des systèmes à jour.",
      en: "A look at a botnet discovered in early 2026 that brute-forces poorly protected SSH access. It mixes legacy 2.6.x kernel exploits with an IRC command channel to take over cloud servers. The takeaway is simple: keys instead of passwords, and systems kept up to date.",
    },
    source: "Security Affairs",
    date: "2026-02",
    url: "https://securityaffairs.com/187833/malware/sshstalker-botnet-targets-linux-servers-with-legacy-exploits-and-ssh-scanning.html",
    tags: ["Linux", "SSH", "Botnet", "Cybersecurity"],
  },
  {
    id: "sudo-cve-2025-32463",
    title: {
      fr: "Sudo : élévation de privilèges via l'option chroot (CVE-2025-32463)",
      en: "Sudo: privilege escalation through the chroot option (CVE-2025-32463)",
    },
    summary: {
      fr: "L'avis officiel de l'équipe sudo sur une faille critique (CVSS 9.3) : un utilisateur local pouvait obtenir les droits root en détournant le chargement de nsswitch.conf avec sudo -R. Corrigée dans la version 1.9.17p1, elle a été ajoutée au catalogue KEV de la CISA après une exploitation active.",
      en: "The sudo team's official advisory on a critical flaw (CVSS 9.3): a local user could gain root by hijacking how nsswitch.conf is loaded with sudo -R. Fixed in version 1.9.17p1, it was added to CISA's KEV catalog after active exploitation.",
    },
    source: "Sudo Project",
    date: "2025-07",
    url: "https://www.sudo.ws/security/advisories/chroot_bug/",
    tags: ["Linux", "Vulnerability", "Cybersecurity"],
  },
  {
    id: "anssi-bp-028",
    title: {
      fr: "ANSSI-BP-028 : recommandations de configuration d'un système GNU/Linux",
      en: "ANSSI-BP-028: configuration recommendations for a GNU/Linux system",
    },
    summary: {
      fr: "Le guide de durcissement de l'ANSSI, classé par niveaux de sécurité. Il couvre le partitionnement, la gestion des comptes et des droits, le noyau, les services, la journalisation et le contrôle d'accès. C'est la référence que je garde sous la main pour vérifier une configuration.",
      en: "ANSSI's hardening guide, organised by security level. It covers partitioning, account and permission management, the kernel, services, logging and access control. It's the reference I keep at hand to check a configuration.",
    },
    source: "ANSSI",
    date: "2022-10",
    url: "https://messervices.cyber.gouv.fr/guides/recommandations-de-securite-relatives-un-systeme-gnulinux",
    tags: ["Linux", "Hardening", "Cybersecurity"],
  },
];
