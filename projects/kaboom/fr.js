// French text of the Kaboom Monsters page. Keys match the data-i18n attributes of index.html; ../../js/site.js puts them in.
window.I18N_FR = {
    "title": "Kaboom Monsters | Najim Bakkali",
    "meta": "Kaboom Monsters : un puzzle game de destruction sur mobile créé en 43 heures lors d'une game jam avec Voodoo. 1re place, prix du jury Voodoo.",

    // ---------- header ----------
    "icon": "Icône de l'application Kaboom Monsters",
    "award": "1re place · prix du jury Voodoo",
    "subtitle": "Un puzzle game de destruction sur mobile, créé en 43 heures de game jam · Voodoo × Gaming Campus",
    "ad": "La pub verticale de Kaboom Monsters (27 s)",
    "shot.wave": "Une vague de monstres cochons derrière des briques, le canon en train de viser",
    "shot.burst": "Burst ×3 : trois bombes font exploser toute la vague",
    "shot.coins": "Des explosions en chaîne et une pluie de pièces",
    "shot.hook": "L'accroche de la pub : « Can you beat the boss? »",
    "shot.gameover": "Game over face au boss qui se moque",
    "shot.install": "L'écran de fin de la pub : « Install now »",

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
    "s.roles": "<li>Lead développeur</li><li>Code review</li><li>Programmeur gameplay</li><li>Développeur d'outils</li><li>Polish : VFX, son, UI</li>",

    // ---------- overview ----------
    "o.h2": "Présentation",
    "o.p1": `Kaboom Monsters a été créé en 43 heures (du jeudi soir au samedi midi) pour une game jam entre mon
        école, Gaming Campus, et <strong>Voodoo</strong>, l'un des plus gros éditeurs de jeux mobiles au monde.
        Il ne suffisait pas de faire un prototype amusant : il fallait qu'il <em>vende</em>, avec une boucle de jeu
        monétisée et une pub verticale qui donne envie de l'installer.
        Notre équipe de cinq a remporté la <strong>première place du jury Voodoo</strong>.`,
    "o.p2": `Un canon en bas de l'écran, des monstres cachés derrière des briques.
        On vise, on fait rebondir sa bombe une fois, et on nettoie chaque vague jusqu'au boss.
        Chaque tir est un petit puzzle d'angle, et chaque bon tir finit en explosions en chaîne
        et en pluie de pièces.`,
    "o.p3": `J'étais le lead de l'équipe : j'ai défini l'architecture, réparti le travail pour que personne n'attende
        personne, relu chaque pull request, et réalisé le plateau de jeu (la grille, les explosions,
        le boss et ses points faibles, les monstres qui patrouillent) ainsi que l'éditeur de niveaux dont l'équipe
        se servait pour construire les vagues. Je me suis aussi occupé du polish final : VFX, sons et UI.`,
    "o.p4": `La plus grande partie du code a été écrite avec des assistants IA : c'est ce qui a permis à quatre
        développeurs de livrer un jeu testé et peaufiné en 43 heures. Notre travail à nous, c'était tout le reste : le game design, l'architecture, la relecture de chaque changement et le réglage du jeu jusqu'à ce
        qu'il soit bon.`,
    "goals.h2": "Objectifs du projet",
    "goals.lead": "Le sujet de la jam demandait :",
    "goals.list": `
        <li>un puzzle game de destruction basé sur la physique, avec un canon ou un lanceur ;</li>
        <li>une boucle de jeu monétisée : pubs et achats intégrés (une maquette suffisait) ;</li>
        <li>un public large, 50/50 ;</li>
        <li>une pub verticale de 30 s maximum, avec une accroche dans les 3 premières secondes ;</li>
        <li>en bonus : des outils pour tester vite des idées, et une maquette de playable ad (une pub jouable).</li>`,
    "links.h2": "Liens",
    "links.play": "Jouer sur itch.io",
    "links.free": "téléchargement gratuit",
    "links.note": "Code source disponible sur demande (projet d'équipe).",

    // ---------- designed to sell ----------
    "sell.h2": "Pensé pour vendre",
    "sell.lead": "Voodoo note un prototype sur quatre critères, qu'ils nous ont donnés au lancement de la jam. Nous avons pensé le jeu autour de ces critères dès le premier jour.",
    "sell.criteria": `
        <article><b>1</b><h3>Compris en 3 secondes</h3><p>Un canon, des monstres, une ligne de visée. Pas de texte, pas de tutoriel : on comprend en regardant.</p></article>
        <article><b>2</b><h3>Une intention claire</h3><p>Le rebond parfait qui déclenche une chaîne d'explosions et une pluie de pièces qui s'envolent vers le compteur.</p></article>
        <article><b>3</b><h3>L'exagération</h3><p>Burst ×3, Pierce, Power : un seul tir peut nettoyer toute une vague.</p></article>
        <article><b>4</b><h3>Facile à décliner</h3><p>Grille éditable, boss de toutes tailles, skins de canon : de nouveaux niveaux et de nouvelles pubs, à l'infini.</p></article>`,
    "ad.h3": "La pub : une accroche, un effet wow, un échec, un appel à l'action",
    "ad.lead": "1080 × 1920 · 27 s · filmée dans le jeu, sur un niveau construit pour la pub. Cliquez sur un moment pour y aller dans la vidéo, plus haut.",
    "ad.beat0": "<span>0 s</span><b>Accroche</b>« Can you beat the boss? »",
    "ad.beat9": "<span>9 s</span><b>Wow</b>Burst ×3 : toute la vague explose",
    "ad.beat20": "<span>20 s</span><b>Échec</b>Game over, si près du boss",
    "ad.beat23": "<span>23 s</span><b>Appel</b>« Install now »",
    "offers.h3": "Chaque moment fort a son offre",
    "offers.list": `
        <div><b>Game over</b>Continuer la partie contre des pièces, ou en regardant une pub qui ajoute un power-up.</div>
        <div><b>Victoire</b>Une pub facultative double les pièces du niveau.</div>
        <div><b>Boutique</b>Power-ups et skins, contre des pièces ou une pub, même en pleine partie.</div>
        <div><b>Fin de niveau</b>Une pub interstitielle avec minuteur ; le pack No Ads la supprime.</div>`,
    "offers.note": "Pour la jam, les pubs et l'achat No Ads sont simulés : une pub plein écran avec un compte à rebours, puis la récompense. Tout passe par une seule interface : on pourrait brancher un vrai SDK publicitaire sans toucher au reste du jeu.",

    // ---------- level editor ----------
    "editor.h2": "L'éditeur de niveaux que j'ai créé",
    "editor.lead": "La jam demandait des outils pour modifier vite les niveaux et les pubs. Celui-ci permettait à toute l'équipe de construire une vague en quelques secondes.",
    "editor.w1": "Éditeur de niveaux, vague 1 : des cochons derrière des briques de 1 à 3 vies",
    "editor.w2": "Éditeur de niveaux, vague 2 : des chauves-souris qui patrouillent, et leurs trajets",
    "editor.w3": "Éditeur de niveaux, vague 3 : deux chauves-souris qui patrouillent au-dessus d'une brique à 2 vies",
    "editor.dot1": "Vague 1",
    "editor.dot2": "Vague 2",
    "editor.dot3": "Vague 3",
    "editor.text": `
        <h3>Kaboom Monsters › Level Editor</h3>
        <p>
            Une fenêtre d'éditeur Unity. On choisit un niveau, on ajoute et on réordonne ses vagues, puis on peint
            chaque vague sur la grille de 7 × 10 : clic gauche pour peindre avec le pinceau choisi, clic droit pour effacer.
            Les pinceaux sont les assets de briques, de monstres et de boss du projet : un nouveau monstre, c'est un nouveau pinceau.
            Quand on peint un monstre qui patrouille, l'éditeur demande aussitôt l'autre bout de sa patrouille,
            et son trajet est dessiné sur la grille.
        </p>
        <p>
            L'éditeur vérifie chaque modification pour que la vague reste valide, et on peut tout annuler ou rétablir
            (Undo / Redo). Le jeu lit directement ces vagues : un niveau est jouable quelques secondes après avoir été peint.
        </p>`,

    // ---------- whiteboard ----------
    "wb.h2": "Du tableau blanc au jeu",
    "wb.lead": "Les premières heures de la jam : le gameplay, les assets, l'argent, et la première maquette de l'UI.",
    "wb.a1": "Tableau blanc : gameplay",
    "wb.c1": "Gameplay",
    "wb.a2": "Tableau blanc : assets",
    "wb.c2": "Assets",
    "wb.a3": "Tableau blanc : monétisation",
    "wb.c3": "Argent",
    "wb.a4": "Première maquette de l'UI",
    "wb.c4": "Maquette UI",

    // ---------- how we worked ----------
    "work.h2": "Notre façon de travailler",
    "work.lead": "Organisés comme un vrai studio, en 43 heures.",
    "work.stats": `
        <div><b>24</b><span>pull requests, toutes relues</span></div>
        <div><b>43 h</b><span>du lancement au build final</span></div>
        <div><b>1</b><span>domaine par personne, pour que personne n'attende</span></div>`,
    "work.process": `
        <article><h3>Une architecture testée</h3><p>Les règles du jeu sont en C# pur, séparées de Unity, avec des tests unitaires. La ligne de visée utilise les mêmes calculs que la bombe : le tir suit exactement la ligne affichée.</p></article>
        <article><h3>Git comme en studio</h3><p>Une branche par tâche, chaque pull request relue par le lead, une branche main protégée, Git LFS pour les assets.</p></article>
        <article><h3>Des vagues data-driven</h3><p>On dessine les vagues dans l'éditeur de niveaux, et le jeu les lit directement : pas besoin de coder pour ajouter un niveau.</p></article>`,

    // ---------- technical ----------
    "tech.h2": "Détails techniques",
    "tech.built": "Comment le jeu est construit",
    "tech.builtText": `
        <p>Le code est séparé en plusieurs parties, chacune dans son propre assembly Unity. Les règles du jeu (Core) ne peuvent donc pas dépendre de l'affichage ou de l'UI : le compilateur refuserait. <strong>Core décide, Gameplay exécute, UI affiche.</strong></p>
        <div class="layers">
            <div class="layer"><b>App</b><span>crée les données partagées et relie toutes les parties</span></div>
            <div class="layer"><b>UI</b><span>HUD, barre de power-ups, écrans, boutique, pubs simulées</span></div>
            <div class="layer"><b>Gameplay</b><span>les MonoBehaviours : données, vagues, affichage du plateau, canon, bombe, caméra, effets</span></div>
            <div class="layer core"><b>Core</b><span>les règles du jeu en C# pur, sans UnityEngine, avec des tests unitaires</span></div>
            <div class="layer side"><b>Outils d'éditeur</b><span>éditeur de niveaux, outils en un clic</span></div>
        </div>
        <p>Core n'utilise pas du tout UnityEngine. Ses règles sont testées en Edit Mode, en quelques millisecondes, sans passer en Play mode ni charger de scène, et modifier un prefab ne peut pas les casser.</p>`,
    "tech.board": "Le plateau et les explosions",
    "tech.boardText": `
        <p>Chaque vague est une grille de 7 × 10 briques et monstres. Une bombe rebondit une fois, sur les murs et sur les briques indestructibles, et explose sur la première chose qu'elle touche : −2 au centre, −1 sur les 8 cases autour, et des pièces pour chaque monstre éliminé.</p>
        <p>Le nombre de bombes dépend de la vague : le nombre de cibles + 50 %, arrondi au supérieur. Il faut donc réfléchir à chaque tir, avec une petite marge d'erreur.</p>`,
    "tech.boss": "Le boss et ses points faibles",
    "tech.bossText": `
        <p>Le boss a une série de points faibles, un seul actif à la fois. Une explosion à portée le casse et active le suivant ; le dernier vient à bout du boss. Chaque point faible compte comme une cible de la vague du boss, pour que le nombre de bombes reste équilibré.</p>`,
    "tech.patrol": "Les monstres qui patrouillent",
    "tech.patrolText": `
        <p>Certains monstres font des allers-retours sur une ligne ou une colonne, entre deux cases définies dans l'éditeur de niveaux. Le trick shot de la pub repose sur eux : trois chauves-souris s'alignent un instant derrière une pierre, et une bombe Pierce les traverse toutes les trois.</p>`,
};
