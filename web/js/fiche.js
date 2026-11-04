/* Fiche de révision (affichée par #/fiche) : une feuille A4 recto-verso à l'impression, sommaire cliquable à l'écran.
   Chaque section : id, titre (t), contenu HTML (h), encadré d'alerte (warn). */
window.FICHE_SECTIONS = [

{ id: 'bases', t: '1. Le réseau en une minute', h: `
<b>Réseau</b> = des machines reliées qui échangent des données. <b>Protocole</b> = les règles communes pour se comprendre (comme une langue + la politesse). <b>Architecture</b> = l’organisation de l’ensemble. <b>LAN</b> = réseau local (un bâtiment), <b>WAN</b> = réseau étendu (entre sites, Internet). <b>Hôte</b> = une machine (PC, serveur). <b>Passerelle</b> = le routeur par lequel on sort de son réseau.<br>
<b>4 façons d’envoyer</b> : unicast (1 → 1), broadcast = diffusion (1 → tous), multicast (1 → un groupe), anycast (1 → le plus proche d’un groupe).<br>
<b>Topologie</b> physique (où sont les câbles : étoile, bus, anneau, maillée) ≠ logique (comment circulent les données).<br>
<b>Commutation</b> : de circuits (une ligne réservée de bout en bout, l’ancien téléphone) · de messages (le message entier de nœud en nœud) · de <b>paquets</b> (message découpé, chaque paquet porte ses adresses : c’est Internet) · circuit virtuel (chemin logique fixé au début de l’échange).<br>
<b>Accès au support</b> : CSMA/CD (Ethernet filaire : on écoute, on émet, on détecte les collisions) · CSMA/CA (Wi-Fi : on évite les collisions) · jeton · interrogation (polling).<br>
<b>Performances</b> : débit, latence des équipements, propagation, nombre d’équipements traversés, surcharge (en-têtes, accusés), pertes.<br>
Les normes d’Internet sont publiées par l’<b>IETF</b> sous forme de <b>RFC</b> (ex. RFC 1918 = adresses privées).` },

{ id: 'osi', t: '2. Modèles OSI (7 couches) et TCP/IP (4 couches)', h: `
<table><tr><th>N°</th><th>Couche OSI : son rôle</th><th>Nom des données (PDU)</th><th>Exemples</th><th>TCP/IP</th></tr>
<tr><td>7</td><td>Application : services pour les logiciels</td><td rowspan="3">Données</td><td>HTTP, DNS, SMTP, DHCP</td><td rowspan="3">Application</td></tr>
<tr><td>6</td><td>Présentation : format, chiffrement, compression</td><td>TLS, JPEG</td></tr>
<tr><td>5</td><td>Session : ouvre et ferme le dialogue</td><td>—</td></tr>
<tr><td>4</td><td>Transport : découpe, fiabilité, <b>ports</b></td><td>Segment</td><td>TCP, UDP</td><td>Transport</td></tr>
<tr><td>3</td><td>Réseau : adresse <b>IP</b>, choix du chemin</td><td>Paquet</td><td>IP, ICMP · routeur</td><td>Internet</td></tr>
<tr><td>2</td><td>Liaison : adresse <b>MAC</b>, d’un équipement au suivant</td><td>Trame</td><td>Ethernet, 802.1Q · switch</td><td rowspan="2">Accès réseau</td></tr>
<tr><td>1</td><td>Physique : bits sur le support</td><td>Bit</td><td>câble, fibre · hub</td></tr></table>
Mnémo (1 → 7) : « <b>P</b>our <b>L</b>e <b>R</b>éseau, <b>T</b>out <b>S</b>e <b>P</b>asse <b>A</b>utomatiquement ». La couche N rend service à la couche N+1 et utilise la couche N−1 ; elle dialogue avec la couche N d’en face (= protocole de couche N).<br>
<b>Encapsulation</b> : en descendant, chaque couche ajoute son en-tête (la couche 2 ajoute aussi une en-queue, le FCS = contrôle d’erreur). À chaque routeur, les <b>MAC changent</b>, les <b>IP restent</b> (sauf NAT).` },

{ id: 'cables', t: '3. Câbles et supports', h: `
<b>Paire torsadée</b> (cuivre, prise <b>RJ45</b>, 100 m max) : UTP = sans blindage · FTP = écran global (≠ protocole FTP) · STP = chaque paire blindée.<br>
<b>Droit ou croisé ?</b> Deux familles : <b>A = PC, serveur, routeur</b> · <b>B = switch, hub</b>. Familles différentes → <b>droit</b> ; même famille → <b>croisé</b> (PC-routeur, switch-switch, routeur-routeur, PC-PC). Croisé = norme T568A d’un côté, T568B de l’autre. T568B : blanc-orange, orange, blanc-vert, bleu, blanc-bleu, vert, blanc-marron, marron (T568A : vert et orange inversés).<br>
<b>Console</b> (câble bleu, « renversé ») : PC → port console du routeur pour le configurer. <b>Série</b> DCE/DTE entre deux routeurs : le côté <b>DCE</b> donne l’horloge (<code>clock rate 64000</code>).<br>
<b>Fibre</b> (insensible aux perturbations, longues distances) : <b>monomode</b> cœur 9 µm, laser, très longue distance, cordon jaune · <b>multimode</b> 50 ou 62,5 µm, LED, plus courte, orange. Connecteurs ST (baïonnette), SC (carré), LC (petit).<br>
Packet Tracer : trait plein = droit, pointillés = croisé ; voyants rouges = mauvais câble ou interface éteinte ; orange sur un switch = Spanning Tree en cours (≈ 30 s).` },

{ id: 'equip', t: '4. Équipements, collisions et diffusions', h: `
<table><tr><th>Équipement</th><th>Couche</th><th>Ce qu’il fait</th></tr>
<tr><td>Hub (concentrateur)</td><td>1</td><td>répète le signal sur tous les ports</td></tr>
<tr><td>Switch (commutateur)</td><td>2</td><td>apprend la <b>MAC source</b> de chaque trame (table MAC) ; envoie vers le seul bon port ; <b>inonde</b> tous les ports si la MAC est inconnue ou si c’est une diffusion</td></tr>
<tr><td>Routeur</td><td>3</td><td>relie des réseaux IP différents, choisit le chemin, <b>arrête les diffusions</b></td></tr>
<tr><td>Pare-feu</td><td>3 à 7</td><td>filtre les flux entre zones (LAN, DMZ, Internet)</td></tr></table>
<b>Domaine de collision</b> = zone où deux émissions simultanées se percutent · <b>domaine de diffusion</b> = zone qu’atteint une diffusion.<br>
<b>Compter</b> : diffusion = 1 par interface de routeur utilisée (ou par VLAN) · collision = 1 par câble branché sur un switch ou un routeur (un hub et tout ce qui y est branché = 1 seul).<br>
Switch : <i>cut-through</i> (transmet dès qu’il lit l’adresse, rapide) ou <i>store-and-forward</i> (stocke et vérifie, élimine les trames abîmées).<br>
<b>Pourquoi segmenter</b> (routeur ou VLAN) : par lieu (étage, site), par service et sécurité (serveurs, DMZ, invités), pour les performances (moins de diffusions).` },

{ id: 'ipv4', t: '5. Adresses IPv4 : les bases', h: `
Une adresse = <b>32 bits</b> = 4 octets de 0 à 255. Partie <b>réseau</b> (le « code postal », lu par les routeurs) + partie <b>hôte</b> (la machine). Le <b>masque</b> dit où est la frontière : ses bits à 1 = la partie réseau. 255.255.255.0 s’écrit aussi <b>/24</b> (24 bits à 1).<br>
<b>Binaire</b> : poids <b>128 64 32 16 8 4 2 1</b>. Ex. 168 = 128 + 32 + 8 = 10101000. Octets possibles d’un masque : 128 · 192 · 224 · 240 · 248 · 252 · 254 · 255.<br>
<b>Hexadécimal</b> (1 chiffre = 4 bits) : 0 0000 · 1 0001 · 2 0010 · 3 0011 · 4 0100 · 5 0101 · 6 0110 · 7 0111 · 8 1000 · 9 1001 · A 1010 (10) · B 1011 (11) · C 1100 (12) · D 1101 (13) · E 1110 (14) · F 1111 (15). Un octet = 2 chiffres : C0 = 192, A8 = 168, 64 = 100, FF = 255.<br>
Dans chaque réseau, 2 adresses sont réservées : <b>adresse réseau</b> (bits hôte tous à 0) et <b>diffusion</b> (bits hôte tous à 1). Hôtes = <b>2<sup>h</sup> − 2</b> (h = bits d’hôte).<br>
<b>Classes</b> (historique, masque par défaut) : A 1-126 /8 · B 128-191 /16 · C 192-223 /24 · D 224-239 multicast · E 240-255 expérimental.<br>
<b>Privées</b> (RFC 1918, interdites sur Internet → NAT) : <b>10.0.0.0/8</b> · <b>172.16.0.0/12</b> (172.16 à <b>172.31</b> ; 172.32 est publique !) · <b>192.168.0.0/16</b>.<br>
<b>Spéciales</b> : 127.0.0.1 = la machine elle-même · <b>169.254.x.x</b> = APIPA, DHCP n’a pas répondu · 0.0.0.0/0 = « tout le monde » (route par défaut) · 255.255.255.255 = diffusion générale.<br>
Adresse fixe (statique) pour serveurs, routeurs, imprimantes ; les postes en DHCP. Jamais deux fois la même IP.` },

{ id: 'methode-ip', t: '6. Méthode : réseau, diffusion et plage d’une adresse', h: `
<b>1.</b> Repère l’octet « intéressant » : celui où le masque ne vaut ni 255 ni 0.<br>
<b>2.</b> <b>Pas</b> = 256 − valeur du masque dans cet octet.<br>
<b>3.</b> <b>Réseau</b> : dans cet octet, le plus grand multiple du pas ≤ celui de l’IP ; à sa droite tout à 0.<br>
<b>4.</b> <b>Diffusion</b> : réseau + pas − 1 dans cet octet ; à sa droite tout à 255.<br>
<b>5.</b> Première adresse = réseau + 1 · dernière = diffusion − 1.<br>
<b>Ex.</b> 192.168.1.130/26 : masque .192 → pas 64 → blocs 0, 64, <b>128</b>, 192 → réseau 192.168.1.128, diffusion .191, plage .129 à .190.<br>
<b>Ex.</b> 192.168.5.10/22 : masque 255.255.<b>252</b>.0 → pas 4 sur le 3e octet → 0, <b>4</b>, 8 → réseau 192.168.4.0, diffusion 192.168.7.255 : 192.168.4.255 et 192.168.5.0 sont des <b>hôtes</b> normaux !<br>
<b>Ex.</b> 10.37.2.1/12 : masque 255.<b>240</b>.0.0 → pas 16 sur le 2e octet → réseau 10.32.0.0, diffusion 10.47.255.255.<br>
« Est-ce une adresse réseau / de diffusion ? » → calcule le réseau et la diffusion, puis compare.` },

{ id: 'masques', t: '7. Tableau des masques', h: `
<table><tr><th>Octet du masque</th><th>Pas</th><th>dans le 2e octet</th><th>dans le 3e octet</th><th>dans le 4e octet : adresses / hôtes</th></tr>
<tr><td>128</td><td>128</td><td>/9</td><td>/17</td><td>/25 : 128 / 126</td></tr>
<tr><td>192</td><td>64</td><td>/10</td><td>/18</td><td>/26 : 64 / 62</td></tr>
<tr><td>224</td><td>32</td><td>/11</td><td>/19</td><td>/27 : 32 / 30</td></tr>
<tr><td>240</td><td>16</td><td>/12</td><td>/20</td><td>/28 : 16 / 14</td></tr>
<tr><td>248</td><td>8</td><td>/13</td><td>/21</td><td>/29 : 8 / 6</td></tr>
<tr><td>252</td><td>4</td><td>/14</td><td>/22</td><td>/30 : 4 / 2 (lien entre 2 routeurs)</td></tr>
<tr><td>254</td><td>2</td><td>/15</td><td>/23</td><td>—</td></tr>
<tr><td>255</td><td>1</td><td>/16</td><td>/24</td><td>/32 : une seule machine</td></tr></table>
Hôtes : /8 = 16 777 214 · /16 = 65 534 · /20 = 4 094 · /21 = 2 046 · /22 = 1 022 · /23 = 510 · /24 = 254. Adresses d’un réseau = 2<sup>32−n</sup>.<br>
Puissances de 2 : 2 · 4 · 8 · 16 · 32 · 64 · 128 · 256 · 512 · 1 024 · 2 048 · 4 096 · 8 192 · 16 384 · 32 768 · 65 536 (2<sup>1</sup> à 2<sup>16</sup>).` },

{ id: 'decoupe', t: '8. Méthode : découper en sous-réseaux, puis VLSM', h: `
<b>Masque identique pour tous</b> : <b>1.</b> bits empruntés n = le plus petit avec 2<sup>n</sup> ≥ nombre de sous-réseaux · <b>2.</b> nouveau masque = ancien + n, pas = 256 − octet du masque · <b>3.</b> sous-réseaux = départ, départ + pas, + 2 pas… · <b>4.</b> pour chacun : 1re = réseau + 1, diffusion = réseau suivant − 1, dernière = diffusion − 1. Le k-ième sous-réseau commence à (k − 1) × pas (si l’énoncé numérote à partir de 1, suis-le).<br>
Ex. DS : 10.0.0.0/8 en 16 → n = 4 → <b>/12 = 255.240.0.0</b>, pas 16 sur le 2e octet : 10.0.0.0, 10.16.0.0… le 11e = 10.160.0.0 (diffusion 10.175.255.255). 192.168.254.0/24 en 4 → <b>/26 = 255.255.255.192</b> : .0, .64, .128, .192.<br>
<b>VLSM (un masque par besoin)</b> : <b>1.</b> classe les besoins du <b>plus grand au plus petit</b> · <b>2.</b> pour chacun, le plus petit bloc qui suffit : hôtes + 2 ≤ 2<sup>h</sup> (15 hôtes → bloc de 32 = /27, car un /28 n’en a que 14) · <b>3.</b> pose les blocs à la suite, sans trou, depuis le début · <b>4.</b> les liaisons entre routeurs (/30) à la fin.<br>
Ex. sujet 2025, 172.32.32.0/24 (120, 30, 19, 12, 10, 5) → .0/25 · .128/27 · .160/27 · .192/28 · .208/28 · .224/29.` },

{ id: 'routage', t: '9. Routage IP', h: `
<b>En clair</b> : un routeur relie des réseaux. Pour chaque paquet, il lit l’IP de destination, cherche dans sa <b>table de routage</b> la route la plus précise (<b>masque le plus long</b>) et l’envoie au <b>prochain saut</b> (passerelle, « next hop ») par l’interface de sortie. Chaque routeur ne connaît que le saut suivant (de proche en proche).<br>
Il connaît tout seul ses <b>réseaux connectés</b> (interface avec une IP et <code>no shutdown</code>). Les autres : <b>routes statiques</b> (à la main, ne s’adaptent pas) ou <b>routage dynamique</b> (RIP, OSPF : s’adaptent aux pannes). <b>Route par défaut</b> 0.0.0.0/0 = « tout le reste par là ».<br>
<code>ip route 172.16.3.0 255.255.255.0 172.16.2.2</code> (réseau, masque, passerelle = un voisin directement joignable) · <code>ip route 0.0.0.0 0.0.0.0 192.168.10.4</code> · <code>no ip route …</code> pour retirer.<br>
<b>show ip route</b> : C connecté · L adresse du routeur lui-même (/32) · S statique · S* défaut · R RIP · O OSPF · D EIGRP. « [110/65] » = [distance administrative / métrique]. « Gateway of last resort » = route par défaut. Lire une ligne : <code>O 172.12.0.0/24 [110/65] via 20.2.2.1, 00:00:14, Serial0/1/1</code> = appris par OSPF, coût 65, prochain saut 20.2.2.1, sortie par Serial0/1/1. Une 2e ligne sans réseau en tête = un 2e chemin de même coût.<br>
<b>Distance administrative</b> (confiance dans la source, la plus petite gagne) : connecté 0 · statique 1 · EIGRP 90 · OSPF 110 · RIP 120. Autres protocoles : EIGRP (Cisco), BGP (entre les opérateurs d’Internet).` },

{ id: 'methode-rt', t: '10. Méthode : écrire une table de routage (TD et DS)', h: `
<b>Formats</b> : TD = réseau (CIDR) · passerelle (<b>vide</b> si connecté) · interface = <b>ton</b> adresse IP sur le lien de sortie. DS (style Windows) = réseau · masque · passerelle · interface · métrique ; réseau connecté : <b>passerelle = interface = ton IP</b> sur ce réseau.<br>
<b>1.</b> Écris d’abord les réseaux <b>connectés</b> (un par interface, dans l’ordre des interfaces).<br>
<b>2.</b> Pour chaque autre réseau du schéma : passerelle = adresse du routeur <b>voisin</b> sur le lien qui mène vers lui ; interface = <b>ta</b> propre adresse sur ce même lien.<br>
<b>3.</b> Une seule sortie possible ? Remplace tout ça par <b>0.0.0.0 / 0.0.0.0</b> vers le voisin (une route plus précise reste prioritaire).<br>
<b>4.</b> Un PC : son réseau + 0.0.0.0 / 0.0.0.0 vers sa passerelle.<br>
<b>5.</b> Vérifie le <b>retour</b> : chaque routeur traversé doit connaître le chemin vers le réseau de l’émetteur.<br>
Couleurs du prof : jaune = connecté, vert = statique, orange = défaut. Barème DS : route connectée juste 1 pt, distante ou par défaut 2 pts.` },

{ id: 'cisco', t: '11. Cisco : les commandes de base', h: `
<b>Modes</b> : <code>R1&gt;</code> utilisateur → <code>enable</code> → <code>R1#</code> privilégié → <code>configure terminal</code> → <code>R1(config)#</code> → <code>interface g0/0</code> → <code>R1(config-if)#</code>. <code>exit</code> remonte d’un cran, <code>end</code> revient au #. <code>?</code> = aide, Tab = complète, <code>no …</code> = annule, <code>do show …</code> depuis la config.<br>
<code>hostname R1</code> · <code>interface g0/0</code> · <code>ip address 192.168.1.254 255.255.255.0</code> · <code>no shutdown</code> (allume l’interface) · <code>description …</code> · <code>clock rate 64000</code> (série, côté DCE) · <code>enable secret …</code> · <code>copy running-config startup-config</code> (= enregistrer).<br>
<b>Vérifier</b> : <code>show ip interface brief</code> (IP et état : up/up = OK ; « administratively down » = oublié le no shutdown) · <code>show running-config</code> · <code>show ip route</code> · <code>show vlan brief</code> · <code>show interfaces trunk</code> · <code>show mac-address-table</code> · <code>show arp</code> · <code>ping</code> · <code>traceroute</code>.<br>
<b>SSH</b> : <code>ip domain-name imt.local</code> · <code>crypto key generate rsa</code> (1024 bits ou plus) · <code>username admin secret mdp</code> · <code>line vty 0 4</code> → <code>transport input ssh</code> + <code>login local</code>.<br>
<b>Sur un PC</b> : <code>ipconfig</code> (<code>/all</code>, <code>/release</code>, <code>/renew</code>) · <code>ping</code> · <code>tracert</code> · <code>arp -a</code> · <code>nslookup nom</code>. « Request timed out » = aucune réponse ; « Destination host unreachable » = pas de chemin (dit par un routeur ou par le PC).` },

{ id: 'depannage', t: '12. Dépannage : dans quel ordre vérifier', h: `
<b>1.</b> Câbles et voyants (bon type de câble ? rouge = problème). <b>2.</b> <code>show ip interface brief</code> : bonnes IP ? état up/up = OK · administratively down = <code>no shutdown</code> oublié · down/down = pas de câble ou l’autre côté éteint · up/down = problème sur le lien (horloge d’une série…). <b>3.</b> PC : <code>ipconfig</code> → IP dans le bon réseau, bon masque, passerelle = IP du routeur dans CE réseau ; 169.254 = DHCP raté. <b>4.</b> <code>ping</code> la passerelle, puis plus loin. <b>5.</b> <code>show ip route</code> sur chaque routeur : l’aller <b>et</b> le retour. <b>6.</b> VLAN : port dans le bon VLAN, trunks vers les switchs et le routeur. <b>7.</b> Services : DNS (<code>nslookup</code>), relais DHCP, NAT inside/outside.` },

{ id: 'vlan', t: '13. VLAN (réseaux virtuels) et routage inter-VLAN', h: `
<b>En clair</b> : des cloisons invisibles dans un switch. <b>1 VLAN = 1 domaine de diffusion = 1 réseau IP</b>. Deux VLAN ne se parlent qu’à travers un routeur. Un PC entre dans un VLAN par son port (le plus courant), par sa MAC ou par identification (802.1X).<br>
Port <b>access</b> = 1 seul VLAN, trames sans étiquette (vers un PC). Port <b>trunk</b> = plusieurs VLAN, trames <b>étiquetées 802.1Q</b> (étiquette de 4 octets, numéro de VLAN sur 12 bits : 1 à 4094) : entre switchs et vers le routeur. <b>Règle : un lien est en trunk s’il transporte plusieurs VLAN.</b> VLAN natif (trames non étiquetées sur un trunk) = VLAN 1 par défaut, identique des deux côtés.<br>
<code>vlan 20</code> → <code>name ADM</code> · <code>interface range fa0/1-8</code> → <code>switchport mode access</code> → <code>switchport access vlan 20</code> · <code>interface g0/1</code> → <code>switchport mode trunk</code>. Piège DTP : deux ports « dynamic auto » face à face restent en access → force le trunk.<br>
<b>Router-on-a-stick</b> (un câble en trunk, une sous-interface par VLAN) : <code>interface g0/0</code> → <code>no shutdown</code> · <code>interface g0/0.10</code> → <code>encapsulation dot1Q 10</code> (<b>avant</b> l’IP) → <code>ip address 192.168.10.254 255.255.255.0</code>. Switch de niveau 3 : <code>ip routing</code> + <code>interface vlan 10</code> avec une IP. Passerelle d’un PC = l’adresse du routeur dans son VLAN.` },

{ id: 'stp', t: '14. STP (Spanning Tree) : pas de boucle entre switchs', h: `
<b>En clair</b> : des liens en double évitent les pannes, mais une boucle entre switchs fait tourner les diffusions à l’infini (une trame n’a pas de TTL) = <b>tempête de diffusion</b>. STP bloque les ports en trop et les rouvre si un lien tombe. Les switchs échangent des <b>BPDU</b>.<br>
<b>1.</b> <b>Pont racine</b> = plus petit identifiant (BID = priorité, 32 768 par défaut, puis la plus petite MAC). <b>2.</b> Chaque autre switch : 1 <b>port racine</b> (le chemin le moins coûteux vers la racine). <b>3.</b> Chaque segment : 1 <b>port désigné</b> (tous ceux de la racine le sont). <b>4.</b> Les autres ports sont <b>bloqués</b>. Égalité → plus petit BID de l’émetteur, puis plus petit numéro de port.<br>
Coûts : 10 Gbit/s = 2 · 1 Gbit/s = 4 · 100 Mbit/s = 19 · 10 Mbit/s = 100. États : blocage (20 s) → écoute (15 s) → apprentissage (15 s) → acheminement : jusqu’à 50 s avant de transmettre. RSTP (802.1w) = version rapide.<br>
<code>spanning-tree vlan 1 priority 4096</code> (multiple de 4 096 ; plus petit = racine) · <code>show spanning-tree</code> (priorité affichée = priorité + n° de VLAN : 32 769).` },

{ id: 'hsrp', t: '15. HSRP : une passerelle de secours', h: `
<b>En clair</b> : deux routeurs partagent une <b>IP virtuelle</b> et une MAC virtuelle ; les PC ont l’IP virtuelle comme passerelle ; si le routeur <b>actif</b> tombe, celui <b>en veille</b> prend le relais, sans rien changer sur les PC.<br>
Actif = plus haute <b>priorité</b> (100 par défaut, 0 à 255 ; égalité → plus haute IP). Hello toutes les 3 s, bascule après 10 s. Sans <code>preempt</code>, un routeur qui revient ne reprend pas sa place. MAC virtuelle 0000.0c07.acXX (XX = n° de groupe en hexa).<br>
<code>standby 1 ip 192.168.2.254</code> · <code>standby 1 priority 150</code> · <code>standby 1 preempt</code> · <code>show standby brief</code>. Famille FHRP : HSRP (Cisco), <b>VRRP</b> (standard, toutes marques), GLBP (Cisco, partage la charge).<br>
Pièges : IP virtuelle ≠ IP réelles · même groupe et même IP virtuelle sur les deux · le DHCP doit donner l’IP virtuelle comme passerelle.` },

{ id: 'dhcp', t: '16. DHCP : adresses automatiques', h: `
<b>En clair</b> : le serveur DHCP donne aux PC leur IP, masque, passerelle et DNS, pour une durée limitée (le <b>bail</b>).<br>
<b>DORA</b> : <b>D</b>iscover (le PC crie en diffusion) → <b>O</b>ffer (le serveur propose) → <b>R</b>equest (le PC accepte, en diffusion) → <b>A</b>CK (le serveur confirme). UDP 67 (serveur) / 68 (client). Renouvellement à 50 % du bail, puis à 87,5 %. Pas de réponse → APIPA 169.254.x.x.<br>
<b>Relais</b> : la diffusion ne traverse pas le routeur → sur l’interface du routeur <b>côté clients</b> : <code>ip helper-address IP_du_serveur</code>. Le serveur choisit l’étendue grâce à l’adresse de cette interface : une étendue par réseau.<br>
Routeur : <code>ip dhcp excluded-address 192.168.1.1 192.168.1.10</code> · <code>ip dhcp pool LAN</code> → <code>network 192.168.1.0 255.255.255.0</code> → <code>default-router 192.168.1.254</code> → <code>dns-server 192.168.1.10</code> · <code>show ip dhcp binding</code>. Serveur PT : Services → DHCP (passerelle, DNS, Start IP, masque, Max Users) → Add / Save, Service On.<br>
Une étendue ne doit jamais contenir l’IP du routeur, du serveur ni des postes fixes. Réservation = une IP fixe pour une MAC (dans l’étendue sous Windows, hors du pool ailleurs : justifie).` },

{ id: 'dns', t: '17. DNS : l’annuaire noms → adresses', h: `
Arbre lu de droite à gauche : racine « . » → domaine de 1er niveau (fr, com) → imt.fr → <b>www.imt.fr.</b> (FQDN = nom complet, finit par un point).<br>
<b>Enregistrements</b> : A (nom → IPv4) · <b>AAAA</b> (nom → IPv6) · CNAME (alias) · MX (serveur de mail du domaine) · NS (serveur de noms de la zone) · SOA (infos de la zone, dont le <b>numéro de série</b>) · PTR (inverse : IP → nom, ex. 1.2.168.192.in-addr.arpa).<br>
Client → serveur : <b>récursif</b> (« donne-moi la réponse finale ») ; entre serveurs : <b>itératif</b> (racine → fr → imt.fr). 13 serveurs racine (A à M). Le serveur garde les réponses en cache pendant leur TTL.<br>
<b>Primaire</b> (on y modifie) / <b>secondaires</b> (copie par transfert de zone, seulement si le numéro de série <b>augmente</b> : incrémente-le après chaque modification). Au moins 2 serveurs par zone. UDP 53 (requêtes), TCP 53 (transferts). Plusieurs A pour un nom = <b>round-robin</b> (répartition de charge).` },

{ id: 'web', t: '18. Web et messagerie', h: `
<b>HTTP</b> (TCP 80) : requête « méthode ressource version » + en-tête <code>Host</code> (obligatoire en 1.1). GET lire · HEAD en-têtes seuls · POST envoyer des données · PUT déposer · DELETE supprimer. Codes : 2xx succès (200) · 3xx redirection (301, 302, 304 « pas modifié ») · 4xx erreur du client (400, 403 interdit, 404 introuvable) · 5xx erreur du serveur (500). 1.0 = une connexion par requête ; 1.1 = connexion persistante. <b>HTTPS</b> = HTTP + TLS, port 443 : chiffrement, certificat du serveur, intégrité. URL = <code>http://www.eni.fr:80/index.htm</code>.<br>
<b>Mail</b> : <b>SMTP</b> (TCP 25) envoie, du client au serveur puis de serveur en serveur · <b>POP3</b> (110) télécharge sur le poste · <b>IMAP</b> (143) laisse sur le serveur (dossiers, plusieurs appareils). MUA = logiciel de mail, MTA = serveur qui achemine, MDA = dépose dans la boîte.<br>
Dialogue SMTP : <code>HELO</code>/<code>EHLO</code> · <code>MAIL FROM:&lt;a@x&gt;</code> · <code>RCPT TO:&lt;b@y&gt;</code> · <code>DATA</code> … ligne avec un <b>point seul</b> = fin · <code>QUIT</code>. Réponses : 2xx OK (220 prêt, 250 OK, 221 au revoir) · 3xx j’attends la suite (354) · 4xx échec temporaire · 5xx échec définitif (550 boîte inconnue). MIME = pièces jointes codées (base64). Cc = copie visible, Cci = copie cachée. POP3 : USER, PASS, STAT, LIST, RETR, DELE, QUIT ; réponses +OK / -ERR.` },

{ id: 'nat', t: '19. NAT / PAT : traduire les adresses', h: `
<b>En clair</b> : à la sortie vers Internet, le routeur remplace l’adresse privée par une adresse publique, et note la correspondance pour renvoyer la réponse au bon PC.<br>
NAT <b>statique</b> (1 privée ⟷ 1 publique) · <b>dynamique</b> (adresse prise dans un pool) · <b>PAT</b> = surcharge (tous derrière 1 IP publique, distingués par le <b>port</b>) · <b>redirection de port</b> (un port public → un serveur interne).<br>
<b>inside</b> = côté LAN, <b>outside</b> = côté Internet. Inside local = IP privée du PC ; inside global = IP publique qui le représente.<br>
<code>ip nat inside</code> (interface LAN) · <code>ip nat outside</code> (interface Internet) · <code>access-list 1 permit 192.168.1.0 0.0.0.255</code> · <code>ip nat inside source list 1 interface g0/1 overload</code> (PAT) · <code>ip nat inside source static tcp 192.168.1.10 80 13.1.1.1 80</code> (redirection) · <code>show ip nat translations</code>.<br>
<b>Masque générique</b> (wildcard, ACL et OSPF) = 255.255.255.255 − masque : /24 → 0.0.0.255 · /26 → 0.0.0.63 · /30 → 0.0.0.3. Deux sites au même adressage : NAT des deux côtés, et le DNS pointe vers l’adresse publique.` },

{ id: 'ipv6', t: '20. IPv6', h: `
<b>128 bits</b> = 8 groupes de 4 chiffres <b>hexadécimaux</b> (0-9, A-F ; 1 chiffre = 4 bits). Pas de diffusion (remplacée par le multicast).<br>
<b>Compacter</b> : 1) enlève les 0 en tête de chaque groupe (0DB8 → DB8, 0000 → 0) ; 2) remplace <b>une seule fois</b> la plus longue suite de groupes à 0 par « :: ». Ex. FC80:0:0:0:B1:0:0:1 → <b>FC80::B1:0:0:1</b>.<br>
<b>Étendre</b> : « :: » = 8 − (groupes écrits) groupes de 0000, puis chaque groupe sur 4 chiffres. Ex. 2001:0:0:A01::1 (5 écrits → 3) → 2001:0000:0000:0A01:0000:0000:0000:0001. <b>Invalide</b> : deux « :: », plus de 8 groupes, moins de 8 sans « :: ».<br>
<b>Préfixe</b> : /64 = 4 premiers groupes · /48 = 3 · /56 = 3 groupes + 2 premiers chiffres du 4e. Un /48 contient 2<sup>16</sup> = 65 536 réseaux /64.<br>
<b>Types</b> : FE80::/10 <b>lien local</b> (sur chaque interface, sert de passerelle) · FC00::/7 ULA (privée) · 2000::/3 globale (publique) · FF00::/8 multicast (FF02::1 tous les nœuds, FF02::2 tous les routeurs) · ::1 la machine elle-même · :: non spécifiée.<br>
<b>NDP</b> (remplace ARP, via ICMPv6) : RS/RA = « quel préfixe ? » / annonce du routeur · NS/NA = « quelle MAC ? » / réponse ; détection des doublons (DAD).<br>
<b>EUI-64</b> (fin d’adresse tirée de la MAC) : coupe la MAC en deux, insère <b>FFFE</b> au milieu, inverse le 7e bit = 2e chiffre hexa + 2 ou − 2 (00 ↔ 02, CA ↔ C8). Ex. 00-60-5C-47-44-EC → FE80::<b>2</b>60:5CFF:FE47:44EC.<br>
Obtenir une adresse : <b>SLAAC</b> (préfixe annoncé + EUI-64 ; indicateurs M = 0, O = 0) · SLAAC + DHCPv6 sans état (O = 1, pour le DNS) · DHCPv6 avec état (M = 1). DHCPv6 : UDP 546/547.<br>
<code>ipv6 unicast-routing</code> · <code>ipv6 address 2001:db8:1:1::/64 eui-64</code> · <code>ipv6 route ::/0 2001:db8::1</code> · <code>show ipv6 interface brief</code>. Face à IPv4 : en-tête fixe 40 octets sans somme de contrôle, Hop Limit = TTL, fragmentation par la source seule, plus besoin de NAT. Cohabitation : double pile, tunnels, NAT64.` },

{ id: 'icmp', t: '21. IP, ARP et ICMP (ping, tracert)', h: `
<b>En-tête IPv4</b> : 20 octets sans options (60 max) ; <b>TTL</b> −1 à chaque routeur, à 0 le paquet est détruit ; Protocole 1 = ICMP, 6 = TCP, 17 = UDP, 89 = OSPF ; somme de contrôle recalculée à chaque routeur. IP livre « au mieux » (pas de garantie). Fragmentation (paquet plus gros que la MTU de 1 500 octets) : même Identification pour tous les morceaux, MF = « d’autres suivent », décalage compté en blocs de 8 octets. Champ Type de la trame Ethernet : 0x0800 IPv4, 0x0806 ARP, 0x86DD IPv6.<br>
<b>ARP</b> : « qui a l’IP X ? » en diffusion → réponse avec la MAC → table ARP (<code>arp -a</code>). Destination dans un autre réseau → on demande la MAC de la <b>passerelle</b>.<br>
<b>ICMP</b> (messages d’erreur et de test, dans IP) : type <b>0</b> réponse d’écho · <b>3</b> destination inaccessible · <b>5</b> redirection · <b>8</b> demande d’écho (ping) · <b>11</b> TTL dépassé. Codes du type 3 : 0 réseau · 1 hôte · 2 protocole · 3 port · 4 fragmentation interdite (DF) · 13 filtrage.<br>
TTL dans la réponse = TTL de départ (Windows 128, Linux 64, Cisco 255) − routeurs du retour. <b>tracert</b> = TTL 1, 2, 3… chaque routeur répond « TTL dépassé ». Redirection (type 5, code 1) : « passe par l’autre routeur » → le PC ajoute une route /32. Jamais d’erreur ICMP sur une erreur ICMP ni sur une diffusion. Une erreur ICMP recopie l’en-tête IP + 8 octets du paquet fautif. Somme de contrôle : réponse d’écho = demande + 0x0800 ; séquence + 1 → somme − 0x0100.` },

{ id: 'tcp', t: '22. TCP, UDP et ports', h: `
<table><tr><th>Port</th><td>20/21 FTP · 22 SSH · 23 Telnet · 25 SMTP · 53 DNS · 67/68 DHCP · 69 TFTP · 80 HTTP · 110 POP3 · 143 IMAP · 443 HTTPS · 520 RIP · 521 RIPng · 546/547 DHCPv6</td></tr></table>
<b>UDP</b> : en-tête de 8 octets (ports, longueur, somme) ; rapide, aucune garantie (DNS, DHCP, TFTP, voix). <b>TCP</b> : en-tête de 20 octets minimum (ports, n° de séquence, n° d’acquittement, longueur, drapeaux SYN ACK FIN RST PSH URG, fenêtre, somme de contrôle, options dont la MSS) ; connexion, accusés de réception, retransmission, remise en ordre, contrôle de flux.<br>
<b>Ouverture</b> : SYN (seq = x) → SYN+ACK (seq = y, ack = x + 1) → ACK (ack = y + 1). Fermeture : FIN + ACK dans chaque sens ; RST = coupure brutale.<br>
<b>Règle</b> : seq suivante = seq + nombre d’octets envoyés ; <b>ack = numéro du prochain octet attendu</b> (ex. GET de 426 octets avec Seq = 1 → Ack = 427).<br>
<b>Fenêtre</b> = octets que le récepteur peut encore recevoir (contrôle de flux) ; on peut envoyer plusieurs segments avant l’ACK (anticipation). <b>MSS</b> = 1 500 − 20 − 20 = 1 460. Nagle = regrouper les petits envois.<br>
<b>Délai de retransmission (RTO)</b> : erreur = mesure − moyenne ; moyenne = moyenne + erreur / 8 ; dérivation = dérivation + (|erreur| − dérivation) / 4 ; RTO = moyenne + 4 × dérivation ; doublé à chaque retransmission (Karn).` },

{ id: 'pageweb', t: '23. Synthèse : ouvrir http://www.imt.fr (caches vides)', h: `
<b>1.</b> Le PC regarde si son serveur DNS est dans son réseau : non → <b>ARP</b> pour la MAC de la <b>passerelle</b> (oui → ARP pour le DNS lui-même).<br>
<b>2.</b> <b>DNS</b> (UDP 53) : « A www.imt.fr ? » → réponse avec l’adresse IP du serveur web.<br>
<b>3.</b> <b>TCP</b> vers le port 80 (port client tiré au hasard) : SYN → SYN+ACK → ACK.<br>
<b>4.</b> <b>HTTP</b> : <code>GET / HTTP/1.1</code> + <code>Host: www.imt.fr</code> → <code>200 OK</code> + la page (puis les ACK de TCP).<br>
<b>5.</b> En chemin : chaque routeur change les adresses MAC et retire 1 au TTL ; le routeur de sortie fait le NAT (IP source privée → publique). Le serveur web étant distant, toutes les trames du PC vont à la MAC de la passerelle.` },

{ id: 'perf', t: '24. Calculer les performances (étude CV1)', h: `
F = trame (bits), D = données (bits), C = débit (bit/s), I = propagation (distance ÷ vitesse), Ack = accusé (bits). Émission d’une trame = F / C.<br>
<b>Envoyer puis attendre</b> : durée = F/C + I + Ack/C + I ; débit utile = D ÷ durée.<br>
<b>Émission continue</b> si W ≥ 1 + 2CI/F + Ack/F (W en trames entières, on arrondit au-dessus) ; débit utile max = C × D / F. Fenêtre trop petite : débit = W × débit « envoyer puis attendre ». Rendement = débit utile ÷ débit de la ligne.<br>
Ex. 64 000 bit/s, F = 4 096, D = 4 000, I = 0,24 s : 0,54525 s ; 7 336 bit/s (11,5 %) ; W ≥ 8,52 → <b>9</b> ; max <b>62 500 bit/s</b> ; W = 7 → 51 352 bit/s.` },

{ id: 'rip', t: '25. RIP (vecteur de distance)', h: `
<b>En clair</b> : chaque routeur annonce à ses voisins, toutes les <b>30 s</b>, les réseaux qu’il connaît. Métrique = <b>nombre de sauts</b> (routeurs à traverser), 15 max, <b>16 = inaccessible</b>. Distance administrative 120, UDP 520 (message : 1 = requête, 2 = réponse ; 25 routes et 512 octets max). v1 : sans masque, en diffusion · <b>v2</b> : avec masque, multicast 224.0.0.9, authentification.<br>
<code>router rip</code> → <code>version 2</code> → <code>network 192.168.1.0</code> (chacun de SES réseaux connectés, jamais ceux des voisins) → <code>no auto-summary</code> → <code>passive-interface g0/1</code> (LAN sans routeur : n’envoie plus, écoute toujours) → <code>default-information originate</code> (propage la route par défaut).<br>
Anti-boucles : <b>split horizon</b> (ne pas renvoyer une route au voisin qui l’a donnée) · poison reverse (la lui renvoyer à 16) · route poisoning (annoncer à 16 un réseau perdu) · mises à jour déclenchées (tout de suite) · hold-down (retenue). Temporisateurs Cisco : mise à jour 30 s, invalide 180, retenue 180, suppression 240.<br>
<b>Auto-summary</b> : résume à la classe (172.16.1.0/24 annoncé en 172.16.0.0/16) → casse les réseaux discontinus → <code>no auto-summary</code> partout.<br>
<code>show ip route rip</code> ([120/nb de sauts]) · <code>show ip protocols</code> · <code>show ip rip database</code> · <code>debug ip rip</code> / <code>undebug all</code>. RIPng (IPv6) : UDP 521, FF02::9, <code>ipv6 rip NOM enable</code> sur chaque interface ; le voisin direct apparaît à [120/2].` },

{ id: 'ospf', t: '26. OSPF (état de liens)', h: `
<b>En clair</b> : chaque routeur a la <b>carte complète</b> de sa zone et calcule lui-même le plus court chemin (Dijkstra). Métrique = <b>coût = 100 Mbit/s ÷ débit</b> (arrondi, minimum 1) : Ethernet 10 Mbit/s = 10 · Fast = 1 · Gigabit = 1 · série 1 544 kbit/s = 64. Coût d’un chemin = somme des coûts des interfaces de <b>sortie</b>. Distance administrative 110, protocole IP 89, multicast 224.0.0.5 (tous les routeurs OSPF) et 224.0.0.6 (DR et BDR).<br>
<code>router ospf 1</code> (n° local) → <code>router-id 1.1.1.1</code> → <code>network 192.168.1.0 0.0.0.255 area 0</code> (masque générique) → <code>passive-interface g0/1</code> → <code>auto-cost reference-bandwidth 10000</code> (sur tous) · sur une interface : <code>ip ospf cost 100</code>, <code>ip ospf priority 0</code>, <code>bandwidth</code> (kbit/s).<br>
<b>Voisins</b> si : même zone, mêmes Hello (10 s) / Dead (40 s), même sous-réseau et masque, interface non passive. États : Down → Init → 2-Way → ExStart → Exchange → Loading → <b>Full</b>.<br>
<b>DR / BDR</b> (routeur désigné et son secours, sur un Ethernet partagé) : plus haute priorité (1 par défaut, 0 = jamais), puis plus haut router-id ; <b>pas de préemption</b> ; sur une liaison série, pas de DR (« FULL/  - »). Router-id : commande > plus haute loopback > plus haute IP active.<br>
Zone 0 = dorsale · ABR = routeur entre deux zones · ASBR = injecte des routes externes. Paquets : Hello, DBD, LSR, LSU, LSAck ; LSA = annonce d’un lien, LSDB = la carte.<br>
<code>show ip ospf neighbor</code> · <code>show ip ospf interface brief</code> · <code>show ip route ospf</code> · <code>clear ip ospf process</code>. RIP ou OSPF ? Liens de débits différents → <b>OSPF</b> (RIP préférerait 1 saut lent à 2 sauts rapides).` },

{ id: 'sdn', t: '27. SDN et API REST', h: `
<b>SDN</b> : un <b>contrôleur</b> central voit tout le réseau et configure tous les équipements d’un coup (au lieu d’un par un en CLI) ; protocole OpenFlow. <b>API REST</b> = requêtes HTTP vers le contrôleur, réponses en <b>JSON</b> : GET lire · POST créer · PUT modifier · DELETE supprimer. 200 OK · 201 créé · 204 sans contenu · 400 requête invalide · 401 non identifié · 403 interdit · 404 introuvable.<br>
<b>Ticket</b> : POST /api/v1/ticket avec {"username": …, "password": …} → 201 + serviceTicket ; ensuite l’en-tête <code>X-Auth-Token: ticket</code> ; GET /api/v1/network-device, /api/v1/host.` },

{ id: 'pieges', warn: true, t: '28. Pièges du contrôle', h: `
• DS Excel corrigé <b>ligne par ligne</b> : les réseaux connectés d’abord, dans l’ordre des interfaces ; une faute de frappe = 0 (pas de « 01 » dans une adresse, relis chaque masque).<br>
• 16 sous-réseaux de 10/8 = 255.240.0.0 · 4 sous-réseaux d’un /24 = 255.255.255.192 · 15 hôtes → /27.<br>
• En /22 ou /23, une adresse en .255 ou .0 peut être un <b>hôte</b> : calcule toujours.<br>
• 172.16 à 172.31 = privé, <b>172.32 = public</b>. 169.254 = DHCP raté.<br>
• PC-routeur = câble <b>croisé</b>. Passerelle = voisin sur le lien ; interface = ta propre IP.<br>
• Trunk = lien qui porte plusieurs VLAN (entre switchs, vers le routeur). <code>encapsulation dot1Q</code> avant l’IP, <code>no shutdown</code> sur l’interface physique.<br>
• DHCP dans un autre réseau → <b>relais</b> côté clients. IPv6 dans le DNS → <b>AAAA</b> + incrémenter le numéro de série du SOA.<br>
• Un /30 n’a que 2 adresses : pas de 3e routeur (HSRP → agrandir le réseau). IP virtuelle HSRP ≠ IP réelles.<br>
• Liaisons lentes de secours → OSPF. RIP : <code>network</code> = ses propres réseaux.<br>
• Signale les erreurs de l’énoncé (sujet 2025 : R6 → R5, 192.168.1.22 → 192.168.10.22, FC80:0B1:0:A1 invalide, 172.32 public, 35 ou 30 postes).` },

{ id: 'sigles', t: '29. Les sigles en clair', h: `
<div class="f-gloss">
<b>ABR</b> routeur entre zones OSPF · <b>ACK</b> accusé de réception · <b>ACL</b> liste de contrôle d’accès (filtre) · <b>AD</b> distance administrative · <b>API</b> interface pour piloter par programme · <b>APIPA</b> adresse auto 169.254 quand DHCP échoue · <b>ARP</b> trouve la MAC d’une IP · <b>ASBR</b> routeur qui injecte des routes externes dans OSPF · <b>BDR</b> routeur désigné de secours · <b>BID</b> identifiant de switch (priorité + MAC) · <b>BPDU</b> message STP · <b>CDP</b> découverte des voisins Cisco · <b>CIDR</b> notation /n, sans classes · <b>CLI</b> ligne de commande · <b>CNAME</b> alias DNS · <b>CSMA/CD, /CA</b> accès au support avec détection / évitement des collisions · <b>DAD</b> détection d’adresse en double (IPv6) · <b>DCE / DTE</b> côté qui donne / reçoit l’horloge d’une série · <b>DF</b> bit « ne pas fragmenter » · <b>DHCP</b> attribution automatique d’adresses · <b>DMZ</b> zone des serveurs visibles d’Internet · <b>DNS</b> annuaire noms → IP · <b>DORA</b> Discover, Offer, Request, ACK · <b>DR</b> routeur désigné OSPF · <b>DTP</b> négociation automatique du trunk · <b>EUI-64</b> fin d’adresse IPv6 tirée de la MAC · <b>FAI</b> fournisseur d’accès · <b>FCS</b> contrôle d’erreur en fin de trame · <b>FHRP</b> redondance de passerelle · <b>FQDN</b> nom de domaine complet · <b>FTP</b> transfert de fichiers · <b>GLBP</b> FHRP Cisco avec partage de charge · <b>HSRP</b> FHRP Cisco · <b>HTML</b> langage des pages web · <b>HTTP(S)</b> web (sécurisé) · <b>IaaS</b> serveurs hébergés chez un prestataire · <b>IANA</b> attribue les adresses publiques · <b>ICMP</b> messages d’erreur et ping · <b>IETF</b> organisme des normes d’Internet · <b>IHL</b> longueur de l’en-tête IP · <b>IMAP</b> lire son mail sur le serveur · <b>IP</b> protocole d’adressage et de routage · <b>JSON</b> format texte des réponses d’API · <b>LAN / WAN</b> réseau local / étendu · <b>LP / LS</b> liaison principale / de secours · <b>LSA, LSDB</b> annonce, base OSPF · <b>MAC</b> adresse physique de la carte (48 bits) · <b>MDA, MTA, MUA</b> dépôt, transport, logiciel de mail · <b>MF</b> bit « d’autres fragments suivent » · <b>MIME</b> pièces jointes · <b>MPLS</b> réseau d’opérateur reliant les sites · <b>MSS</b> taille max des données d’un segment · <b>MTU</b> taille max d’un paquet (1 500 en Ethernet) · <b>MX</b> serveur de mail dans le DNS · <b>NAT / PAT</b> traduction d’adresses / avec les ports · <b>N2 / N3</b> switch de niveau (couche) 2 / 3 · <b>NDP</b> découverte des voisins IPv6 · <b>NS</b> serveur de noms (DNS) ; en IPv6, NS / NA = demande / réponse de voisin · <b>OSI</b> modèle en 7 couches · <b>OSPF</b> routage par état de liens · <b>PDU</b> nom des données d’une couche · <b>PIX</b> pare-feu Cisco · <b>PoE</b> alimentation par le câble réseau · <b>POP3</b> rapatrier son mail · <b>PT</b> Packet Tracer · <b>PTR</b> DNS inverse · <b>PVST</b> un Spanning Tree par VLAN (Cisco) · <b>QoS</b> qualité de service · <b>RA / RS</b> annonce / demande de routeur IPv6 · <b>RFC</b> document de norme · <b>RIP</b> routage par nombre de sauts · <b>RJ45</b> prise réseau · <b>RSTP</b> STP rapide · <b>RTO, RTT</b> délai de retransmission, aller-retour · <b>SDN</b> réseau piloté par un contrôleur · <b>SGBD</b> base de données · <b>SLAAC</b> autoconfiguration IPv6 · <b>SMTP</b> envoi de mail · <b>SOA</b> fiche d’une zone DNS · <b>SSH</b> accès à distance chiffré (Telnet = en clair) · <b>STP</b> Spanning Tree (et aussi câble blindé) · <b>SVI</b> interface VLAN d’un switch N3 · <b>TCP / UDP</b> transport fiable / rapide · <b>TFTP</b> transfert simple · <b>TLD</b> domaine de 1er niveau · <b>TLS</b> chiffrement de HTTPS · <b>TTL</b> durée de vie (sauts, ou temps en cache) · <b>ULA</b> IPv6 privée · <b>URL</b> adresse web · <b>UTP / FTP</b> câble non blindé / écranté · <b>VID</b> numéro de VLAN · <b>VLAN</b> réseau virtuel · <b>VLSM</b> masques de longueur variable · <b>VoIP</b> téléphonie sur IP · <b>VRRP</b> FHRP standard · <b>VSS</b> deux switchs vus comme un seul · <b>WINS</b> ancien service de noms Windows</div>` }
];
/* index « je dois… → section » : ce qu'on cherche le jour du contrôle, et où le trouver */
window.FICHE_INDEX = [
  ['calculer réseau, diffusion, plage', 'methode-ip'], ['masques, pas, nb d’hôtes', 'masques'], ['découper, VLSM', 'decoupe'],
  ['binaire, hexa, adresses privées', 'ipv4'], ['lire show ip route', 'routage'], ['écrire une table de routage', 'methode-rt'],
  ['commandes Cisco et PC', 'cisco'], ['ça ne marche pas', 'depannage'], ['câble droit ou croisé', 'cables'],
  ['compter collisions et diffusions', 'equip'], ['couches OSI', 'osi'], ['VLAN, trunk', 'vlan'], ['boucles (STP)', 'stp'],
  ['passerelle de secours (HSRP)', 'hsrp'], ['DHCP, relais', 'dhcp'], ['DNS', 'dns'], ['web, mail', 'web'], ['NAT, PAT, wildcard', 'nat'],
  ['IPv6, EUI-64', 'ipv6'], ['ping, tracert, ICMP, ARP', 'icmp'], ['ports, TCP, UDP', 'tcp'], ['ouvrir une page web', 'pageweb'],
  ['calcul de débit', 'perf'], ['RIP', 'rip'], ['OSPF', 'ospf'], ['SDN, API REST', 'sdn'], ['pièges', 'pieges'], ['un sigle inconnu', 'sigles']
];
window.FICHE_INDEX_HTML = '<div class="f-index"><b class="f-print-only">FICHE DE RÉVISION RÉSEAUX — sigles expliqués en 29. </b><b>Je dois… → section</b> (recto : 1 à 15 · verso : 16 à 29) · ' + window.FICHE_INDEX.map(function (e) {
  var sec = window.FICHE_SECTIONS.filter(function (s) { return s.id === e[1]; })[0];
  return '<span class="f-ix" data-f="' + e[1] + '">' + e[0] + ' <b>' + sec.t.split('.')[0] + '</b></span>';
}).join(' · ') + '</div>';
window.FICHE = window.FICHE_SECTIONS.map(function (s) {
  return '<div class="f-sec' + (s.warn ? ' f-warn' : '') + '" id="f-' + s.id + '"><h4>' + s.t + '</h4>' + s.h + '</div>';
}).join('');
