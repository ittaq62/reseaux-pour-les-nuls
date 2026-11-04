/* Fiche de révision (affichée par #/fiche) : une feuille A4 recto-verso à l'impression, sommaire cliquable à l'écran.
   Organisée par type de question du sujet d'évaluation : pour chaque type, la méthode, un exemple (avec d'autres
   valeurs que le sujet) et les pièges. Chaque section : id, titre (t), contenu HTML (h), encadré d'alerte (warn),
   verso (la section commence la 2e face à l'impression). */
window.FICHE_SECTIONS = [

{ id: 'avant', warn: true, t: 'Avant de répondre', h: `
• Repère d’abord tous les <b>masques</b> (/n ou 255…) : chaque calcul en dépend. • « <b>Lesquelles</b>… » = souvent <b>plusieurs</b> bonnes réponses : teste chaque proposition, une par une. • Question ouverte : la réponse <b>+ « parce que… »</b>. « Sans donner les commandes » = décris quoi configurer, sur quel équipement, avec quelles valeurs. • Chaque adresse que tu proposes : dans le bon réseau, ni adresse réseau ni diffusion, pas déjà prise. • Une incohérence dans l’énoncé (équipement absent du schéma, adresse hors réseau, IPv6 invalide) : <b>signale-la</b> et dis quelle hypothèse tu prends.` },

{ id: 'couches', t: 'QCM : à quelle couche ?', h: `
<table><tr><th>Couche OSI</th><th>Nom des données</th><th>Rôle en clair</th><th>Protocoles / matériel</th></tr>
<tr><td>7 Application</td><td rowspan="3">données</td><td>services pour les logiciels</td><td>HTTP(S), DNS, DHCP, SMTP, POP3, IMAP, FTP, TFTP, SSH, Telnet</td></tr>
<tr><td>6 Présentation</td><td>format, chiffrement</td><td>TLS, JPEG</td></tr>
<tr><td>5 Session</td><td>ouvre / ferme le dialogue</td><td>—</td></tr>
<tr><td>4 Transport</td><td>segment</td><td>bout en bout, <b>ports</b>, fiabilité</td><td><b>TCP, UDP</b></td></tr>
<tr><td>3 Réseau</td><td>paquet</td><td>adresses <b>IP</b>, routage</td><td>IP, ICMP · <b>routeur</b></td></tr>
<tr><td>2 Liaison</td><td>trame</td><td>adresses <b>MAC</b>, un lien</td><td>Ethernet, 802.1Q (VLAN), <b>STP</b> · <b>switch</b></td></tr>
<tr><td>1 Physique</td><td>bits</td><td>le signal</td><td>câble, fibre, RJ45 · hub</td></tr></table>
<b>ARP</b> fait le lien entre 3 et 2 (IP → MAC). RIP (sur UDP 520) et OSPF (dans IP) servent la couche 3. Mnémo 1 → 7 : « <b>P</b>our <b>L</b>e <b>R</b>éseau <b>T</b>out <b>S</b>e <b>P</b>asse <b>A</b>utomatiquement ». La couche N <b>fournit des services à N+1</b> et <b>utilise ceux de N−1</b> ; une couche peut avoir plusieurs protocoles. TCP/IP = 4 couches : Application (5 à 7), Transport, Internet, Accès réseau (1 et 2).` },

{ id: 'roles', t: 'QCM : quel protocole sert à quoi ?', h: `
<table><tr><th>Besoin</th><th>Protocole</th></tr>
<tr><td>éviter les boucles et les tempêtes de diffusion entre switchs</td><td><b>STP</b> (RSTP = rapide)</td></tr>
<tr><td>passerelle de secours (panne du routeur du LAN)</td><td><b>HSRP</b> (Cisco), <b>VRRP</b> (standard), GLBP</td></tr>
<tr><td>routage dynamique dans l’entreprise · entre opérateurs</td><td><b>RIP, OSPF</b> (EIGRP Cisco) · BGP</td></tr>
<tr><td>donner IP, masque, passerelle, DNS aux postes</td><td><b>DHCP</b></td></tr>
<tr><td>nom → adresse IP</td><td><b>DNS</b></td></tr>
<tr><td>IP → adresse MAC</td><td><b>ARP</b> (IPv6 : NDP)</td></tr>
<tr><td>tester, signaler une erreur (ping, tracert)</td><td><b>ICMP</b></td></tr>
<tr><td>transport fiable · rapide sans garantie</td><td><b>TCP</b> · <b>UDP</b></td></tr>
<tr><td>adresses privées → Internet</td><td><b>NAT / PAT</b></td></tr>
<tr><td>plusieurs VLAN sur un même câble</td><td><b>802.1Q</b> (trunk)</td></tr>
<tr><td>web · envoyer un mail · lire ses mails</td><td>HTTP(S) · SMTP · POP3, IMAP</td></tr>
<tr><td>accès à distance chiffré · en clair · fichiers</td><td>SSH · Telnet · FTP, TFTP, SFTP</td></tr></table>
Intrus classiques : TCP, HSRP et STP <b>ne routent pas</b> ; méfie-toi des noms inventés (« NOBROADCAST »).` },

{ id: 'entetes', t: 'QCM : que contient chaque en-tête ?', h: `
<b>Ethernet</b> (couche 2) : MAC destination, MAC source, Type (0x0800 IPv4, 0x0806 ARP, 0x86DD IPv6), données, FCS (contrôle d’erreur). Trunk : + étiquette 802.1Q (n° de VLAN).<br>
<b>IPv4</b> (20 octets mini) : version, longueur d’en-tête, type de service, longueur totale, identification, drapeaux DF / MF, décalage, <b>TTL</b>, protocole (1 ICMP, 6 TCP, 17 UDP, 89 OSPF), somme de contrôle, <b>IP source, IP destination</b>, options.<br>
<b>IPv6</b> (40 octets fixes) : version, classe de trafic, étiquette de flux, longueur, en-tête suivant, Hop Limit, adresses de 128 bits ; <b>pas</b> de somme de contrôle.<br>
<b>UDP</b> (8 octets) : <b>port source, port destination, longueur, somme de contrôle</b> — et c’est tout (ni séquence ni accusé).<br>
<b>TCP</b> (20 octets mini) : ports, <b>n° de séquence</b>, <b>n° d’acquittement (ACK)</b>, longueur, drapeaux SYN ACK FIN RST PSH URG, fenêtre, somme de contrôle, pointeur urgent, options (MSS).<br>
<b>ICMP</b> : type, code, somme de contrôle (+ identifiant et séquence pour le ping).<br>
À retenir : les <b>IP</b> sont dans l’en-tête IP (jamais dans TCP / UDP), les <b>MAC</b> dans la trame Ethernet (jamais dans IP), les <b>ports</b> dans TCP / UDP.` },

{ id: 'ipv4', t: 'Adresses IPv4 : les bases', h: `
<b>32 bits</b> = 4 octets de 0 à 255 = partie <b>réseau</b> + partie <b>hôte</b>. Le <b>masque</b> (bits à 1 = réseau) donne la frontière : 255.255.255.0 = <b>/24</b>. Dans chaque réseau, la 1re adresse = <b>adresse réseau</b> (hôte tout à 0), la dernière = <b>diffusion</b> (hôte tout à 1) : hôtes = 2<sup>h</sup> − 2.<br>
<b>Binaire</b> : poids 128 64 32 16 8 4 2 1 (168 = 128 + 32 + 8 = 10101000). Octets d’un masque : 128 · 192 · 224 · 240 · 248 · 252 · 254 · 255. <b>Hexa</b> (1 chiffre = 4 bits) : A = 10 (1010), B = 11, C = 12 (1100), D = 13, E = 14, F = 15 (1111) ; C0 = 192, A8 = 168, 64 = 100, FF = 255.<br>
<b>Classes</b> (masque par défaut) : A 1-126 /8 · B 128-191 /16 · C 192-223 /24 · D 224-239 multicast · E 240-255.<br>
<b>Privées</b> (interdites sur Internet → NAT) : <b>10.0.0.0/8</b> · <b>172.16.0.0/12</b> (172.16 à <b>172.31</b> ; 172.32 est publique) · <b>192.168.0.0/16</b>. Spéciales : 127.0.0.1 = soi-même · 169.254.x.x = DHCP a échoué (APIPA) · 0.0.0.0/0 = route par défaut · 255.255.255.255 = diffusion générale.` },

{ id: 'calcul', t: 'QCM : adresse réseau, diffusion ou hôte ?', h: `
<b>1.</b> Prends l’octet où le masque n’est ni 255 ni 0. <b>2.</b> <b>Pas</b> = 256 − cette valeur. <b>3.</b> <b>Réseau</b> = le plus grand multiple du pas ≤ l’octet de l’IP, octets suivants à 0. <b>4.</b> <b>Diffusion</b> = réseau + pas − 1, octets suivants à 255. <b>5.</b> Hôtes = de réseau + 1 à diffusion − 1. Ensuite : IP = réseau ? → adresse réseau · IP = diffusion ? → diffusion · sinon → hôte.<br>
<b>Ex.</b> 172.20.47.255/20 : masque 255.255.<b>240</b>.0, pas 16 → 47 est entre 32 et 47 → réseau 172.20.32.0, diffusion 172.20.47.255 → <b>diffusion</b>.<br>
<b>Ex.</b> 10.10.12.0/21 : masque 255.255.<b>248</b>.0, pas 8 → réseau 10.10.8.0, diffusion 10.10.15.255 → 10.10.12.0 est un <b>hôte</b> (même s’il finit par 0).<br>
<b>Ex.</b> 192.168.3.127/25 → bloc .0 à .127 → <b>diffusion</b> · 192.168.3.64/27 → pas 32, 64 = début de bloc → <b>réseau</b> · 10.200.5.9/8 → réseau 10.0.0.0, diffusion 10.255.255.255.<br>
« Adresse réseau de la machine X/n » = étape 3. « Réseau qui relie deux équipements » : même calcul sur l’une des deux adresses (10.9.9.13/30 et 10.9.9.14/30 → pas 4 → <b>10.9.9.12/30</b>). Un même nombre change de nature avec le masque : .255 n’est une diffusion que si c’est la fin du bloc.` },

{ id: 'masques', t: 'Tableau des masques', h: `
<table><tr><th>Octet du masque</th><th>Pas</th><th>2e octet</th><th>3e octet</th><th>4e octet : adresses / hôtes</th></tr>
<tr><td>128</td><td>128</td><td>/9</td><td>/17</td><td>/25 : 128 / 126</td></tr>
<tr><td>192</td><td>64</td><td>/10</td><td>/18</td><td>/26 : 64 / 62</td></tr>
<tr><td>224</td><td>32</td><td>/11</td><td>/19</td><td>/27 : 32 / 30</td></tr>
<tr><td>240</td><td>16</td><td>/12</td><td>/20</td><td>/28 : 16 / 14</td></tr>
<tr><td>248</td><td>8</td><td>/13</td><td>/21</td><td>/29 : 8 / 6</td></tr>
<tr><td>252</td><td>4</td><td>/14</td><td>/22</td><td>/30 : 4 / 2 (lien entre 2 routeurs)</td></tr>
<tr><td>254</td><td>2</td><td>/15</td><td>/23</td><td>—</td></tr>
<tr><td>255</td><td>1</td><td>/16</td><td>/24</td><td>/32 : une seule machine</td></tr></table>
Hôtes : /8 = 16 777 214 · /16 = 65 534 · /20 = 4 094 · /21 = 2 046 · /22 = 1 022 · /23 = 510 · /24 = 254. Adresses = 2<sup>32−n</sup>. Puissances de 2 : 2 · 4 · 8 · 16 · 32 · 64 · 128 · 256 · 512 · 1 024 · 2 048 · 4 096 · 8 192 · 16 384 · 32 768 · 65 536.` },

{ id: 'reserv', t: 'Exercice : cette adresse est-elle utilisable (réservation DHCP, poste fixe) ?', h: `
Pour <b>chaque</b> adresse, dans l’ordre : <b>1.</b> calcule le réseau et la diffusion avec le masque de l’énoncé · <b>2.</b> hors de ce réseau → <b>non</b> (autre réseau) · <b>3.</b> égale à l’adresse réseau ou à la diffusion → <b>non</b> · <b>4.</b> déjà prise (serveur DHCP, passerelle, DNS, WINS, imprimante… cités dans l’énoncé) → <b>non</b> · <b>5.</b> sinon <b>oui</b>, et précise si elle est dans l’étendue : sous Windows Server, une réservation se prend <b>dans</b> l’étendue ; ailleurs (Cisco, Linux), une adresse fixe se prend <b>hors</b> du pool. Écris la règle que tu suis.<br>
<b>Ex.</b> 255.255.248.0 (/21), serveur DHCP 10.1.8.5, étendue 10.1.10.1 → 10.1.11.254 : réseau 10.1.8.0, diffusion 10.1.15.255 →
<table><tr><td>10.1.8.0</td><td>non : adresse réseau</td><td>10.1.12.0</td><td>oui : hôte en /21</td></tr>
<tr><td>10.1.8.5</td><td>non : le serveur DHCP</td><td>10.1.15.255</td><td>non : diffusion</td></tr>
<tr><td>10.1.9.255</td><td>oui : hôte (hors étendue)</td><td>10.1.16.1</td><td>non : autre réseau</td></tr>
<tr><td>10.1.10.50</td><td>oui : dans l’étendue</td><td>10.1.11.254</td><td>oui, si elle n’est pas déjà louée</td></tr></table>` },

{ id: 'plan', t: 'Exercice : plan d’adressage (sous-réseaux, VLSM)', h: `
<b>Tous les sous-réseaux de même taille</b> : bits empruntés n = plus petit avec 2<sup>n</sup> ≥ nombre de sous-réseaux ; nouveau masque = ancien + n ; le k-ième commence à (k − 1) × pas. Ex. 10.0.0.0/8 en 16 → /12 = 255.240.0.0, pas 16 sur le 2e octet (10.0.0.0, 10.16.0.0…) · 192.168.254.0/24 en 4 → /26, pas 64.<br>
<b>VLSM (une taille par besoin)</b> : <b>1.</b> range les besoins du <b>plus grand au plus petit</b> · <b>2.</b> pour chacun, le plus petit bloc tel que hôtes + 2 ≤ bloc (si l’énoncé compte déjà le « nombre total d’adresses », bloc ≥ ce nombre) · <b>3.</b> pose les blocs à la suite, sans trou · <b>4.</b> liaisons entre routeurs en /30, à la fin · <b>5.</b> vérifie que tout tient dans le réseau de départ.<br>
<b>Ex.</b> 192.168.50.0/24 : 60 postes, 25, 12, et 2 liaisons entre routeurs →
<table><tr><th>Besoin</th><th>Bloc</th><th>Masque</th><th>Réseau</th><th>1re → dernière</th><th>Diffusion</th></tr>
<tr><td>60</td><td>64</td><td>/26 = .192</td><td>.0</td><td>.1 → .62</td><td>.63</td></tr>
<tr><td>25</td><td>32</td><td>/27 = .224</td><td>.64</td><td>.65 → .94</td><td>.95</td></tr>
<tr><td>12</td><td>16</td><td>/28 = .240</td><td>.96</td><td>.97 → .110</td><td>.111</td></tr>
<tr><td>liaison</td><td>4</td><td>/30 = .252</td><td>.112</td><td>.113 → .114</td><td>.115</td></tr>
<tr><td>liaison</td><td>4</td><td>/30</td><td>.116</td><td>.117 → .118</td><td>.119</td></tr></table>
Reste libre : .120 à .255. Pièges : 30 hôtes tiennent pile dans un /27, 31 non ; 15 hôtes → /27 (un /28 n’en a que 14). Le réseau de départ est-il privé ?` },

{ id: 'trame', t: 'QCM : adresses d’une trame, paquets d’un ping', h: `
<b>Vers une machine du même réseau</b> : MAC destination = la machine (trouvée par ARP), IP destination = la machine.<br>
<b>Vers une machine d’un autre réseau</b> (même un switch ou un serveur derrière un routeur) : <b>MAC destination = la passerelle</b> (le routeur), <b>IP destination = la machine finale</b>. À chaque routeur, la trame est refaite (les MAC changent), le paquet garde ses IP (sauf NAT). Diffusion MAC = FF:FF:FF:FF:FF:FF (requête ARP, DHCP Discover).<br>
<b>« ping nom », caches vides</b> : 1. <b>ARP</b> (MAC de la passerelle, ou du serveur DNS s’il est dans le réseau) → 2. <b>DNS</b> (UDP 53, dans un paquet IP) → 3. <b>ICMP</b> demande d’écho (dans IP). <b>Pas de TCP</b>. Pour une <b>page web</b> : ensuite TCP vers le port 80 (SYN → SYN+ACK → ACK) puis <code>GET / HTTP/1.1</code> → <code>200 OK</code>.<br>
DNS local en panne (machine éteinte) : ARP sans réponse, puis on passe au DNS secondaire.` },

{ id: 'trunk', t: 'QCM et exercice : VLAN, quels ports en trunk ?', h: `
<b>1 VLAN = 1 réseau IP = 1 domaine de diffusion.</b> Deux VLAN ne se parlent que par un routeur (router-on-a-stick, une interface par VLAN) ou un switch de niveau 3 (interfaces VLAN + routage). Étiquette 802.1Q : 4 octets, n° de VLAN sur 12 bits (1 à 4094) ; VLAN natif (non étiqueté) = 1.<br>
<b>Méthode « trunk ou access ? »</b> : un lien est en <b>trunk</b> s’il doit transporter <b>plusieurs VLAN</b>. <b>1.</b> Note les VLAN présents derrière chaque switch. <b>2.</b> Switch ↔ switch qui partagent plusieurs VLAN → trunk (des deux côtés). <b>3.</b> Switch ↔ routeur ou pare-feu qui route plusieurs VLAN (sous-interfaces) → trunk des deux côtés. <b>4.</b> Port vers un PC, un serveur, une imprimante → access (1 VLAN). <b>5.</b> Routeur ↔ routeur, ou réseau d’un seul VLAN → pas de trunk. <b>6.</b> Borne Wi-Fi avec plusieurs réseaux (SSID) → trunk.<br>
Les VLAN doivent exister sur <b>tous</b> les switchs traversés. Piège : un port de switch relié au routeur peut ne pas avoir de numéro sur le schéma, mais il doit être en trunk lui aussi.` },

{ id: 'ipv6', t: 'Exercice : IPv6 (compacter, étendre, préfixe, comparer à IPv4)', h: `
<b>128 bits</b> = 8 groupes de 4 chiffres hexa. <b>Compacter</b> : 1) enlève les 0 en tête de chaque groupe ; 2) remplace <b>une seule fois</b> la plus longue suite de groupes à 0 par « :: ». Ex. 2001:0DB8:0000:0000:0008:0800:200C:417A → <b>2001:DB8::8:800:200C:417A</b>.<br>
<b>Étendre</b> : « :: » = 8 − (groupes écrits) groupes de 0000, puis chaque groupe sur 4 chiffres. Ex. FE80::1:0:0:2AB (5 écrits → 3) → <b>FE80:0000:0000:0000:0001:0000:0000:02AB</b>.<br>
<b>Invalide</b> (à signaler) : deux « :: », plus de 8 groupes, moins de 8 sans « :: », un groupe de 5 chiffres ou une lettre après F.<br>
<b>Réseau</b> d’une adresse /64 = ses 4 premiers groupes : 2001:db8:a:1::5/64 → <b>2001:db8:a:1::/64</b>. <b>Même réseau ?</b> Compare les bits du préfixe : 2001:db8:a:1::1/64 et 2001:db8:a:10::1/64 → 4e groupe 0001 ≠ 0010 → <b>non</b>. /48 = 3 groupes ; un /48 contient 65 536 réseaux /64.<br>
<b>Types</b> : FE80::/10 lien local (sur chaque interface) · FC00::/7 privée (ULA) · 2000::/3 publique · FF00::/8 multicast (FF02::1 tous, FF02::2 routeurs) · ::1 soi-même. <b>EUI-64</b> : MAC coupée en 2 + FFFE au milieu + 2e chiffre hexa ± 2 (00 ↔ 02) : 00-60-5C-47-44-EC → FE80::260:5CFF:FE47:44EC.
<table><tr><th></th><th>IPv4</th><th>IPv6</th></tr>
<tr><td>Adresse</td><td>32 bits, décimal pointé</td><td>128 bits, 8 groupes hexa</td></tr>
<tr><td>En-tête</td><td>20 à 60 octets, somme de contrôle</td><td>40 octets fixes, sans somme</td></tr>
<tr><td>Durée de vie</td><td>TTL</td><td>Hop Limit</td></tr>
<tr><td>Diffusion</td><td>broadcast</td><td>aucune : multicast, anycast</td></tr>
<tr><td>IP → MAC</td><td>ARP</td><td>NDP (ICMPv6)</td></tr>
<tr><td>Config. auto</td><td>DHCP</td><td>SLAAC, DHCPv6</td></tr>
<tr><td>Fragmentation</td><td>émetteur ou routeurs</td><td>émetteur seulement</td></tr>
<tr><td>NAT</td><td>indispensable (pénurie)</td><td>inutile en principe</td></tr></table>` },

{ id: 'faits', t: 'Faits à connaître pour le QCM', h: `
<b>Ports</b> : FTP 20/21 · SSH 22 · Telnet 23 · SMTP 25 · DNS 53 · DHCP 67/68 · TFTP 69 · HTTP 80 · POP3 110 · IMAP 143 · HTTPS 443 · RIP 520. <b>UDP</b> : DNS, DHCP, TFTP, RIP, voix. <b>TCP</b> : le reste.<br>
<b>TCP</b> : ouverture SYN → SYN+ACK → ACK ; ack = numéro du prochain octet attendu ; fenêtre = contrôle de flux ; MSS = 1 460 (1 500 − 40). <b>ICMP</b> : type 0 réponse d’écho · 3 destination inaccessible (code 0 réseau, 1 hôte, 3 port, 4 fragmentation, 13 filtrage) · 5 redirection · 8 demande d’écho · 11 TTL dépassé. TTL de départ : Windows 128, Linux 64, Cisco 255 ; −1 par routeur.<br>
<b>Routage</b> : distance administrative connecté 0, statique 1, OSPF 110, RIP 120 ; codes C, L, S, S*, R, O. <b>STP</b> : racine = plus petit identifiant (priorité 32 768 puis MAC) ; coûts 1 Gbit/s = 4, 100 Mbit/s = 19, 10 Mbit/s = 100 ; blocage → écoute → apprentissage → acheminement (jusqu’à 50 s).<br>
<b>Câbles</b> : PC, serveur, routeur ↔ switch, hub = <b>droit</b> ; même famille (PC-routeur, switch-switch, routeur-routeur) = <b>croisé</b> ; console = renversé. Fibre monomode (9 µm, laser, loin) / multimode (50-62,5 µm, LED). RJ45 cuivre : 100 m.<br>
<b>Domaines</b> : hub = 1 domaine de collision ; switch = 1 par port, 1 seul de diffusion (par VLAN) ; routeur = coupe la diffusion. <b>HTTP</b> : 200 OK, 301 / 302 redirection, 404 introuvable, 500 erreur serveur ; GET lire, POST envoyer. <b>Mail</b> : SMTP envoie, POP3 télécharge, IMAP laisse sur le serveur.<br>
<b>Débit</b> (si calcul) : émission = taille ÷ débit ; aller simple = distance ÷ vitesse ; envoyer-attendre = données ÷ (F/C + 2 × propagation + Ack/C).` },

{ id: 'schema', verso: true, t: 'Lire un schéma avant de répondre', h: `
<b>1.</b> Repère chaque <b>réseau</b> : un réseau par câble entre deux routeurs, par LAN derrière un routeur, par VLAN ; note son adresse et son masque (souvent écrits sur le schéma : 192.168.10.0/30, « VLAN 20 : 192.168.2.0/27 »). <b>2.</b> Pour chaque routeur, pare-feu ou switch N3 : liste ses interfaces et l’adresse qu’il a dans chaque réseau. <b>3.</b> Repère la <b>sortie vers Internet</b> (box, modem, routeur du FAI) et les liaisons principales / de secours avec leur débit. <b>4.</b> Note ce qui manque ou cloche (adresse absente, adresse hors de son réseau, équipement cité mais pas dessiné) : à signaler dans ta copie. <b>5.</b> La passerelle d’un réseau = l’adresse du routeur dans ce réseau (souvent la première ou la dernière).` },

{ id: 'routage', t: 'Exercice : table de routage (routeur, pare-feu, switch N3)', h: `
<b>Formats</b> : TD = réseau (CIDR) · passerelle (vide si connecté) · interface = <b>ton</b> IP sur le lien de sortie. DS (style Windows) = réseau · masque · passerelle · interface · métrique ; connecté : passerelle = interface = ton IP.<br>
<b>1.</b> Une ligne par réseau <b>connecté</b> (une par interface ou par VLAN). <b>2.</b> Chaque réseau <b>derrière un autre routeur</b> : passerelle = adresse de <b>ce voisin</b> sur le lien qui y mène ; interface = ta propre adresse sur ce lien. <b>3.</b> <b>Internet</b> (et tout le reste) : <b>0.0.0.0/0</b> vers le routeur d’accès, la box ou le modem (adresse absente ? dis-le et prends une adresse libre de ce lien). <b>4.</b> Vérifie le <b>retour</b> : chaque routeur traversé doit connaître le réseau d’origine.<br>
<b>Pare-feu</b> : ses réseaux connectés (LAN, DMZ, lien Internet) + les réseaux internes via le routeur ou le switch N3 interne + défaut vers Internet. <b>Switch N3 central</b> : tous ses VLAN connectés + défaut vers le pare-feu.<br>
<b>Ex.</b> R1 : LAN 192.168.1.0/24 (R1 = .254), lien 10.0.0.0/30 vers R2 (R1 .1, R2 .2) ; derrière R2 : 192.168.2.0/24 et Internet (R2 80.10.10.2, FAI 80.10.10.1, réseau 80.10.10.0/30).
<table><tr><th colspan="3">Table de R1</th></tr><tr><th>Réseau</th><th>Passerelle</th><th>Interface</th></tr>
<tr><td>192.168.1.0/24</td><td>— (connecté)</td><td>192.168.1.254</td></tr>
<tr><td>10.0.0.0/30</td><td>— (connecté)</td><td>10.0.0.1</td></tr>
<tr><td>0.0.0.0/0</td><td>10.0.0.2</td><td>10.0.0.1</td></tr></table>
(la route par défaut couvre 192.168.2.0/24 et Internet)
<table><tr><th colspan="3">Table de R2</th></tr><tr><th>Réseau</th><th>Passerelle</th><th>Interface</th></tr>
<tr><td>192.168.2.0/24</td><td>— (connecté)</td><td>192.168.2.254</td></tr>
<tr><td>10.0.0.0/30</td><td>— (connecté)</td><td>10.0.0.2</td></tr>
<tr><td>80.10.10.0/30</td><td>— (connecté)</td><td>80.10.10.2</td></tr>
<tr><td>192.168.1.0/24</td><td>10.0.0.1</td><td>10.0.0.2</td></tr>
<tr><td>0.0.0.0/0</td><td>80.10.10.1</td><td>80.10.10.2</td></tr></table>
Résumer plusieurs routes en une (ex. 192.168.0.0/21) : seulement si tous les sous-réseaux couverts existent derrière ce voisin, sinon boucle possible. Le routeur choisit la route au <b>masque le plus long</b>.` },

{ id: 'choix', t: 'Exercice : choisir un routage et le justifier', h: `
<table><tr><th></th><th>Statique</th><th>RIP</th><th>OSPF</th></tr>
<tr><td>Principe</td><td>routes écrites à la main</td><td>vecteur de distance : on répète ce que disent les voisins</td><td>état de liens : chacun a la carte complète (Dijkstra)</td></tr>
<tr><td>Métrique</td><td>—</td><td>nombre de sauts (15 max)</td><td><b>coût</b> = 100 Mbit/s ÷ débit</td></tr>
<tr><td>Panne d’un lien</td><td>ne s’adapte pas</td><td>s’adapte, lentement</td><td>s’adapte vite</td></tr>
<tr><td>Pour</td><td>petit réseau, 1 sortie</td><td>petit réseau simple</td><td>réseau moyen / grand, débits différents</td></tr></table>
<b>« Routage adaptatif », liaisons de secours plus lentes</b> → <b>OSPF</b>. Phrase type : « OSPF est dynamique (il recalcule les routes en cas de panne) et son coût dépend du débit : une liaison de secours à 4 Mbit/s coûte 25, une liaison principale à 100 Mbit/s ou plus coûte 1 ; le trafic suit les principales et ne bascule sur le secours qu’en cas de panne. RIP, qui compte les sauts, préférerait 1 saut lent à 2 sauts rapides. » Avec des liens de plus de 100 Mbit/s : <code>auto-cost reference-bandwidth</code> sur tous les routeurs.<br>
<b>RIP</b> : annonces toutes les 30 s, 16 = inaccessible, distance administrative 120, v2 + <code>no auto-summary</code>. <b>OSPF</b> : distance administrative 110, zone 0 = dorsale, router-id, DR/BDR élus sur les réseaux Ethernet partagés (plus haute priorité, puis plus haut router-id). Coûts OSPF : 10 Mbit/s = 10 · 100 Mbit/s et plus = 1 · série 1 544 kbit/s = 64.` },

{ id: 'vlanex', t: 'Exercice : restructurer un site avec des VLAN', h: `
Situation type : deux services (ex. « administratif » et « production ») mélangés dans deux bâtiments, chaque service doit avoir son propre réseau. Réponse « sans les commandes » :<br>
<b>Switchs</b> : <b>1.</b> créer les VLAN (numéro + nom) sur <b>tous</b> les switchs · <b>2.</b> mettre chaque port d’accès dans le VLAN de son utilisateur · <b>3.</b> passer en <b>trunk 802.1Q</b> le lien entre les bâtiments et le port vers le routeur.<br>
<b>Routeur</b> : <b>4.</b> une <b>sous-interface par VLAN</b> (encapsulation 802.1Q + adresse = passerelle du réseau, ex. 192.168.3.1 et 192.168.6.1) · <b>5.</b> annoncer le nouveau réseau (dans RIP / OSPF, ou routes statiques sur les autres routeurs) · <b>6.</b> <b>relais DHCP</b> sur la sous-interface du VLAN qui n’a pas le serveur DHCP.<br>
<b>Services</b> : <b>7.</b> nouvelle étendue DHCP pour le nouveau réseau (§{dhcpex}) · <b>8.</b> les serveurs gardent leur adresse ; éventuellement des règles de filtrage (ACL) entre VLAN.` },

{ id: 'dhcpex', t: 'Exercice : configurer ou adapter le DHCP', h: `
<b>Une étendue par réseau</b>, avec : plage d’adresses (assez grande pour tous les postes, avec une marge ; sans les adresses fixes) · masque · <b>passerelle = l’adresse du routeur dans CE réseau</b> · serveurs DNS (internes si demandé) · durée du bail (option : WINS, nom de domaine).<br>
« Passerelle = <b>dernière adresse possible</b> » = diffusion − 1 : 192.168.1.0/24 → 192.168.1.254 · 172.20.0.0/22 → 172.20.3.254 · 10.5.4.0/23 → 10.5.5.254.<br>
<b>Services en plus</b> : serveur DHCP dans un autre réseau → <b>relais DHCP</b> sur l’interface du routeur (ou du pare-feu) <b>côté clients</b> (Cisco : <code>ip helper-address</code> IP du serveur), car le Discover est une diffusion qui ne traverse pas les routeurs ; pare-feu entre les deux → autoriser DHCP (UDP 67 / 68). Passerelle redondante (HSRP) → l’étendue donne l’<b>IP virtuelle</b>. Exclure les adresses fixes (serveurs, routeurs, imprimantes) ; réservation = une IP toujours donnée à la même MAC.<br>
<b>Ex.</b> nouveau réseau 192.168.6.0/24, serveur DHCP en 192.168.3.3 : étendue 192.168.6.100 → 192.168.6.199, masque 255.255.255.0, passerelle 192.168.6.1, DNS 192.168.3.4 + relais vers 192.168.3.3 sur l’interface 192.168.6.1.<br>
DORA : Discover (diffusion) → Offer → Request → ACK ; client UDP 68, serveur 67 ; renouvellement à 50 % du bail ; pas de réponse → 169.254.x.x.` },

{ id: 'panne', t: 'Exercice : tolérance de panne', h: `
<table><tr><th>Ce qui peut tomber</th><th>Solution et ce qu’il faut configurer</th></tr>
<tr><td>la passerelle (routeur du LAN)</td><td>2e routeur + <b>HSRP</b> (Cisco) ou <b>VRRP</b> (standard, marques différentes) : même groupe sur les deux, <b>IP virtuelle</b> (≠ IP réelles) = passerelle des postes (étendues DHCP + postes fixes), priorité plus haute + <b>preempt</b> sur le principal, suivi (track) de son lien WAN. Le 2e routeur reprend la config du 1er (sous-interfaces, relais DHCP, routage).</td></tr>
<tr><td>le routeur ou la liaison Internet</td><td>2e routeur sur une 2e liaison + HSRP / VRRP côté pare-feu, route par défaut du pare-feu vers l’IP virtuelle ; ou routage dynamique</td></tr>
<tr><td>un lien entre switchs</td><td>liens en double + <b>STP</b> (ou deux switchs vus comme un seul : VSS)</td></tr>
<tr><td>un serveur DNS · un serveur web</td><td>2 serveurs de noms (primaire + secondaire) · 2 serveurs web + <b>DNS round-robin</b></td></tr></table>
<b>Vérifie la place</b> : HSRP sur un lien demande 2 IP réelles + 1 virtuelle + les autres équipements. Un <b>/30</b> n’a que 2 adresses → passe en <b>/29</b> (6 adresses). Sur un /30 existant, le nouveau routeur prend l’adresse de l’ancien : on ne met pas 3 équipements sur un /30.<br>
HSRP : priorité 100 par défaut (la plus haute = actif), hello 3 s, bascule en 10 s, MAC virtuelle 0000.0c07.acXX.` },

{ id: 'dns', t: 'Exercice : DNS (zone, IPv6, round-robin)', h: `
<b>Enregistrements</b> : A (nom → IPv4) · <b>AAAA</b> (nom → IPv6) · CNAME (alias vers un autre nom) · MX (serveur de mail du domaine) · NS (serveur de noms de la zone) · SOA (fiche de la zone) · PTR (inverse : IP → nom).
<div class="demo">$TTL 86400
site.fr.  IN SOA ns1.site.fr. admin.site.fr. (
          2026110402  ; serial : +1 à chaque modif
          1D 1H 1W 3H ) ; refresh retry expire nég.
site.fr.  IN NS    ns1.site.fr.
ns1       IN A     203.0.113.10
ns1       IN AAAA  2001:db8:10::10
www       IN A     203.0.113.20
www       IN A     203.0.113.21 ; 2 A = round-robin
www       IN AAAA  2001:db8:10::20
www       IN AAAA  2001:db8:10::21
intranet  IN CNAME www
site.fr.  IN MX 10 mail.site.fr.</div>
<b>Prendre en compte IPv6</b> : un <b>AAAA</b> pour chaque serveur qui doit répondre en IPv6 (web, serveurs de noms, mail) + <b>incrémenter le serial</b> (sinon le secondaire ne recopie pas). Un CNAME suit tout seul.<br>
<b>Round-robin</b> : plusieurs A (et AAAA) pour un nom → répartition de charge ; + pas de matériel, serveurs n’importe où ; − un changement n’est vu qu’après le TTL des caches, et un serveur en panne reçoit encore des clients.<br>
<b>Résilience</b> : au moins 2 serveurs de noms, sur des sites, sous-réseaux et équipements différents. <b>Primaire</b> = on modifie ; <b>secondaire</b> = copie (transfert de zone). Requêtes UDP 53, transferts TCP 53 ; client → serveur récursif, serveur → serveurs itératif. Nom complet (FQDN) = finit par un point ; sans point = relatif à la zone.` },

{ id: 'archi', t: 'Pare-feu, DMZ et NAT', h: `
<b>DMZ</b> = zone des serveurs visibles d’Internet (web, mail, DNS public), séparée du LAN par le pare-feu : un serveur piraté ne donne pas accès au LAN. <b>Pare-feu</b> : règles par zone (LAN → Internet autorisé, Internet → DMZ seulement les ports utiles : 80, 443, 25, 53, Internet → LAN interdit). <b>Hébergement externalisé</b> (IaaS) : les serveurs sont chez un prestataire, reliés aux sites par le réseau de l’opérateur (MPLS).<br>
<b>NAT</b> : le routeur ou le pare-feu remplace l’IP privée par une IP publique. Statique (1 ⟷ 1, pour un serveur) · dynamique (pool) · <b>PAT</b> (toute l’entreprise derrière 1 IP publique, distinguée par les ports) · redirection de port (port public → serveur interne). inside = LAN, outside = Internet. Cisco : <code>ip nat inside</code> / <code>ip nat outside</code> sur les interfaces, <code>access-list 1 permit 192.168.1.0 0.0.0.255</code>, <code>ip nat inside source list 1 interface g0/1 overload</code>. Masque générique (wildcard) = 255.255.255.255 − masque (/24 → 0.0.0.255, /30 → 0.0.0.3).` },

{ id: 'autres', t: 'Autres notions possibles au QCM', h: `
<b>Communications</b> : unicast (1 → 1), broadcast = diffusion (1 → tous), multicast (1 → un groupe), anycast (1 → le plus proche d’un groupe). <b>Commutation</b> : de circuits (ligne réservée, ancien téléphone), de messages, de <b>paquets</b> (Internet), circuit virtuel. <b>Accès</b> : CSMA/CD (Ethernet câblé, détecte les collisions), CSMA/CA (Wi-Fi, les évite), jeton. <b>Topologie</b> physique (câbles : étoile, bus, anneau, maillée) ≠ logique. Normes d’Internet : IETF → RFC (RFC 1918 = adresses privées).<br>
<b>Switch</b> : apprend la MAC <b>source</b> de chaque trame ; inonde si la MAC destination est inconnue ou en diffusion ; cut-through (rapide) ou store-and-forward (vérifie). <b>Routeur</b> : relie des réseaux, bloque la diffusion. <b>Compter</b> : domaines de diffusion = interfaces de routeur utilisées (ou VLAN) ; de collision = 1 par câble branché sur un switch ou un routeur (un hub et ses machines = 1).<br>
<b>STP, élection</b> : 1. pont racine = plus petit identifiant ; 2. chaque autre switch : 1 port racine (vers la racine, coût le plus faible) ; 3. chaque lien : 1 port désigné ; 4. le reste est bloqué. Égalité → plus petit identifiant de l’émetteur, puis plus petit n° de port. <code>spanning-tree vlan 1 priority 4096</code> pour imposer la racine.<br>
<b>DNS</b> : 13 serveurs racine ; cache gardé pendant le TTL ; PTR inverse dans in-addr.arpa (192.168.2.1 → 1.2.168.192.in-addr.arpa). <b>DHCP</b> : bail renouvelé à 50 % puis 87,5 %. <b>HTTP</b> 1.0 = une connexion par requête, 1.1 = connexion persistante + en-tête Host ; HTTPS = HTTP + TLS (443). <b>SMTP</b> : HELO, MAIL FROM, RCPT TO, DATA, « . » seul = fin, QUIT ; réponses 2xx OK, 3xx j’attends la suite, 4xx réessaie plus tard, 5xx échec définitif (550 boîte inconnue). <b>SDN</b> : un contrôleur central configure tout le réseau ; API REST (GET lire, POST créer, PUT modifier, DELETE supprimer), réponses en JSON, ticket puis en-tête X-Auth-Token.<br>
<b>IPv6</b> : NDP = RS / RA (routeur) et NS / NA (voisin) ; SLAAC = préfixe annoncé + EUI-64 ; DHCPv6 UDP 546 / 547. <b>RIP</b> : split horizon (ne pas renvoyer une route à celui qui l’a donnée), route poisoning (annoncer à 16 un réseau perdu), passive-interface (n’envoie plus, écoute encore). <b>OSPF</b> : voisins si même zone, mêmes timers (Hello 10 s), même sous-réseau ; états Down → Init → 2-Way → ExStart → Exchange → Loading → Full.` },

{ id: 'cisco', t: 'Commandes Cisco (si on te les demande)', h: `
<code>enable</code> → <code>configure terminal</code> → <code>hostname R1</code> · <code>interface g0/0</code> → <code>ip address 192.168.1.254 255.255.255.0</code> → <code>no shutdown</code> · <code>ip route 192.168.2.0 255.255.255.0 10.0.0.2</code> · <code>ip route 0.0.0.0 0.0.0.0 10.0.0.2</code> · <b>VLAN</b> : <code>vlan 10</code> → <code>name ADM</code> · <code>switchport mode access</code> + <code>switchport access vlan 10</code> · <code>switchport mode trunk</code> · <b>sous-interface</b> : <code>interface g0/0.10</code> → <code>encapsulation dot1Q 10</code> → <code>ip address …</code> · <b>DHCP</b> : <code>ip dhcp pool LAN</code> → <code>network</code>, <code>default-router</code>, <code>dns-server</code> · <code>ip dhcp excluded-address</code> · <code>ip helper-address 192.168.3.3</code> · <b>RIP</b> : <code>router rip</code> → <code>version 2</code> → <code>network 192.168.1.0</code> → <code>no auto-summary</code> · <b>OSPF</b> : <code>router ospf 1</code> → <code>network 192.168.1.0 0.0.0.255 area 0</code> · <b>HSRP</b> : <code>standby 1 ip 192.168.1.254</code>, <code>standby 1 priority 110</code>, <code>standby 1 preempt</code> · <b>STP</b> : <code>spanning-tree vlan 1 priority 4096</code> · <code>copy running-config startup-config</code>.<br>
<b>Vérifier</b> : <code>show ip interface brief</code> · <code>show ip route</code> · <code>show vlan brief</code> · <code>show interfaces trunk</code> · <code>show standby brief</code> · <code>show ip ospf neighbor</code>. <b>PC</b> : <code>ipconfig</code>, <code>ping</code>, <code>tracert</code>, <code>arp -a</code>, <code>nslookup</code>.` },

{ id: 'pieges', warn: true, t: 'Pièges fréquents', h: `
• En /22 ou /23, une adresse en .255 ou .0 peut être un <b>hôte</b> : calcule toujours. • 172.32 = public. • 15 hôtes → /27 ; 4 sous-réseaux d’un /24 → /26 ; 16 sous-réseaux d’un /8 → /12. • Vers une autre machine distante : MAC = passerelle, IP = destination. • ping = ARP + DNS + ICMP, pas de TCP. • UDP n’a ni séquence ni ACK. • Trunk = plusieurs VLAN, y compris vers le routeur. • DHCP dans un autre réseau → <b>relais</b>. • HSRP : IP virtuelle ≠ IP réelles, et c’est elle que donne le DHCP. • Un /30 = 2 adresses seulement. • IPv6 dans le DNS → AAAA + <b>serial</b>. • Liaisons de secours lentes → OSPF. • Route vers Internet = 0.0.0.0/0. • Pense au <b>retour</b> dans les tables de routage. • Une coquille dans l’énoncé : signale-la.` },

{ id: 'sigles', t: 'Les sigles en clair', h: `
<div class="f-gloss">
<b>ACK</b> accusé de réception · <b>ACL</b> liste de filtrage · <b>APIPA</b> adresse 169.254 quand DHCP échoue · <b>ARP</b> trouve la MAC d’une IP · <b>BDR / DR</b> routeur désigné de secours / désigné (OSPF) · <b>CIDR</b> notation /n · <b>CNAME</b> alias DNS · <b>DHCP</b> attribution automatique d’adresses · <b>DMZ</b> zone des serveurs visibles d’Internet · <b>DNS</b> annuaire nom → IP · <b>DORA</b> Discover, Offer, Request, ACK · <b>FAI</b> fournisseur d’accès · <b>FCS</b> contrôle d’erreur d’une trame · <b>FHRP</b> redondance de passerelle · <b>FQDN</b> nom complet · <b>GLBP, HSRP</b> FHRP Cisco · <b>IaaS</b> serveurs hébergés chez un prestataire · <b>ICMP</b> erreurs et ping · <b>IMAP</b> lire ses mails sur le serveur · <b>LAN / WAN</b> réseau local / étendu · <b>LP / LS</b> liaison principale / de secours · <b>MAC</b> adresse physique (48 bits) · <b>MPLS</b> réseau d’opérateur entre sites · <b>MSS</b> données max d’un segment · <b>MTU</b> paquet max (1 500) · <b>MX</b> serveur de mail (DNS) · <b>NAT / PAT</b> traduction d’adresses / avec les ports · <b>NDP</b> ARP d’IPv6 · <b>NS</b> serveur de noms · <b>OSI</b> modèle en 7 couches · <b>OSPF</b> routage par coût · <b>PDU</b> nom des données d’une couche · <b>PIX</b> pare-feu Cisco · <b>POP3</b> rapatrier ses mails · <b>PTR</b> DNS inverse · <b>RIP</b> routage par sauts · <b>RSTP</b> STP rapide · <b>SGBD</b> base de données · <b>SLAAC</b> autoconfiguration IPv6 · <b>SMTP</b> envoi de mail · <b>SOA</b> fiche d’une zone DNS · <b>SSH</b> accès à distance chiffré · <b>SSID</b> nom d’un réseau Wi-Fi · <b>STP</b> anti-boucle (aussi : câble blindé) · <b>TCP / UDP</b> transport fiable / rapide · <b>TTL</b> durée de vie · <b>ULA</b> IPv6 privée · <b>VLAN</b> réseau virtuel · <b>VLSM</b> masques de tailles différentes · <b>VRRP</b> FHRP standard · <b>VSS</b> 2 switchs vus comme un seul · <b>WINS</b> ancien service de noms Windows</div>` }
];

