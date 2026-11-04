(function () {
  window.MODULES = window.MODULES || [];
  window.MODULES.push({
  id: 'express', num: 0, icon: '⚡', titre: 'Révision express : l’essentiel',
  sous: 'Pas le temps ? Les 12 choses qui tombent au contrôle, en 15 minutes, puis 18 questions rapides',
  source: 'Synthèse des 24 modules et du sujet d’évaluation 2025 (tous les types de questions)',
  cours: `
<div class="memo"><b>📌 Mode d’emploi :</b> lis les 12 blocs dans l’ordre (environ 15 minutes), puis fais les 18 questions : ce ne sont que des QCM et des réponses courtes, chacune avec sa correction expliquée. Si tu bloques, le bouton 🏳️ montre la réponse. Tout le détail est dans la fiche de révision (bouton « Fiche » du menu).</div>

<h3>1. Réseau, diffusion, hôte : la méthode du pas</h3>
<p>Prends l’octet du masque qui n’est ni 255 ni 0. <b>Pas = 256 − cet octet.</b> Le réseau commence au multiple du pas juste en dessous ; la diffusion = le début du bloc suivant − 1 ; les hôtes sont entre les deux.</p>
<div class="demo">192.168.1.130/26 → masque .192 → pas 64 → blocs 0, 64, 128, 192
réseau 192.168.1.128 · hôtes .129 à .190 · diffusion 192.168.1.191</div>
<table><tr><th>/25</th><th>/26</th><th>/27</th><th>/28</th><th>/29</th><th>/30</th><th>/22</th><th>/23</th></tr>
<tr><td>.128 · 126 hôtes</td><td>.192 · 62</td><td>.224 · 30</td><td>.240 · 14</td><td>.248 · 6</td><td>.252 · 2</td><td>255.255.252.0 · 1 022</td><td>255.255.254.0 · 510</td></tr></table>
<div class="warnbox"><b>⚠ Le piège n°1 :</b> en /22 ou /23, une adresse qui finit par .0 ou .255 peut être un <b>hôte normal</b>. 192.168.5.0/22 → réseau 192.168.4.0, diffusion 192.168.7.255 : 192.168.5.0 est un hôte. Calcule toujours.</div>

<h3>2. Découper (VLSM)</h3>
<p>Range les besoins du <b>plus grand au plus petit</b> ; pour chacun, le plus petit bloc où hôtes + 2 tiennent (30 → /27, 31 → /26, 15 → /27, 100 → /25) ; pose les blocs à la suite, sans trou ; les liaisons entre routeurs en /30 à la fin.</p>

<h3>3. Adresses privées et spéciales</h3>
<p>Privées : <b>10.0.0.0/8</b>, <b>172.16.0.0 à 172.31.255.255</b>, <b>192.168.0.0/16</b> (172.32 est publique). 169.254.x.x = le PC n’a pas eu de réponse DHCP. 127.0.0.1 = la machine elle-même.</p>

<h3>4. Les couches et les en-têtes</h3>
<p>Couche 2 = <b>MAC</b>, trames, switch, STP · couche 3 = <b>IP</b>, paquets, routeur, ICMP · couche 4 = <b>TCP / UDP</b>, ports · couche 7 = HTTP, DNS, DHCP, SMTP. L’en-tête <b>UDP</b> = ports source et destination, longueur, somme de contrôle, <b>rien d’autre</b> (le numéro de séquence et l’ACK sont dans TCP, les adresses IP dans l’en-tête IP).</p>

<h3>5. Qui fait quoi</h3>
<table><tr><th>Problème</th><th>Protocole</th></tr>
<tr><td>boucles entre switchs, tempêtes de diffusion</td><td><b>STP</b></td></tr>
<tr><td>passerelle de secours</td><td><b>HSRP</b> (Cisco), VRRP</td></tr>
<tr><td>routage dynamique</td><td><b>RIP</b> (sauts), <b>OSPF</b> (coût selon le débit)</td></tr>
<tr><td>adresses automatiques · nom → IP · IP → MAC</td><td><b>DHCP</b> · <b>DNS</b> · <b>ARP</b></td></tr>
<tr><td>ping, erreurs</td><td><b>ICMP</b></td></tr></table>

<h3>6. Une trame vers un autre réseau</h3>
<p><b>MAC de destination = la passerelle</b> (le routeur), <b>IP de destination = la machine finale</b>. Un <code>ping</code> d’un nom, caches vides : <b>ARP</b> (MAC de la passerelle) → <b>DNS</b> (le nom) → <b>ICMP</b> (le ping). Pas de TCP. Une page web ajoute TCP (port 80) puis HTTP.</p>

<h3>7. Table de routage</h3>
<p>D’abord les réseaux <b>connectés</b>. Pour chaque réseau distant : passerelle = l’adresse du <b>voisin</b> sur le lien qui y mène, interface = <b>ta</b> propre adresse sur ce lien. Internet et « tout le reste » : <b>0.0.0.0/0</b> vers le routeur de sortie. Vérifie le retour.</p>

<h3>8. VLAN et trunk</h3>
<p>1 VLAN = 1 réseau IP. Un lien est en <b>trunk</b> (802.1Q) s’il transporte <b>plusieurs VLAN</b> : entre deux switchs qui partagent des VLAN, et vers le routeur qui fait le routage inter-VLAN (une sous-interface par VLAN). Port vers un PC = access.</p>

<h3>9. DHCP</h3>
<p>Une <b>étendue par réseau</b> : plage, masque, <b>passerelle = l’adresse du routeur dans ce réseau</b>, DNS. Serveur DHCP dans un autre réseau → <b>relais DHCP</b> (<code>ip helper-address</code>) sur l’interface du routeur côté clients, car la demande est une diffusion qui ne traverse pas les routeurs.</p>

<h3>10. Tolérance de panne</h3>
<p>Passerelle de secours = 2 routeurs + <b>HSRP / VRRP</b> : une <b>IP virtuelle</b> (différente des IP réelles) devient la passerelle des PC (et le DHCP la distribue) ; priorité plus haute + preempt sur le routeur principal. Il faut assez d’adresses : un <b>/30 n’en a que 2</b>, il faut passer en /29. Liens entre switchs doublés → STP.</p>

<h3>11. IPv6</h3>
<p>Compacter : enlève les 0 en tête de chaque groupe, puis remplace <b>une seule fois</b> la plus longue suite de groupes à 0 par « :: ». Étendre : « :: » vaut 8 − (groupes écrits) groupes de 0000. Réseau /64 = les 4 premiers groupes. FE80:: = lien local, 2000::/3 = publique, FF00:: = multicast, pas de broadcast.</p>

<h3>12. DNS et choix du routage</h3>
<p>Pour l’IPv6 : ajouter des enregistrements <b>AAAA</b> et <b>augmenter le numéro de série</b> (serial) de la zone. Plusieurs A pour un même nom = round-robin (répartition de charge). Choix du routage : liaisons de débits différents ou de secours → <b>OSPF</b> (RIP compte les sauts et prendrait la liaison lente si elle est plus courte).</p>
`,
  questions: [
    /* ---------- Débutant ---------- */
    { id: 'ex1', lvl: 1, type: 'qcm', q: 'Quelle est l’adresse réseau de la machine <b>192.168.5.77/26</b> ?',
      choices: ['192.168.5.64', '192.168.5.0', '192.168.5.77', '192.168.5.128'], good: 0,
      hints: ['/26 → masque .192 → pas 64 : blocs 0, 64, 128, 192.'],
      explain: '77 est entre 64 et 127 : réseau <b>192.168.5.64</b> (diffusion 192.168.5.127).' },
    { id: 'ex2', lvl: 1, type: 'qcm', q: 'Un PC envoie un paquet à un serveur situé dans un <b>autre réseau</b>. Quelle est l’adresse MAC de destination de la trame qu’il émet ?',
      choices: ['Celle de sa passerelle (le routeur)', 'Celle du serveur', 'FF:FF:FF:FF:FF:FF', 'Celle du switch'], good: 0,
      hints: ['Le PC ne connaît pas la MAC d’une machine d’un autre réseau.'],
      explain: 'MAC de destination = la <b>passerelle</b> ; l’adresse IP de destination, elle, reste celle du <b>serveur</b>.' },
    { id: 'ex3', lvl: 1, type: 'multi', q: 'Coche les protocoles de la couche <b>transport</b> (couche 4).',
      choices: ['TCP', 'UDP', 'IP', 'ARP', 'HTTP', 'STP'], good: [0, 1],
      hints: ['Ceux qui utilisent des numéros de port.'],
      explain: '<b>TCP et UDP</b>. IP est en couche 3, ARP entre 2 et 3, HTTP en 7, STP en 2.' },
    /* ---------- Facile ---------- */
    { id: 'ex4', lvl: 2, type: 'match', q: 'Associe chaque protocole au problème qu’il règle.',
      pairs: [['STP', 'Éviter les boucles entre switchs'], ['HSRP', 'Passerelle de secours'], ['DHCP', 'Donner les adresses automatiquement'], ['DNS', 'Traduire un nom en adresse IP'], ['ARP', 'Trouver la MAC d’une adresse IP'], ['OSPF', 'Routage dynamique selon le débit']],
      hints: ['Relis le bloc 5 du cours.'],
      explain: 'STP = boucles, HSRP = passerelle de secours, DHCP = adresses auto, DNS = nom → IP, ARP = IP → MAC, OSPF = routage dynamique (coût lié au débit).' },
    { id: 'ex5', lvl: 2, type: 'text', q: 'Pour un réseau en <b>/27</b>, donne :',
      fields: [{ label: 'le masque en décimal pointé', kind: 'maskdot', answer: '255.255.255.224' }, { label: 'le nombre d’hôtes utilisables', kind: 'int', answer: 30 }],
      hints: ['27 = 24 + 3 bits : 128 + 64 + 32.', '5 bits d’hôte : 2⁵ − 2.'],
      explain: '<b>255.255.255.224</b> et 2⁵ − 2 = <b>30</b> hôtes (pas de 32).' },
    { id: 'ex6', lvl: 2, type: 'multi', q: 'Lesquelles sont des adresses <b>privées</b> ?',
      choices: ['10.20.30.40', '172.20.1.1', '172.32.1.1', '192.168.0.1', '193.168.1.1', '169.254.1.1'], good: [0, 1, 3],
      hints: ['10/8, 172.16 à 172.31, 192.168/16.'],
      explain: '10.x, 172.16 à 172.31 et 192.168.x. <b>172.32</b> et 193.168 sont publiques ; 169.254 est l’adresse automatique d’un PC sans DHCP (APIPA), pas une plage privée.' },
    /* ---------- Moyen ---------- */
    { id: 'ex7', lvl: 3, type: 'text', q: 'Pour l’adresse <b>10.10.12.0/21</b>, donne :',
      fields: [{ label: 'l’adresse réseau', kind: 'ip', answer: '10.10.8.0' }, { label: 'l’adresse de diffusion', kind: 'ip', answer: '10.10.15.255' }],
      hints: ['/21 → 3e octet du masque = 248 → pas 8.', 'Multiples de 8 : 0, 8, 16… 12 tombe dans le bloc 8.'],
      explain: 'Réseau <b>10.10.8.0</b>, diffusion <b>10.10.15.255</b> : 10.10.12.0 est donc un <b>hôte</b>, même s’il finit par 0.' },
    { id: 'ex8', lvl: 3, type: 'multi', q: 'Les caches de ton PC sont vides. Tu tapes <code>ping www.site.fr</code>. Quels protocoles ton PC utilise-t-il ?',
      choices: ['ARP', 'DNS', 'ICMP', 'TCP', 'HTTP'], good: [0, 1, 2],
      hints: ['Il faut la MAC de la passerelle, puis l’adresse du nom, puis le ping lui-même.'],
      explain: '<b>ARP</b> (MAC de la passerelle), <b>DNS</b> (adresse de www.site.fr), <b>ICMP</b> (le ping). Ni TCP ni HTTP : on n’ouvre pas de page web.' },
    { id: 'ex9', lvl: 3, type: 'qcm', q: 'Un switch a des PC du VLAN 10 et du VLAN 20. Il est relié au routeur qui assure le routage entre ces deux VLAN. Le port du switch vers le routeur doit être…',
      choices: ['en trunk (802.1Q)', 'en access dans le VLAN 10', 'en access dans le VLAN 1', 'désactivé'], good: 0,
      hints: ['Combien de VLAN passent sur ce câble ?'],
      explain: 'Ce lien transporte <b>deux VLAN</b> : il doit être en <b>trunk</b>. Le routeur, lui, a une sous-interface par VLAN.' },
    /* ---------- Difficile ---------- */
    { id: 'ex10', lvl: 4, type: 'text', q: 'Écris en forme compactée : <code>2001:0DB8:0000:0000:0000:00FF:0000:0001</code>',
      kind: 'ip6s', accept: '2001:db8::ff:0:1',
      hints: ['D’abord les 0 en tête de chaque groupe, puis « :: » sur la plus longue suite de groupes à 0.'],
      explain: '2001:DB8:0:0:0:FF:0:1 → la plus longue suite de zéros (3 groupes) devient « :: » : <b>2001:DB8::FF:0:1</b>.' },
    { id: 'ex11', lvl: 4, type: 'qcm', q: 'Les PC d’un nouveau réseau doivent recevoir leur adresse d’un serveur DHCP situé dans <b>un autre réseau</b>. Que faut-il ajouter ?',
      choices: ['Un relais DHCP (ip helper-address) sur l’interface du routeur côté PC, et une étendue pour ce réseau sur le serveur', 'Rien : la demande DHCP traverse les routeurs', 'Une route par défaut sur chaque PC', 'Un deuxième serveur DNS'], good: 0,
      hints: ['La demande DHCP est une diffusion : un routeur la laisse-t-il passer ?'],
      explain: 'La demande DHCP est une <b>diffusion</b>, arrêtée par le routeur : il faut un <b>relais DHCP</b> côté clients, et le serveur doit avoir une <b>étendue</b> pour ce réseau (avec la bonne passerelle).' },
    { id: 'ex12', lvl: 4, type: 'qcm', q: 'Des liaisons de secours à 4 Mbit/s doublent des liaisons principales rapides. On veut un routage qui s’adapte aux pannes. Que choisir ?',
      choices: ['OSPF, car son coût dépend du débit', 'RIP, car il compte les sauts', 'Des routes statiques', 'STP'], good: 0,
      hints: ['Il faut un protocole dynamique qui voie la différence de débit.'],
      explain: '<b>OSPF</b> : dynamique, et son coût (100 Mbit/s ÷ débit) rend les liaisons lentes plus chères, donc utilisées seulement en secours. RIP ne regarde que le nombre de sauts.' },
    /* ---------- Extrême ---------- */
    { id: 'ex13', lvl: 5, type: 'text', q: 'Tu découpes <b>172.16.0.0/24</b> en VLSM : un réseau de 100 postes, puis un réseau de 50 postes. Donne le <b>2e</b> sous-réseau (celui des 50 postes) :',
      fields: [{ label: 'adresse réseau', kind: 'ip', answer: '172.16.0.128' }, { label: 'masque', kind: 'mask', answer: '255.255.255.192' }],
      hints: ['100 postes → bloc de 128 (/25) : il occupe .0 à .127.', '50 postes → bloc de 64 (/26), qui commence juste après.'],
      explain: '100 postes : 172.16.0.0/25 (.0 à .127). 50 postes : <b>172.16.0.128/26</b> (masque <b>255.255.255.192</b>, hôtes .129 à .190, diffusion .191).' },
    { id: 'ex14', lvl: 5, type: 'text', q: 'R1 a un LAN 192.168.1.0/24 (R1 = .254) et un lien 10.0.0.0/30 vers R2 (R1 = 10.0.0.1, R2 = 10.0.0.2). Tout le reste, Internet compris, est derrière R2. Donne la <b>route par défaut</b> de R1 :',
      fields: [{ label: 'réseau (CIDR)', kind: 'cidr', answer: '0.0.0.0/0' }, { label: 'passerelle', kind: 'ip', answer: '10.0.0.2' }, { label: 'interface (ton IP de sortie)', kind: 'ip', answer: '10.0.0.1' }],
      hints: ['La passerelle est le voisin ; l’interface, c’est ta propre adresse sur le lien.'],
      explain: '<b>0.0.0.0/0</b> via <b>10.0.0.2</b> (R2), interface <b>10.0.0.1</b> (R1 sur le lien). Ses deux réseaux connectés complètent la table.' },
    { id: 'ex15', lvl: 5, type: 'multi', q: 'Tu mets deux routeurs en <b>HSRP</b> pour la passerelle d’un LAN. Quelles affirmations sont justes ?',
      choices: ['Les PC ont l’IP virtuelle comme passerelle, distribuée par le DHCP', 'L’IP virtuelle doit être différente des IP réelles des routeurs', 'Le routeur principal a une priorité plus haute, avec preempt', 'Chaque PC a deux passerelles, une par routeur', 'L’IP virtuelle est l’IP réelle du routeur principal'], good: [0, 1, 2],
      hints: ['Les PC ne voient qu’une seule passerelle, qui ne change jamais.'],
      explain: 'Une <b>IP virtuelle</b> (≠ IP réelles) sert de passerelle à tous les PC ; l’actif est le plus <b>prioritaire</b>, et <b>preempt</b> lui rend la main à son retour. Un PC n’a toujours qu’une seule passerelle.' },
    /* ---------- Impossible ---------- */
    { id: 'ex16', lvl: 6, type: 'multi', q: 'Masque <b>255.255.252.0</b>, réseau 10.0.4.0, serveur DHCP en 10.0.4.1. Lesquelles de ces adresses peut-on donner à un poste ?',
      choices: ['10.0.4.0', '10.0.5.255', '10.0.6.0', '10.0.7.255', '10.0.8.1', '10.0.4.1'], good: [1, 2],
      hints: ['/22 : le réseau va de 10.0.4.0 à 10.0.7.255.'],
      explain: '10.0.4.0 = réseau, 10.0.7.255 = diffusion, 10.0.8.1 = autre réseau, 10.0.4.1 = déjà le serveur. Restent <b>10.0.5.255</b> et <b>10.0.6.0</b> : des hôtes normaux en /22.' },
    { id: 'ex17', lvl: 6, type: 'qcm', q: 'Les serveurs web d’une zone DNS doivent aussi répondre en <b>IPv6</b>. Que faut-il faire dans la zone ?',
      choices: ['Ajouter des enregistrements AAAA et augmenter le numéro de série (serial)', 'Ajouter des enregistrements A avec les adresses IPv6', 'Transformer les A en CNAME', 'Rien, IPv6 est automatique'], good: 0,
      hints: ['L’enregistrement IPv6 s’appelle « quadruple A ».', 'Comment le DNS secondaire sait-il que la zone a changé ?'],
      explain: 'Des <b>AAAA</b> (nom → IPv6) pour chaque serveur, et le <b>serial</b> augmenté, sinon le serveur secondaire ne recopie pas la zone.' },
    { id: 'ex18', lvl: 6, type: 'qcm', q: 'Un pare-feu et un routeur Internet sont reliés par un réseau en <b>/30</b>. On ajoute un 2e routeur Internet, en HSRP avec le premier. Quel est le problème ?',
      choices: ['Un /30 n’a que 2 adresses ; il en faut au moins 4 (2 routeurs, l’IP virtuelle, le pare-feu) : il faut passer en /29', 'Aucun : HSRP fonctionne sur n’importe quel réseau', 'Il faut changer le masque en /31', 'Il faut activer STP sur les routeurs'], good: 0,
      hints: ['Compte les adresses nécessaires sur ce lien.'],
      explain: 'Routeur 1 + routeur 2 + IP virtuelle + pare-feu = <b>4 adresses</b>. Un /30 n’en offre que 2 ; un <b>/29</b> en offre 6.' }
  ]
  });
})();
