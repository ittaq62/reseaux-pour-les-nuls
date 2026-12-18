(function () {
  window.MODULES = window.MODULES || [];
  window.MODULES.push({
  id: 'derniere', num: 0.5, label: '0 bis', icon: '🎯', titre: 'Dernière minute : cours et QCM d’examen',
  sous: 'Les vrais essentiels, des réponses toutes prêtes à écrire, puis 34 questions du type de l’examen',
  source: 'Types de questions du sujet d’évaluation 2025 et de tes TD, avec d’autres valeurs',
  cours: `
<div class="memo"><b>📌 Où sont les points ?</b> Dans le QCM du sujet 2025, <b>8 questions sur 18</b> demandent de reconnaître une adresse réseau ou une adresse de diffusion. Commence par le bloc 1 : c’est le plus rentable. Ensuite, fais les 34 questions : les thèmes les plus probables sont au début, tu peux donc t’arrêter quand tu veux. Ce ne sont pas les vraies questions de ton examen, mais des questions du même type.</div>

<h3>1. Réseau, diffusion ou machine ? (à savoir faire les yeux fermés)</h3>
<p>Le masque coupe l’adresse en deux : le début désigne le <b>réseau</b>, la fin désigne la <b>machine</b>. « /26 » veut dire : les 26 premiers bits sont le réseau. Les adresses vont par blocs, et la taille d’un bloc s’appelle le <b>pas</b>.</p>
<table>
<tr><th>Octet du masque</th><th>128</th><th>192</th><th>224</th><th>240</th><th>248</th><th>252</th><th>254</th><th>255</th></tr>
<tr><td><b>Pas</b> (256 − octet)</td><td>128</td><td>64</td><td>32</td><td>16</td><td>8</td><td>4</td><td>2</td><td>1</td></tr>
<tr><td>Dans le <b>4e octet</b></td><td>/25</td><td>/26</td><td>/27</td><td>/28</td><td>/29</td><td>/30</td><td>—</td><td>—</td></tr>
<tr><td>→ machines</td><td>126</td><td>62</td><td>30</td><td>14</td><td>6</td><td>2</td><td>—</td><td>—</td></tr>
<tr><td>Dans le <b>3e octet</b></td><td>/17</td><td>/18</td><td>/19</td><td>/20</td><td>/21</td><td>/22</td><td>/23</td><td>/24</td></tr>
<tr><td>→ machines</td><td>32 766</td><td>16 382</td><td>8 190</td><td>4 094</td><td>2 046</td><td>1 022</td><td>510</td><td>254</td></tr>
</table>
<p><b>Le test éclair</b>, pour chaque proposition du QCM : regarde l’octet où tombe le masque (4e de /25 à /30, 3e de /17 à /24).</p>
<ul>
<li><b>Adresse réseau</b> : cet octet est un <b>multiple du pas</b>, et tout ce qui suit vaut <b>0</b>.</li>
<li><b>Adresse de diffusion</b> : cet octet <b>+ 1</b> est un multiple du pas, et tout ce qui suit vaut <b>255</b>.</li>
<li><b>Sinon</b> : c’est une machine ordinaire.</li>
</ul>
<div class="demo">192.168.1.96/27   pas 32 · 96 = 3 × 32                  → RÉSEAU
192.168.1.95/27   pas 32 · 95 + 1 = 96 = 3 × 32         → DIFFUSION
192.168.1.96/26   pas 64 · ni 96 ni 97 multiple de 64   → MACHINE (réseau 192.168.1.64)
10.0.6.0/23       pas 2 · 6 est un multiple, puis 0     → RÉSEAU
10.0.7.0/23       pas 2 · 7 n’est pas un multiple       → MACHINE (réseau 10.0.6.0)
10.0.7.255/23     pas 2 · 7 + 1 = 8, puis 255           → DIFFUSION</div>
<p>Avec <b>/16</b>, ce sont les deux derniers octets qui comptent : 172.16.<b>0.0</b> = réseau, 172.16.<b>255.255</b> = diffusion. Avec <b>/8</b>, les trois derniers.</p>
<div class="warnbox"><b>⚠ Le piège préféré :</b> la même adresse change de rôle selon le masque. Finir par .0 ou .255 ne suffit pas : fais toujours le test avec le pas.</div>

<h3>2. Trouver le bon masque et découper (VLSM)</h3>
<p>Il faut un bloc assez grand pour <b>les machines + 2</b> (l’adresse réseau et la diffusion ne se donnent à personne). Tailles de blocs : 4, 8, 16, 32, 64, 128, 256. Sers les besoins <b>du plus grand au plus petit</b>, à la suite.</p>
<div class="demo">10.1.1.0/24 pour 100, 50, 20 machines et une liaison entre 2 routeurs
100 + 2 → bloc 128 → 10.1.1.0/25     (.0 à .127)
 50 + 2 → bloc 64  → 10.1.1.128/26   (.128 à .191)
 20 + 2 → bloc 32  → 10.1.1.192/27   (.192 à .223)
  2 + 2 → bloc 4   → 10.1.1.224/30   (.224 à .227)</div>
<p>Première adresse utilisable = réseau + 1. Dernière = diffusion − 1.</p>

<h3>3. Adresses à reconnaître d’un coup d’œil</h3>
<table><tr><th>Adresse</th><th>C’est…</th></tr>
<tr><td><b>10.</b>x.x.x</td><td>privée</td></tr>
<tr><td><b>172.16</b> à <b>172.31</b></td><td>privée (172.15 et 172.32 sont <b>publiques</b>)</td></tr>
<tr><td><b>192.168.</b>x.x</td><td>privée (192.169 est publique)</td></tr>
<tr><td>169.254.x.x</td><td>le PC n’a pas reçu d’adresse d’un serveur DHCP</td></tr>
<tr><td>127.0.0.1</td><td>la machine elle-même</td></tr>
<tr><td>224 à 239</td><td>multicast : un groupe de machines</td></tr></table>

<h3>4. Les réflexes : tu lis ceci → tu réponds cela</h3>
<table><tr><th>La question parle de…</th><th>Réponse</th></tr>
<tr><td>boucle ou tempête de diffusion entre switchs</td><td><b>STP</b></td></tr>
<tr><td>passerelle en panne, passerelle de secours</td><td><b>HSRP</b> (ou VRRP)</td></tr>
<tr><td>routage dynamique, adaptatif</td><td><b>OSPF</b>, <b>RIP</b> (ni HSRP, ni STP, ni TCP)</td></tr>
<tr><td>trouver la MAC à partir de l’IP</td><td><b>ARP</b></td></tr>
<tr><td>trouver l’IP à partir du nom</td><td><b>DNS</b></td></tr>
<tr><td>donner les adresses automatiquement</td><td><b>DHCP</b> : Discover, Offer, Request, Ack</td></tr>
<tr><td>serveur DHCP dans un autre réseau</td><td><b>relais DHCP</b> sur le routeur</td></tr>
<tr><td>plusieurs VLAN sur un même câble</td><td><b>trunk</b>, norme <b>802.1Q</b></td></tr>
<tr><td>faire communiquer deux VLAN</td><td>un <b>routeur</b> ou un switch de niveau 3</td></tr>
<tr><td>ping, tracert, message d’erreur</td><td><b>ICMP</b></td></tr>
<tr><td>beaucoup de PC, une seule adresse publique</td><td><b>PAT</b> (NAT avec surcharge)</td></tr>
<tr><td>envoyer un mail · le lire</td><td><b>SMTP</b> · <b>POP3</b> ou <b>IMAP</b></td></tr></table>
<p>Ports à connaître : HTTP <b>80</b>, HTTPS <b>443</b>, DNS <b>53</b>, SMTP <b>25</b>, POP3 <b>110</b>, IMAP <b>143</b>, SSH <b>22</b>, DHCP <b>67</b> (serveur) et 68 (client).</p>

<h3>5. Les couches, TCP et UDP</h3>
<table><tr><th>Couche OSI</th><th>Rôle</th><th>On y trouve</th><th>Nom du bloc</th></tr>
<tr><td>7 Application (puis 6 Présentation, 5 Session)</td><td>les services</td><td>HTTP, DNS, DHCP, SMTP, FTP</td><td>données</td></tr>
<tr><td><b>4 Transport</b></td><td>de programme à programme</td><td><b>TCP, UDP</b>, numéros de port</td><td>segment (TCP), datagramme (UDP)</td></tr>
<tr><td><b>3 Réseau</b></td><td>de réseau à réseau</td><td><b>IP, ICMP</b>, routeur</td><td>paquet</td></tr>
<tr><td><b>2 Liaison</b></td><td>dans le réseau local</td><td>Ethernet, adresses <b>MAC</b>, switch, <b>STP</b></td><td>trame</td></tr>
<tr><td>1 Physique</td><td>les signaux</td><td>câbles, hub</td><td>bits</td></tr></table>
<p><b>ARP</b> se place entre les couches 2 et 3. La couche N <b>rend service</b> à la couche du dessus (N+1) et <b>utilise</b> celle du dessous (N−1).</p>
<table><tr><th></th><th>TCP</th><th>UDP</th></tr>
<tr><td>Connexion</td><td>oui : SYN, SYN-ACK, ACK</td><td>non</td></tr>
<tr><td>Fiable</td><td>oui, il renvoie ce qui est perdu</td><td>non, mais rapide</td></tr>
<tr><td>En-tête</td><td>ports, somme de contrôle, <b>et surtout séquence, acquittement, fenêtre</b></td><td>ports, longueur, somme de contrôle : <b>8 octets, rien d’autre</b></td></tr></table>

<h3>6. Suivre une trame</h3>
<p><b>Les adresses MAC changent à chaque routeur. Les adresses IP restent les mêmes</b> du départ à l’arrivée (sauf s’il y a du NAT).</p>
<div class="demo">PC ──── R1 ──── R2 ──── Serveur
IP source = PC et IP destination = Serveur, du début à la fin

PC → R1 :       MAC source PC · MAC destination R1
R1 → R2 :       MAC source R1 · MAC destination R2
R2 → Serveur :  MAC source R2 · MAC destination Serveur</div>
<p>Ce que ta machine émet, caches vides, si tu tapes un <b>nom</b> :</p>
<ul><li><code>ping</code> d’un nom : <b>ARP → DNS → ICMP</b> (pas de TCP) ;</li>
<li>page web : <b>ARP → DNS → TCP (SYN, puis ACK) → HTTP (GET)</b>.</li></ul>

<h3>7. Routage</h3>
<p><b>Choisir une route</b> : parmi celles qui contiennent la destination, le routeur prend le <b>masque le plus long</b> (/24 gagne contre /16). Si rien ne correspond : la route par défaut <b>0.0.0.0/0</b>.</p>
<p><b>Écrire une table</b> : une ligne par réseau. Réseau connecté : pas de routeur voisin à traverser. Réseau distant : <b>passerelle = l’adresse du routeur voisin</b>, interface = <b>ta</b> propre adresse sur ce lien.</p>
<div class="demo">LAN 192.168.1.0/24 ── R1 (10.0.0.1) ──── (10.0.0.2) R2 ── LAN 192.168.2.0/24

Sur R1 :  192.168.2.0   255.255.255.0   passerelle 10.0.0.2   interface 10.0.0.1
Sur R2 :  192.168.1.0   255.255.255.0   passerelle 10.0.0.1   interface 10.0.0.2</div>
<table><tr><th></th><th>RIP</th><th>OSPF</th></tr>
<tr><td>Famille</td><td>vecteur de distance</td><td>état de liens</td></tr>
<tr><td>Choisit le chemin…</td><td>avec le moins de <b>sauts</b> (15 au maximum)</td><td>de plus petit <b>coût</b> (lien rapide = coût faible)</td></tr>
<tr><td>Distance administrative (Cisco)</td><td>120</td><td><b>110</b> : préféré à RIP</td></tr></table>

<h3>8. VLAN et trunk : quels ports taguer ?</h3>
<p>Un VLAN = un réseau IP à part. Pour chaque câble, pose-toi une seule question : <b>plusieurs VLAN passent-ils dessus ?</b> Oui → trunk, <b>aux deux bouts</b> (entre deux switchs, et entre le switch et le routeur qui relie les VLAN). Non → access (PC, imprimante, serveur).</p>

<h3>9. IPv6 en 4 règles</h3>
<ul>
<li><b>Compacter</b> : enlève les zéros <b>au début</b> de chaque groupe (00A0 → A0, jamais A), puis remplace <b>une seule</b> suite de groupes nuls, la plus longue, par « :: ».</li>
<li><b>Étendre</b> : il faut 8 groupes de 4 chiffres. « :: » remplace les groupes qui manquent. Moins de 8 groupes sans « :: », ou deux fois « :: » : l’adresse est <b>fausse</b>, écris-le.</li>
<li><b>Réseau en /64</b> : garde les <b>4 premiers groupes</b>, une fois l’adresse étendue.</li>
<li><b>Lien local depuis la MAC</b> : coupe la MAC en deux, mets <b>FFFE</b> au milieu, change le 1er octet (00 → 02, 02 → 00), ajoute <b>FE80::</b> devant.</li>
</ul>
<div class="demo">2001:0DB8:0000:0000:0000:0000:00A0:0001  →  2001:DB8::A0:1
MAC 00-03-FF-18-12-EE  →  0203:FFFF:FE18:12EE  →  FE80::203:FFFF:FE18:12EE</div>

<h3>10. Réponses toutes prêtes pour les questions à rédiger</h3>
<table><tr><th>On te demande…</th><th>Écris…</th></tr>
<tr><td><b>Quel routage choisir ?</b> (liaisons rapides + liaisons lentes de secours)</td><td>« Je choisis <b>OSPF</b>. C’est un routage dynamique : si un lien tombe, les routeurs calculent seuls un autre chemin. Son coût dépend du débit : les liaisons lentes ne servent donc qu’en secours. RIP compte seulement les sauts, il pourrait prendre la liaison lente. »</td></tr>
<tr><td><b>Un service est réparti sur deux bâtiments</b></td><td>« Je crée <b>un VLAN par réseau</b> sur les switchs des deux bâtiments. Les ports des postes sont en <b>access</b>. Le lien entre les switchs et le lien vers le routeur sont en <b>trunk 802.1Q</b>. Sur le routeur, je crée une <b>sous-interface par VLAN</b> ; son adresse est la passerelle de ce VLAN. »</td></tr>
<tr><td><b>Adapter le DHCP</b></td><td>« J’ajoute une <b>étendue</b> pour le nouveau réseau : plage, masque, passerelle de ce réseau, DNS. Le serveur est dans un autre réseau : j’active un <b>relais DHCP</b> sur l’interface du routeur côté postes, car la demande DHCP est une diffusion et ne traverse pas un routeur. »</td></tr>
<tr><td><b>Un 2e routeur en cas de panne</b></td><td>« Je configure <b>HSRP</b> sur les deux routeurs, dans chaque réseau. Ils partagent une <b>adresse IP virtuelle</b>, différente de leurs adresses réelles : elle devient la passerelle des postes, donc je la mets aussi dans le DHCP. Le routeur principal a la priorité la plus haute, avec <b>preempt</b>. Le second routeur connaît les mêmes réseaux et a le même relais DHCP. »</td></tr>
<tr><td><b>Comparer IPv4 et IPv6</b></td><td>32 bits / <b>128 bits</b> · décimal / <b>hexadécimal</b> · diffusion / <b>pas de diffusion</b> (multicast) · ARP / <b>NDP</b> (découverte des voisins) · NAT courant / inutile le plus souvent · en-tête variable avec somme de contrôle / <b>en-tête fixe de 40 octets, sans</b> somme de contrôle</td></tr>
<tr><td><b>Cette adresse est-elle utilisable ?</b></td><td>Calcule d’abord le réseau et la diffusion. Refuse : l’adresse réseau, la diffusion, une adresse d’un autre réseau, une adresse déjà prise (serveur, passerelle). Donne la raison à chaque fois.</td></tr></table>

<h3>11. Le jour J</h3>
<ul>
<li>« <b>Laquelle</b> » = une seule réponse. « <b>Lesquelles</b> » = teste chaque proposition, une par une.</li>
<li>Écris le calcul, même court : « /27, pas 32, donc réseau .64 ».</li>
<li>Recopie le tableau du bloc 1 au brouillon dès le début, si ta fiche n’est pas sous tes yeux.</li>
<li>Une donnée du sujet semble fausse ? Dis-le en une phrase, pose une hypothèse et continue.</li>
<li>Arrive 15 minutes avant, carte étudiante sur la table, téléphone et montre connectée éteints dans le sac. La calculatrice n’est permise que si le sujet le dit.</li>
</ul>
`,
  questions: [
    /* ========== 1. Adresses (le plus probable) ========== */
    { id: 'der1', lvl: 1, type: 'multi', q: 'Parmi ces quatre adresses, lesquelles sont des adresses de <b>diffusion</b> ?',
      choices: ['192.168.10.255/24', '192.168.10.127/25', '192.168.10.127/24', '192.168.10.64/26'], good: [0, 1],
      hints: ['Test éclair : l’octet + 1 doit être un multiple du pas.', '/24 → le 4e octet doit valoir 255. /25 → pas 128. /26 → pas 64.'],
      explain: '<b>.255/24</b> : oui. <b>.127/25</b> : pas 128, 127 + 1 = 128 → oui. .127/24 : simple machine. .64/26 : 64 est un multiple de 64 → c’est une adresse <b>réseau</b>.' },
    { id: 'der2', lvl: 2, type: 'qcm', q: 'Quelle est l’adresse réseau de la machine <b>192.168.20.200/27</b> ?',
      choices: ['192.168.20.192', '192.168.20.200', '192.168.20.224', '192.168.20.0'], good: 0,
      hints: ['/27 → masque .224 → pas 32.', 'Multiples de 32 : 0, 32, 64, 96, 128, 160, 192, 224. Lequel est juste en dessous de 200 ?'],
      explain: '/27 → pas 32. 200 est entre 192 et 223 : réseau <b>192.168.20.192</b>, diffusion 192.168.20.223.' },
    { id: 'der3', lvl: 2, type: 'qcm', q: 'Un réseau doit accueillir <b>50 machines</b>. Quel masque convient en gaspillant le moins d’adresses ?',
      choices: ['255.255.255.192 (/26)', '255.255.255.224 (/27)', '255.255.255.128 (/25)', '255.255.255.240 (/28)'], good: 0,
      hints: ['50 machines + 2 = 52 adresses.', 'Quelle est la plus petite taille de bloc qui contient 52 : 32, 64 ou 128 ?'],
      explain: '52 adresses → bloc de <b>64</b> → <b>/26</b>, soit 62 machines. /27 n’en permet que 30 ; /25 en permet 126, c’est trop large.' },
    { id: 'der4', lvl: 2, type: 'multi', q: 'Parmi ces six adresses, lesquelles sont <b>privées</b> (non routées sur Internet) ?',
      choices: ['172.31.4.1', '10.200.0.1', '192.168.255.1', '172.15.4.1', '192.186.0.1', '100.10.1.1'], good: [0, 1, 2],
      hints: ['Trois plages seulement : 10.x, 172.16 à 172.31, 192.168.x.', 'Relis bien les chiffres : 168 ou 186 ?'],
      explain: '<b>172.31</b> (entre 16 et 31), <b>10.x</b> et <b>192.168.x</b> sont privées. 172.<b>15</b> est juste avant la plage, 192.<b>186</b> n’est pas 192.168, et 100.10 n’a rien de privé.' },
    { id: 'der5', lvl: 3, type: 'qcm', q: 'Deux PC sont sur le même switch, sans VLAN : <b>192.168.1.60/26</b> et <b>192.168.1.70/26</b>. Peuvent-ils communiquer directement, sans routeur ?',
      choices: ['Non : ils sont dans deux réseaux différents, il faut un routeur', 'Oui : ils sont sur le même switch', 'Oui : leurs adresses commencent toutes deux par 192.168.1', 'Non : 192.168.1.70 est une adresse de diffusion'], good: 0,
      hints: ['/26 → pas 64. Dans quel bloc tombe chaque adresse ?'],
      explain: '/26 → blocs 0 à 63 et 64 à 127. 60 est dans le réseau <b>192.168.1.0</b>, 70 dans le réseau <b>192.168.1.64</b> : il faut un <b>routeur</b>, même sur le même switch.' },
    { id: 'der6', lvl: 4, type: 'multi', q: 'Parmi ces quatre adresses, lesquelles sont des adresses <b>réseau</b> ?',
      choices: ['172.16.8.0/21', '10.0.0.96/27', '172.16.8.0/20', '10.0.0.96/26'], good: [0, 1],
      hints: ['/21 → pas 8 sur le 3e octet ; /20 → pas 16 sur le 3e octet.', '/27 → pas 32 ; /26 → pas 64, sur le 4e octet.'],
      explain: '<b>172.16.8.0/21</b> : 8 est un multiple de 8 → réseau. <b>10.0.0.96/27</b> : 96 = 3 × 32 → réseau. Avec /20 (pas 16), 172.16.8.0 est une machine du réseau 172.16.0.0. Avec /26 (pas 64), 10.0.0.96 est une machine du réseau 10.0.0.64.' },
    { id: 'der7', lvl: 4, type: 'qcm', q: 'Quelle est l’adresse de diffusion du réseau de la machine <b>172.20.50.10/20</b> ?',
      choices: ['172.20.63.255', '172.20.50.255', '172.20.48.255', '172.20.255.255'], good: 0,
      hints: ['/20 → masque 255.255.240.0 → pas 16 sur le 3e octet.', 'Multiples de 16 autour de 50 : 48 et 64. La diffusion est juste avant 64.'],
      explain: 'Le réseau commence à <b>172.20.48.0</b>, le suivant à 172.20.64.0. La diffusion est juste avant : <b>172.20.63.255</b>.' },
    { id: 'der8', lvl: 5, type: 'multi', q: 'Ton réseau est <b>172.16.16.0/22</b>. Lesquelles de ces adresses peux-tu donner à une machine ?',
      choices: ['172.16.17.0', '172.16.18.255', '172.16.19.254', '172.16.16.0', '172.16.19.255', '172.16.20.1'], good: [0, 1, 2],
      hints: ['/22 → pas 4 sur le 3e octet : le réseau va de 172.16.16.0 à 172.16.19.255.', 'Dans ce bloc, seules la toute première et la toute dernière adresse sont interdites.'],
      explain: 'Le bloc va de 172.16.16.0 (réseau) à 172.16.19.255 (diffusion). <b>172.16.17.0</b> et <b>172.16.18.255</b> sont au milieu : ce sont des machines ordinaires, comme <b>172.16.19.254</b>. 172.16.20.1 est dans le réseau suivant.' },
    { id: 'der9', lvl: 5, type: 'qcm', q: 'Tu découpes <b>192.168.50.0/24</b> en VLSM, du plus grand besoin au plus petit : 60 machines, 28 machines, 12 machines, puis une liaison entre deux routeurs. Quel sous-réseau reçoivent les <b>12 machines</b> ?',
      choices: ['192.168.50.96/28', '192.168.50.64/28', '192.168.50.96/27', '192.168.50.112/28'], good: 0,
      hints: ['60 + 2 → bloc de 64. 28 + 2 → bloc de 32. 12 + 2 → bloc de 16.', 'Pose les blocs à la suite : 0, puis 64, puis…'],
      explain: '60 → 192.168.50.0/26 (0 à 63). 28 → 192.168.50.64/27 (64 à 95). 12 → <b>192.168.50.96/28</b> (96 à 111). La liaison → 192.168.50.112/30.' },
    { id: 'der10', lvl: 6, type: 'multi', q: 'Version difficile : parmi ces six adresses, lesquelles sont des adresses de <b>diffusion</b> ?',
      choices: ['172.16.3.255/22', '192.168.7.95/27', '10.5.255.255/15', '172.16.2.255/22', '192.168.7.95/26', '10.4.255.255/15'], good: [0, 1, 2],
      hints: ['/22 → pas 4 (3e octet). /27 → pas 32. /26 → pas 64. /15 → pas 2 sur le 2e octet.', 'L’octet + 1 doit être un multiple du pas, et la suite doit valoir 255.'],
      explain: '172.16.<b>3</b>.255/22 : 3 + 1 = 4 → oui. .<b>95</b>/27 : 96 = 3 × 32 → oui. 10.<b>5</b>.255.255/15 : 5 + 1 = 6, multiple de 2 → oui. Les trois autres échouent au test (3, 96 et 5 ne sont pas des multiples de 4, 64 et 2) : ce sont des machines.' },

    /* ========== 2. Couches et protocoles ========== */
    { id: 'der11', lvl: 1, type: 'multi', q: 'Parmi ces protocoles, lesquels sont dans la couche <b>application</b> (couche 7) ?',
      choices: ['HTTP', 'DNS', 'DHCP', 'SMTP', 'UDP', 'ICMP', 'IP'], good: [0, 1, 2, 3],
      hints: ['Ceux qui rendent un service : web, noms, adresses, mail.'],
      explain: '<b>HTTP, DNS, DHCP, SMTP</b>. UDP est en couche 4, IP et ICMP en couche 3.' },
    { id: 'der12', lvl: 2, type: 'multi', q: 'Couches et équipements : lesquelles de ces affirmations sont vraies ?',
      choices: ['Le routage des paquets se fait à la couche 3', 'Le bloc de données de la couche 2 s’appelle une trame', 'À l’émission, ajouter un en-tête aux données s’appelle l’encapsulation', 'Un switch de niveau 2 choisit le port de sortie d’après l’adresse IP', 'La couche transport est la couche 3'], good: [0, 1, 2],
      hints: ['Switch de niveau 2 : quelle adresse lit-il ?', 'Transport = TCP et UDP : quelle couche ?'],
      explain: 'Le routage est bien en couche 3, le bloc de la couche 2 est la trame, et ajouter un en-tête, c’est encapsuler. Un switch de niveau 2 lit l’adresse <b>MAC</b> de destination, et la couche transport est la couche <b>4</b>.' },
    { id: 'der13', lvl: 4, type: 'multi', q: 'Quels champs trouve-t-on dans l’en-tête <b>TCP</b> mais <b>pas</b> dans l’en-tête UDP ?',
      choices: ['Le numéro de séquence', 'Le numéro d’acquittement', 'La fenêtre', 'Les numéros de port', 'La somme de contrôle', 'Les adresses IP'], good: [0, 1, 2],
      hints: ['TCP est fiable : de quoi a-t-il besoin pour suivre les données ?', 'L’en-tête UDP : ports, longueur, somme de contrôle.'],
      explain: '<b>Séquence, acquittement et fenêtre</b> servent à la fiabilité et au contrôle du débit : propres à TCP. Les ports et la somme de contrôle sont dans les deux. Les adresses IP sont dans l’en-tête <b>IP</b> (couche 3).' },
    { id: 'der14', lvl: 3, type: 'match', q: 'Associe chaque service à son port habituel, côté serveur.',
      pairs: [['HTTP', '80'], ['HTTPS', '443'], ['DNS', '53'], ['SMTP', '25'], ['SSH', '22'], ['DHCP', '67']],
      hints: ['Web : 80, et 443 en sécurisé.', 'Relis la ligne « Ports à connaître » du bloc 4.'],
      explain: 'HTTP 80, HTTPS 443, DNS 53, SMTP 25, SSH 22, DHCP 67 côté serveur (68 côté client).' },

    /* ========== 3. Réseau local, trames, VLAN ========== */
    { id: 'der15', lvl: 1, type: 'qcm', q: 'Trois switchs sont reliés en triangle pour avoir un lien de secours. Que fait <b>STP</b> ?',
      choices: ['Il bloque un port pour casser la boucle, et le rouvre si un lien tombe', 'Il partage le trafic entre les trois liens', 'Il donne une passerelle de secours aux PC', 'Il met tous les liens en trunk'], good: 0,
      hints: ['Le danger d’un triangle de switchs : une trame de diffusion qui tourne sans fin.'],
      explain: 'STP <b>bloque un port</b> : plus de boucle, donc pas de tempête de diffusion. Si un lien actif tombe, il rouvre le port bloqué. La passerelle de secours, c’est HSRP.' },
    { id: 'der16', lvl: 1, type: 'qcm', q: 'Sur le même switch, un PC du VLAN 10 et un PC du VLAN 20 n’arrivent pas à communiquer. Que faut-il ?',
      choices: ['Un routeur ou un switch de niveau 3, qui route entre les deux VLAN', 'Un câble plus rapide', 'Activer STP', 'Un deuxième serveur DNS'], good: 0,
      hints: ['Un VLAN = un réseau à part. Qui relie deux réseaux ?'],
      explain: 'Deux VLAN sont deux réseaux séparés : il faut du <b>routage inter-VLAN</b>, fait par un routeur ou un switch de niveau 3.' },
    { id: 'der17', lvl: 3, type: 'multi', q: 'Les VLAN 10 et 20 existent sur SW1 et sur SW2. R1 route entre ces deux VLAN par son interface G0/0.<div class="demo">PC (VLAN 10) ── port 1 [SW1] port 24 ──── port 24 [SW2] port 5 ── Serveur (VLAN 20)\n                      port 23\n                         │\n                       G0/0 [R1] G0/1 ──── Internet</div>Quels ports faut-il mettre en mode <b>trunk</b> (802.1Q) ?',
      choices: ['Le port 24 de SW1', 'Le port 24 de SW2', 'Le port 23 de SW1', 'G0/0 de R1', 'Le port 1 de SW1', 'Le port 5 de SW2', 'G0/1 de R1'], good: [0, 1, 2, 3],
      hints: ['Pour chaque câble : est-ce que plusieurs VLAN passent dessus ?', 'Un lien trunk est configuré aux deux bouts.'],
      explain: 'Deux câbles portent les deux VLAN : <b>SW1–SW2</b> (ports 24 des deux côtés) et <b>SW1–R1</b> (port 23 et G0/0, avec une sous-interface par VLAN). Le PC et le serveur sont dans un seul VLAN : access. G0/1 mène à Internet : pas de VLAN.' },
    { id: 'der18', lvl: 5, type: 'multi', q: 'Un PC envoie un paquet à un serveur : PC → R1 → R2 → serveur (pas de NAT, liens Ethernet). Que contient la trame sur le lien <b>entre R1 et R2</b> ?',
      choices: ['MAC source = R1', 'MAC destination = R2', 'IP source = le PC', 'IP destination = le serveur', 'MAC destination = le serveur', 'IP source = R1'], good: [0, 1, 2, 3],
      hints: ['Les MAC changent à chaque routeur, pas les IP.'],
      explain: 'Les <b>MAC</b> sont celles des deux voisins du lien : R1 vers R2. Les <b>IP</b> sont celles des deux extrémités : le PC et le serveur.' },
    { id: 'der19', lvl: 3, type: 'multi', q: 'Les caches de ta machine sont vides. Tu ouvres <code>http://www.exemple.fr</code> dans ton navigateur. Lesquels de ces messages <b>ta machine</b> émet-elle ?',
      choices: ['Une requête ARP', 'Une requête DNS', 'Un segment TCP SYN', 'Une requête HTTP GET', 'Un segment TCP SYN-ACK', 'Une demande d’écho ICMP'], good: [0, 1, 2, 3],
      hints: ['Suis l’ordre : une MAC, puis une adresse IP, puis une connexion, puis la page.', 'Qui répond SYN-ACK : toi ou le serveur ?'],
      explain: '<b>ARP</b> (MAC de la passerelle), <b>DNS</b> (adresse du site), <b>TCP SYN</b> (ouverture de la connexion), <b>HTTP GET</b> (demande de la page). Le SYN-ACK vient du <b>serveur</b> ; la demande d’écho ICMP, c’est pour ping.' },

    /* ========== 4. Routage et tolérance de panne ========== */
    { id: 'der20', lvl: 1, type: 'qcm', q: 'Quel champ de l’en-tête IP évite qu’un paquet tourne sans fin dans une boucle de routage ?',
      choices: ['Le TTL (durée de vie), diminué de 1 par chaque routeur', 'La somme de contrôle', 'Le numéro de port', 'L’adresse MAC'], good: 0,
      hints: ['À 0, le paquet est détruit.'],
      explain: 'Chaque routeur enlève 1 au <b>TTL</b>. À 0, le paquet est détruit et un message <b>ICMP</b> « durée de vie dépassée » est envoyé à l’émetteur : c’est ce qu’utilise tracert.' },
    { id: 'der21', lvl: 3, type: 'qcm', q: 'Un routeur a ces quatre routes. Par où envoie-t-il un paquet pour <b>10.1.3.7</b> ?<div class="demo">0.0.0.0/0    via A\n10.0.0.0/8   via B\n10.1.0.0/16  via C\n10.1.2.0/24  via D</div>',
      choices: ['Par C', 'Par D', 'Par B', 'Par A'], good: 0,
      hints: ['Élimine d’abord les réseaux qui ne contiennent pas 10.1.3.7.', 'Parmi ceux qui restent, garde le masque le plus long.'],
      explain: '10.1.2.0/24 ne contient pas 10.1.<b>3</b>.7. Les trois autres le contiennent ; le masque le plus long est /16 : <b>via C</b>.' },
    { id: 'der22', lvl: 3, type: 'qcm', q: 'Quelle route faut-il ajouter sur <b>R1</b> pour joindre le LAN de R2 ?<div class="demo">LAN 192.168.10.0/24 ── R1 (10.0.0.5) ──── lien 10.0.0.4/30 ──── (10.0.0.6) R2 ── LAN 192.168.20.0/24</div>',
      choices: ['192.168.20.0 / 255.255.255.0, passerelle 10.0.0.6', '192.168.20.0 / 255.255.255.0, passerelle 10.0.0.5', '192.168.10.0 / 255.255.255.0, passerelle 10.0.0.6', '10.0.0.4 / 255.255.255.252, passerelle 192.168.20.0'], good: 0,
      hints: ['Réseau = celui que tu veux atteindre.', 'Passerelle = l’adresse du voisin, pas la tienne.'],
      explain: 'Réseau à atteindre : <b>192.168.20.0/24</b>. Passerelle : le voisin sur le lien, <b>10.0.0.6</b>. L’interface de sortie de R1 est sa propre adresse, 10.0.0.5. Il faut aussi la route du retour sur R2.' },
    { id: 'der23', lvl: 4, type: 'multi', q: 'RIP et OSPF : lesquelles de ces affirmations sont vraies ?',
      choices: ['RIP choisit le chemin qui a le moins de sauts', 'OSPF est un protocole à état de liens', 'Si RIP et OSPF proposent la même route, un routeur Cisco garde celle d’OSPF', 'RIP choisit toujours le lien le plus rapide', 'HSRP est aussi un protocole de routage dynamique'], good: [0, 1, 2],
      hints: ['Distance administrative : OSPF 110, RIP 120. Laquelle est préférée ?', 'RIP ne connaît pas le débit des liens.'],
      explain: 'RIP = nombre de <b>sauts</b> (15 au maximum), sans regarder le débit. OSPF = <b>état de liens</b>, coût lié au débit. La distance administrative la <b>plus petite</b> gagne : OSPF (110) devant RIP (120). HSRP ne route pas : il offre une passerelle de secours.' },
    { id: 'der24', lvl: 3, type: 'qcm', q: 'Deux routeurs, <b>192.168.1.2</b> et <b>192.168.1.3</b>, sont en HSRP avec l’adresse virtuelle <b>192.168.1.1</b>. Quelle passerelle le DHCP doit-il donner aux PC ?',
      choices: ['192.168.1.1', '192.168.1.2', '192.168.1.3', 'Les adresses 192.168.1.2 et 192.168.1.3'], good: 0,
      hints: ['Quelle adresse reste valable même si un routeur tombe ?'],
      explain: 'L’adresse <b>virtuelle 192.168.1.1</b> : elle est toujours portée par le routeur actif. Avec 192.168.1.2, les PC perdraient leur passerelle si ce routeur tombait.' },
    { id: 'der25', lvl: 6, type: 'multi', q: 'R1 peut joindre le LAN de R3 par deux chemins : un lien direct de <b>4 Mbit/s</b>, ou en passant par R2 avec deux liens de <b>128 Mbit/s</b>. Lesquelles de ces affirmations sont vraies ?',
      choices: ['Avec RIP, le trafic prend le lien direct', 'Avec OSPF, le trafic passe par R2', 'Avec OSPF, si R2 tombe en panne, le trafic bascule sur le lien direct', 'Avec RIP, le trafic passe par R2 car c’est plus rapide', 'Avec OSPF, le lien direct est choisi car il a un seul saut'], good: [0, 1, 2],
      hints: ['RIP compte les routeurs à traverser.', 'Coût OSPF = 100 ÷ débit en Mbit/s, avec un minimum de 1 par lien : 25 d’un côté, 1 + 1 de l’autre.'],
      explain: 'RIP : le lien direct a <b>moins de sauts</b>, il gagne même s’il est lent. OSPF : 100 ÷ 4 = <b>25</b> en direct, contre 1 + 1 = <b>2</b> par R2 → il passe par R2. OSPF est dynamique : si R2 tombe, il <b>bascule</b> sur le lien de 4 Mbit/s.' },

    /* ========== 5. Services ========== */
    { id: 'der26', lvl: 1, type: 'qcm', q: 'Un PC démarre et demande une adresse. Quel est l’ordre des 4 messages <b>DHCP</b> ?',
      choices: ['Discover, Offer, Request, Ack', 'Request, Offer, Discover, Ack', 'Discover, Request, Offer, Ack', 'Offer, Discover, Ack, Request'], good: 0,
      hints: ['Retiens DORA.'],
      explain: '<b>D</b>iscover (le PC cherche un serveur), <b>O</b>ffer (le serveur propose), <b>R</b>equest (le PC accepte), <b>A</b>ck (le serveur confirme).' },
    { id: 'der27', lvl: 4, type: 'multi', q: 'Les PC d’un réseau se retrouvent avec une adresse en <b>169.254.x.x</b>. Leur serveur DHCP est dans un autre réseau, derrière un routeur. Quelles causes sont possibles ?',
      choices: ['Le relais DHCP n’est pas configuré sur le routeur', 'Le service DHCP est arrêté', 'L’étendue n’a plus d’adresse libre', 'Le serveur DNS est en panne', 'L’étendue donne une mauvaise passerelle'], good: [0, 1, 2],
      hints: ['169.254 = le PC n’a reçu <b>aucune</b> adresse.', 'Une mauvaise passerelle empêche-t-elle de recevoir une adresse ?'],
      explain: 'Sans <b>relais</b>, sans <b>service</b> ou sans <b>adresse libre</b>, le PC ne reçoit rien et se donne une adresse 169.254. Avec une panne DNS ou une mauvaise passerelle, il aurait quand même une adresse normale : c’est l’accès aux noms ou aux autres réseaux qui échouerait.' },
    { id: 'der28', lvl: 2, type: 'match', q: 'Associe chaque type d’enregistrement <b>DNS</b> à ce qu’il contient.',
      pairs: [['A', 'Une adresse IPv4'], ['AAAA', 'Une adresse IPv6'], ['MX', 'Le serveur qui reçoit les mails du domaine'], ['NS', 'Un serveur DNS du domaine'], ['CNAME', 'Un autre nom (alias)']],
      hints: ['MX = Mail, NS = Name Server.'],
      explain: 'A = IPv4, AAAA = IPv6, MX = mail entrant, NS = serveur de noms, CNAME = alias vers un autre nom.' },
    { id: 'der29', lvl: 2, type: 'multi', q: 'Messagerie : lesquelles de ces affirmations sont vraies ?',
      choices: ['SMTP sert à envoyer les mails', 'IMAP garde les mails sur le serveur et les synchronise entre tes appareils', 'POP3 sert à récupérer les mails, en général en les téléchargeant sur un seul appareil', 'SMTP sert à lire sa boîte de réception', 'POP3 sert à envoyer un mail d’un serveur à un autre'], good: [0, 1, 2],
      hints: ['Un seul des trois sert à envoyer.'],
      explain: '<b>SMTP</b> envoie (du client au serveur, et de serveur à serveur). <b>POP3</b> et <b>IMAP</b> servent à lire : POP3 télécharge, IMAP laisse tout sur le serveur.' },
    { id: 'der30', lvl: 2, type: 'qcm', q: 'Une entreprise a 200 PC en adresses privées et <b>une seule</b> adresse publique. Que faut-il configurer sur le routeur Internet pour que tous aillent sur le web en même temps ?',
      choices: ['Du PAT (NAT avec surcharge), qui distingue les PC par les numéros de port', 'Du NAT statique, une adresse publique par PC', 'Un relais DHCP', 'Une route vers 192.168.0.0/16 chez le fournisseur d’accès'], good: 0,
      hints: ['Une seule adresse pour 200 PC : il faut autre chose pour les distinguer.'],
      explain: 'Le <b>PAT</b> traduit toutes les adresses privées vers la même adresse publique et retrouve chaque PC grâce au <b>numéro de port</b>. Le NAT statique demanderait 200 adresses publiques.' },

    /* ========== 6. IPv6 ========== */
    { id: 'der31', lvl: 3, type: 'qcm', q: 'Quelle est la forme compactée de <code>2001:0DB8:00A0:0000:0000:0000:0000:0B10</code> ?',
      choices: ['2001:DB8:A0::B10', '2001:DB8:A::B1', '2001:DB8:A0:0:0:B10', '2001:DB8::A0::B10'], good: 0,
      hints: ['On enlève les zéros du début d’un groupe, jamais ceux de la fin.', 'Un seul « :: » par adresse.'],
      explain: '00A0 → A0, 0B10 → B10, et les 4 groupes nuls deviennent « :: » : <b>2001:DB8:A0::B10</b>. Écrire « A » et « B1 » enlève un zéro de la fin : la valeur change. 2001:DB8:A0:0:0:B10 n’a que 6 groupes sans « :: », et deux « :: » sont interdits.' },
    { id: 'der32', lvl: 4, type: 'multi', q: 'Parmi ces écritures, lesquelles sont des adresses IPv6 <b>valides</b> ?',
      choices: ['FE80::1', '::1', '2001:DB8:1:2:3:4:5:6', '2001:DB8::1::5', '2001:DB8:0:A1', '2001:DB8::G1'], good: [0, 1, 2],
      hints: ['8 groupes, ou un seul « :: » pour remplacer ceux qui manquent.', 'Chiffres hexadécimaux : 0 à 9 et A à F.'],
      explain: '<b>FE80::1</b>, <b>::1</b> (la machine elle-même) et <b>2001:DB8:1:2:3:4:5:6</b> (8 groupes) sont valides. Les autres : deux « :: », seulement 4 groupes sans « :: », et la lettre G qui n’existe pas en hexadécimal.' },
    { id: 'der33', lvl: 5, type: 'qcm', q: 'À quel réseau appartient l’adresse <code>2001:ABC:12::5:6:7/64</code> ?',
      choices: ['2001:ABC:12::/64', '2001:ABC:12:5::/64', '2001:ABC::/64', '2001:ABC:12:5:6::/64'], good: 0,
      hints: ['Étends d’abord l’adresse : 6 groupes sont écrits, donc « :: » en vaut 2.', '/64 = les 4 premiers groupes.'],
      explain: 'Forme étendue : 2001:0ABC:0012:<b>0000</b>:0000:0005:0006:0007. Les 4 premiers groupes : 2001:0ABC:0012:0000 → <b>2001:ABC:12::/64</b>. Le 5 est dans la partie machine.' },
    { id: 'der34', lvl: 6, type: 'qcm', q: 'Une machine a l’adresse MAC <b>00-1B-44-11-3A-B7</b>. Quelle adresse de lien local construit-elle avec la méthode <b>EUI-64</b> (à partir de la MAC) ?',
      choices: ['FE80::21B:44FF:FE11:3AB7', 'FE80::1B:44FF:FE11:3AB7', 'FE80::21B:4411:3AB7', 'FE80::21B:44FE:FF11:3AB7'], good: 0,
      hints: ['Coupe la MAC en deux : 00-1B-44 et 11-3A-B7, puis mets FF-FE au milieu.', 'Le premier octet change : 00 devient 02.'],
      explain: '00-1B-44-<b>FF-FE</b>-11-3A-B7, puis 00 → <b>02</b> : 021B:44FF:FE11:3AB7. Avec FE80:: devant : <b>FE80::21B:44FF:FE11:3AB7</b>.' }
  ]
  });
})();