/* index « je dois… → section » : ce qu'on cherche le jour du contrôle, et où le trouver */
window.FICHE_INDEX = [
  ['méthode générale', 'avant'], ['à quelle couche ?', 'couches'], ['quel protocole fait quoi ?', 'roles'], ['contenu d’un en-tête', 'entetes'],
  ['bases IPv4, privées, binaire', 'ipv4'], ['réseau, diffusion ou hôte ?', 'calcul'], ['masques, pas, hôtes', 'masques'],
  ['adresse utilisable / réservable', 'reserv'], ['plan d’adressage, VLSM', 'plan'], ['MAC / IP d’une trame, paquets d’un ping', 'trame'],
  ['VLAN, ports en trunk', 'trunk'], ['IPv6, IPv4 contre IPv6', 'ipv6'], ['ports, ICMP, câbles…', 'faits'], ['lire un schéma', 'schema'], ['table de routage', 'routage'], ['choisir un routage', 'choix'],
  ['restructurer avec des VLAN', 'vlanex'], ['configurer le DHCP, relais', 'dhcpex'], ['tolérance de panne, HSRP', 'panne'],
  ['DNS, zone, AAAA, round-robin', 'dns'], ['pare-feu, DMZ, NAT', 'archi'], ['autres notions (STP, SMTP, SDN…)', 'autres'], ['commandes Cisco', 'cisco'],
  ['pièges', 'pieges'], ['un sigle', 'sigles']
];
(function () {
  var S = window.FICHE_SECTIONS, num = {};
  S.forEach(function (s, i) { num[s.id] = i + 1; s.t = (i + 1) + '. ' + s.t; });
  S.forEach(function (s) { s.h = s.h.replace(/§\{([\w-]+)\}/g, function (m, id) { return '§' + num[id]; }); });
  var cut = S.map(function (s) { return !!s.verso; }).indexOf(true);
  window.FICHE_INDEX_HTML = '<div class="f-index"><b class="f-print-only">FICHE DE RÉVISION RÉSEAUX — </b><b>Je dois… → section</b> (recto : 1 à ' + cut + ', QCM et adresses · verso : ' + (cut + 1) + ' à ' + S.length + ', exercices de conception) · ' + window.FICHE_INDEX.map(function (e) {
    return '<span class="f-ix" data-f="' + e[1] + '">' + e[0] + ' <b>' + num[e[1]] + '</b></span>';
  }).join(' · ') + '</div>';
})();
/* recto = jusqu'à la première section marquée verso, verso = le reste (saut de page entre les deux à l'impression) */
(function () {
  var html = function (s) { return '<div class="f-sec' + (s.warn ? ' f-warn' : '') + '" id="f-' + s.id + '"><h4>' + s.t + '</h4>' + s.h + '</div>'; };
  var cut = window.FICHE_SECTIONS.map(function (s) { return !!s.verso; }).indexOf(true);
  if (cut < 0) cut = window.FICHE_SECTIONS.length;
  window.FICHE_RECTO = window.FICHE_SECTIONS.slice(0, cut).map(html).join('');
  window.FICHE_VERSO = window.FICHE_SECTIONS.slice(cut).map(html).join('');
  window.FICHE = window.FICHE_RECTO + window.FICHE_VERSO;
})();
