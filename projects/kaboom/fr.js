// French text of the Kaboom Monsters page. Keys match the data-i18n attributes of index.html; ../../js/site.js puts them in.
window.I18N_FR = {
    "title": "Kaboom Monsters | Najim Bakkali",
    "meta": "Kaboom Monsters : un puzzle game mobile où il faut tout faire exploser, réalisé en 43 heures pendant une game jam avec Voodoo. 1er prix du jury Voodoo.",

    // ---------- header ----------
    "icon": "Icône de l'application Kaboom Monsters",
    "award": "1er prix du jury Voodoo",
    "subtitle": "Un puzzle game mobile où il faut tout faire exploser, réalisé en 43 heures · game jam Voodoo × Gaming Campus",
    "ad": "La pub de Kaboom Monsters (27 s)",
    "shot.wave": "Une vague de cochons derrière des briques, pendant que le joueur vise",
    "shot.burst": "Burst ×3 : trois bombes font exploser toute la vague",
    "shot.coins": "Des explosions en chaîne et une pluie de pièces",
    "shot.hook": "Le début de la pub : « Can you beat the boss? »",
    "shot.gameover": "L'écran de game over, avec le boss qui se moque",
    "shot.install": "La fin de la pub : « Install now »",

    // ---------- sidebar ----------
    "s.platforms": "Plateformes",
    "s.engine": "Moteur",
    "s.tools": "Outils",
    "s.ai": "Outils d'IA",
    "s.editor": "Mon éditeur de niveaux",
    "s.duration": "Durée",
    "s.durationText": "Game jam de 43 heures<br><span class=\"dim\">novembre 2026</span>",
    "s.team": "Équipe",
    "s.teamText": "5<br><span class=\"dim\">4 développeurs, 1 artiste</span>",
    "s.role": "Mon rôle",
    "s.roles": "<li>Lead développeur</li><li>Relecture du code</li><li>Programmation gameplay</li><li>Création d'outils</li><li>Polish : VFX, sons, UI</li>",

    // ---------- overview ----------
    "o.h2": "Présentation",
    "o.p1": `On a fait Kaboom Monsters en 43 heures, du jeudi soir au samedi midi, pendant une game jam entre mon école,
        Gaming Campus, et <strong>Voodoo</strong>, l'un des plus gros éditeurs de jeux mobiles au monde.
        Le prototype devait être amusant, mais il devait aussi pouvoir <em>se vendre</em> : il fallait un système de
        monétisation, et une pub verticale qui donne envie de télécharger le jeu.
        On était cinq dans l'équipe, et on a remporté le <strong>1er prix du jury Voodoo</strong>.`,
    "o.p2": `Le joueur contrôle un canon en bas de l'écran, et les monstres se cachent derrière des briques.
        Il faut viser, faire rebondir sa bombe une fois, et éliminer chaque vague jusqu'au boss.
        Tout se joue sur l'angle de tir : quand on trouve le bon, les explosions s'enchaînent et il pleut des pièces.`,
    "o.p3": `J'étais le lead de l'équipe. J'ai défini l'architecture, réparti les tâches pour que personne ne soit bloqué
        en attendant les autres, et relu toutes les pull requests. Je me suis aussi occupé du plateau de jeu
        (la grille, les explosions, le boss et ses points faibles, les monstres qui patrouillent) et de l'éditeur
        de niveaux, que toute l'équipe utilisait pour créer les vagues. Pour finir, j'ai travaillé sur le polish :
        les VFX, les sons et l'UI.`,
    "o.p4": `La plus grande partie du code a été écrite avec des assistants IA. C'est ce qui nous a permis, à quatre
        développeurs, de terminer un jeu testé et soigné en 43 heures. De notre côté, on s'est occupés du game design,
        de l'architecture, de la relecture de chaque changement et des réglages, jusqu'à ce que le jeu soit
        vraiment agréable à jouer.`,
    "goals.h2": "Objectifs du projet",
    "goals.lead": "Pour la jam, il fallait faire :",
    "goals.list": `
        <li>un puzzle game de destruction basé sur la physique, avec un canon ou un lanceur ;</li>
        <li>un système de monétisation, avec des pubs et des achats intégrés (ils pouvaient être simulés) ;</li>
        <li>un jeu qui peut plaire à un large public ;</li>
        <li>une pub verticale de 30 secondes maximum, qui attire l'attention dès les 3 premières secondes ;</li>
        <li>en bonus, des outils pour tester rapidement des idées, et une maquette de pub jouable (playable ad).</li>`,
    "links.h2": "Liens",
    "links.play": "Jouer sur itch.io",
    "links.free": "gratuit",
    "links.note": "C'est un projet d'équipe : le code source est disponible sur demande.",

    // ---------- designed to sell ----------
    "sell.h2": "Un jeu pensé pour se vendre",
    "sell.lead": "Au lancement de la jam, Voodoo nous a donné les quatre critères qu'ils utilisent pour noter un prototype. On s'en est servis dès le premier jour pour concevoir le jeu.",
    "sell.criteria": `
        <article><b>1</b><h3>Se comprend en 3 secondes</h3><p>Un canon, des monstres et une ligne de visée. Pas besoin de texte ni de tutoriel : il suffit de regarder pour comprendre.</p></article>
        <article><b>2</b><h3>Un objectif clair</h3><p>Le joueur cherche le rebond parfait, celui qui fait tout exploser en chaîne et qui rapporte une pluie de pièces.</p></article>
        <article><b>3</b><h3>De l'exagération</h3><p>Avec les bonus Burst ×3, Pierce et Power, un seul tir peut éliminer toute une vague.</p></article>
        <article><b>4</b><h3>Facile à décliner</h3><p>La grille, la taille des boss et les skins du canon se changent facilement : on peut créer autant de niveaux et de pubs qu'on veut.</p></article>`,
    "ad.h3": "La pub, étape par étape",
    "ad.lead": "1080 × 1920 · 27 s · filmée dans le jeu, sur un niveau créé pour la pub. Cliquez sur une étape pour la voir dans la vidéo en haut de la page.",
    "ad.beat0": "<span>0 s</span><b>Accroche</b>« Can you beat the boss? »",
    "ad.beat9": "<span>9 s</span><b>Effet wow</b>Burst ×3 : toute la vague explose",
    "ad.beat20": "<span>20 s</span><b>Échec</b>Le joueur perd juste avant de battre le boss",
    "ad.beat23": "<span>23 s</span><b>Appel à l'action</b>« Install now »",
    "offers.h3": "La monétisation",
    "offers.list": `
        <div><b>Game over</b>Le joueur peut continuer en payant avec ses pièces, ou en regardant une pub qui lui donne un bonus en plus.</div>
        <div><b>Victoire</b>Il peut regarder une pub pour doubler les pièces gagnées.</div>
        <div><b>Boutique</b>Il peut obtenir des bonus et des skins avec des pièces ou une pub, même en pleine partie.</div>
        <div><b>Fin de niveau</b>Une pub avec un minuteur s'affiche. Le pack No Ads permet de ne plus en avoir.</div>`,
    "offers.note": "Pour la jam, les pubs et l'achat du pack No Ads sont simulés : une fausse pub s'affiche en plein écran avec un compte à rebours, puis le joueur reçoit sa récompense. Dans le code, tout passe par une seule interface : on pourrait brancher un vrai SDK publicitaire sans modifier le reste du jeu.",

    // ---------- level editor ----------
    "editor.h2": "Mon éditeur de niveaux",
    "editor.lead": "La jam encourageait à créer des outils pour modifier rapidement les niveaux et les pubs. Avec celui-ci, toute l'équipe pouvait créer une vague en quelques secondes.",
    "editor.w1": "Éditeur de niveaux, vague 1 : des cochons derrière des briques de 1 à 3 vies",
    "editor.w2": "Éditeur de niveaux, vague 2 : des chauves-souris qui patrouillent, et leurs trajets",
    "editor.w3": "Éditeur de niveaux, vague 3 : deux chauves-souris qui patrouillent au-dessus d'une brique à 2 vies",
    "editor.dot1": "Vague 1",
    "editor.dot2": "Vague 2",
    "editor.dot3": "Vague 3",
    "editor.text": `
        <h3>Kaboom Monsters › Level Editor</h3>
        <p>
            C'est une fenêtre intégrée à l'éditeur Unity. On choisit un niveau, on ajoute des vagues ou on change leur ordre,
            puis on dessine chaque vague sur une grille de 7 × 10 : clic gauche pour placer un élément, clic droit pour l'effacer.
            La palette contient toutes les briques, tous les monstres et tous les boss du projet, et les nouveaux s'y ajoutent
            directement. Pour un monstre qui patrouille, il suffit de cliquer ensuite sur la case d'arrivée,
            et son trajet s'affiche sur la grille.
        </p>
        <p>
            L'éditeur vérifie chaque modification pour que la vague reste valide, et on peut toujours annuler ou rétablir
            (Undo / Redo). Comme le jeu lit directement ces vagues, on peut tester un niveau quelques secondes
            après l'avoir dessiné.
        </p>`,

    // ---------- whiteboard ----------
    "wb.h2": "Du tableau blanc au jeu",
    "wb.lead": "Nos premières heures de jam : on a réfléchi au gameplay, aux assets, à la monétisation et à l'interface.",
    "wb.a1": "Tableau blanc : gameplay",
    "wb.c1": "Gameplay",
    "wb.a2": "Tableau blanc : assets",
    "wb.c2": "Assets",
    "wb.a3": "Tableau blanc : monétisation",
    "wb.c3": "Monétisation",
    "wb.a4": "Premier croquis de l'interface",
    "wb.c4": "Interface",

    // ---------- how we worked ----------
    "work.h2": "Comment on a travaillé",
    "work.lead": "On s'est organisés comme dans un studio, mais en 43 heures.",
    "work.stats": `
        <div><b>24</b><span>pull requests, toutes relues</span></div>
        <div><b>43 h</b><span>du lancement au build final</span></div>
        <div><b>1</b><span>domaine par personne, pour ne pas se bloquer entre nous</span></div>`,
    "work.process": `
        <article><h3>Un code testé</h3><p>Les règles du jeu sont en C# pur, séparées de Unity, et vérifiées par des tests unitaires. La ligne de visée utilise les mêmes calculs que la bombe, donc le tir suit exactement ce que le joueur voit.</p></article>
        <article><h3>Git comme en studio</h3><p>Une branche par tâche, une branche main protégée et Git LFS pour les assets. Je relisais chaque pull request avant de la fusionner.</p></article>
        <article><h3>Des vagues data-driven</h3><p>On dessine les vagues dans l'éditeur de niveaux et le jeu les lit directement. Pas besoin de coder pour ajouter un niveau.</p></article>`,

    // ---------- technical ----------
    "tech.h2": "Détails techniques",
    "tech.built": "L'architecture du jeu",
    "tech.builtText": `
        <p>Le code est séparé en plusieurs parties, chacune dans son propre assembly Unity. Comme ça, les règles du jeu (Core) ne peuvent pas dépendre de l'affichage ou de l'UI : le code ne compilerait pas. <strong>Core décide, Gameplay exécute et UI affiche.</strong></p>
        <div class="layers">
            <div class="layer"><b>App</b><span>crée les données partagées et relie toutes les parties</span></div>
            <div class="layer"><b>UI</b><span>HUD, barre de bonus, écrans, boutique, pubs simulées</span></div>
            <div class="layer"><b>Gameplay</b><span>les MonoBehaviours : données, vagues, affichage du plateau, canon, bombe, caméra, effets</span></div>
            <div class="layer core"><b>Core</b><span>les règles du jeu en C# pur, sans UnityEngine, avec des tests unitaires</span></div>
            <div class="layer side"><b>Outils d'éditeur</b><span>éditeur de niveaux, outils en un clic</span></div>
        </div>
        <p>Comme Core n'utilise pas du tout UnityEngine, ses tests tournent en quelques millisecondes dans l'éditeur, sans lancer le jeu ni charger de scène. Et quand on modifie un prefab, on ne risque pas de casser les règles du jeu.</p>`,
    "tech.board": "Le plateau et les explosions",
    "tech.boardText": `
        <p>Chaque vague est une grille de 7 × 10 cases, remplie de briques et de monstres. La bombe rebondit une fois, sur un mur ou sur une brique indestructible, puis explose sur la première chose qu'elle touche. Elle enlève 2 points de vie au centre et 1 sur les 8 cases autour, et chaque monstre éliminé rapporte des pièces.</p>
        <p>Le nombre de bombes dépend de la vague : c'est le nombre de cibles + 50 %, arrondi au supérieur. Le joueur doit donc réfléchir à ses tirs, mais il a droit à quelques erreurs.</p>`,
    "tech.boss": "Le boss et ses points faibles",
    "tech.bossText": `
        <p>Le boss a plusieurs points faibles, mais un seul est actif à la fois. Quand une explosion le touche, il se casse et le suivant s'active. Une fois le dernier détruit, le boss est battu. Chaque point faible compte comme une cible dans le calcul du nombre de bombes, pour que le combat reste équilibré.</p>`,
    "tech.patrol": "Les monstres qui patrouillent",
    "tech.patrolText": `
        <p>Certains monstres font des allers-retours sur une ligne ou une colonne, entre deux cases choisies dans l'éditeur de niveaux. Dans la pub, c'est ce qui permet le plus beau tir : trois chauves-souris s'alignent un instant derrière une pierre, et une bombe Pierce les traverse toutes les trois.</p>`,
};
