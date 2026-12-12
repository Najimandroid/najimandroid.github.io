// French text of the Fish Fighters page. Keys match the data-i18n attributes of index.html; ../../js/site.js puts them in.
window.I18N_FR = {
    "title": "Fish Fighters | Najim Bakkali",
    "meta": "Fish Fighters : un tower defense inspiré de The Battle Cats, fait avec mon propre moteur C++ et mes propres outils. Démo jouable sur PC et Android.",

    // ---------- header ----------
    "icon": "Icône de l'application Fish Fighters",
    "pill": "Projet solo · moteur C++ maison",
    "subtitle": "Un tower defense inspiré de <em>The Battle Cats</em> · jouable sur PC &amp; Android",
    "trailer": "Bande-annonce de Fish Fighters",
    "prev": "Précédent",
    "next": "Suivant",
    "g.trailer": "Bande-annonce",
    "g.battle": "Combat contre un boss : le Small Snail attaque",
    "g.phone": "Le jeu sur téléphone",
    "g.tank": "Le Fish Tank, le menu principal du jeu",
    "g.evolve": "Un Fish évolue en Frogfish",
    "g.clam": "La Clam Room : un Pufferfish sort du coquillage",

    // ---------- sidebar ----------
    "s.platforms": "Plateformes",
    "s.windows": "PC Windows",
    "s.engine": "Moteur",
    "s.own": "Moteur maison",
    "s.tools": "Outils",
    "s.importer": "Importeur de sprites",
    "s.debug": "Outils de debug",
    "s.ai": "Outils d'IA",
    "s.duration": "Durée",
    "s.proto": "Prototype : juil. – nov. 2025<br><span class=\"dim\">écrit à la main, sans IA</span>",
    "s.product": "Version actuelle : depuis nov. 2026<br><span class=\"dim\">avec l'aide de l'IA</span>",
    "s.team": "Équipe",
    "s.role": "Mon rôle",
    "s.roles": "<li>Programmation gameplay</li><li>Systèmes &amp; outils</li><li>Game design</li><li>Dessin &amp; animation</li>",

    // ---------- overview ----------
    "o.h2": "Présentation",
    "o.p1": `J'ai toujours adoré <em>The Battle Cats</em> : le jeu est très simple à prendre en main, mais il demande une vraie
        stratégie. Avec Fish Fighters, je me suis lancé un défi : est-ce que je pouvais faire un jeu comme celui-là
        à partir de zéro, avec mon propre moteur C++, sans Unity ni Unreal ?`,
    "o.p2": `Aujourd'hui, une démo de 27 niveaux est jouable sur itch.io, sur PC et Android. Le chapitre complet en compte 60,
        et je suis en train de terminer les dessins. On peut y débloquer et faire évoluer une douzaine de poissons,
        affronter des boss, jouer des niveaux spéciaux et améliorer ses unités.`,
    "o.p3": `Le projet s'est fait en deux phases. J'ai d'abord écrit un prototype entièrement à la main, sans IA, en environ
        quatre mois. Mon but était d'apprendre à structurer un jeu C++ sans moteur : l'ownership et les smart pointers,
        des classes propres, un jeu data-driven, et un code lisible et commenté. Puis, après une longue pause, j'ai repris
        ce prototype pour en faire un vrai jeu à publier. Pendant cette deuxième phase, l'IA a écrit la plus grande partie
        du nouveau code. De mon côté, j'ai gardé la main sur le design, l'architecture et les dessins, et c'est moi qui
        valide chaque changement.`,
    "o.p4": `J'ai conçu le jeu, dessiné toutes les créatures et créé les outils qui me permettent de travailler seul sur un
        projet de cette taille : FishEditor pour créer et équilibrer les niveaux, un importeur qui transforme mes dessins
        en sprite sheets, et des outils de debug directement dans le jeu.`,
    "goals.h2": "Objectifs du projet",
    "goals.list": `
        <li>Apprendre à structurer un jeu C++ sans moteur, en écrivant le prototype entièrement à la main.</li>
        <li>Faire un jeu complet, inspiré de <em>The Battle Cats</em>.</li>
        <li>Utiliser mon propre moteur C++, sans Unity ni Unreal.</li>
        <li>Mettre tout le contenu dans des fichiers de données, que je modifie avec mes propres outils.</li>
        <li>Trouver une façon de travailler (mes outils + l'IA) qui me permet de faire un jeu complet seul.</li>
        <li>Sortir le jeu sur PC et Android.</li>`,
    "links.h2": "Liens",
    "links.play": "Jouer sur itch.io",
    "links.free": "gratuit",
    "links.github": "Code source sur GitHub",

    // ---------- two phases ----------
    "phases.h2": "Les deux phases du projet",
    "phases.lead": "J'ai d'abord appris à faire un jeu sans moteur, en codant tout à la main. Ensuite, j'ai repris ce prototype pour en faire un vrai jeu à publier.",
    "p1.tag": "Phase 1 · juil. – nov. 2025",
    "p1.h3": "Le prototype, écrit à la main",
    "p1.text": `Environ 8 900 lignes de C++, écrites sans IA. Le but était d'apprendre à organiser un projet, à utiliser
        l'ownership et les smart pointers, à écrire des classes propres et à rendre le code lisible.`,
    "p1.list": `
        <li>Les entités et leur machine à états</li>
        <li>Les niveaux et les vagues, en data-driven</li>
        <li>Les données du joueur et sa progression</li>
        <li>L'UI et les outils de debug avec ImGui</li>`,
    "p1.release": "Voir le prototype sur GitHub (v0.1.0)",
    "p2.tag": "Phase 2 · depuis nov. 2026",
    "p2.h3": "La version actuelle, avec l'aide de l'IA",
    "p2.text": `Elle garde l'architecture du prototype. L'IA a écrit la plus grande partie du nouveau code, et je me suis occupé
        du design, de l'architecture, des dessins et de la validation de chaque changement.`,
    "p2.list": `
        <li>FishEditor et l'importeur de sprites</li>
        <li>La version Android</li>
        <li>Un chapitre de 60 niveaux, des boss et des niveaux spéciaux</li>
        <li>Plus de 60 widgets d'UI, l'audio et l'économie du jeu</li>`,

    // ---------- tools ----------
    "tools.h2": "Les outils que j'ai créés",
    "tools.lead": "Quand on fait un jeu seul, il faut gagner du temps partout où c'est possible. J'ai créé ces outils pour accélérer tout ce qui était long et répétitif.",
    "tools.editorVideo": "FishEditor : on regarde les animations d'une unité, puis on modifie les vagues d'ennemis d'un niveau",
    "tools.importerVideo": "L'importeur de sprites transforme les calques du dessin en sprite sheet, en icône et en données d'animation, puis le poisson marche",
    "tools.debugVideo": "Outils de debug pendant un combat : noms des entités, portées d'attaque et fenêtre de développement",
    "tools.editor": `
        <h3>FishEditor</h3>
        <p>
            C'est un éditeur séparé du jeu, mais qui utilise le même code. Je m'en sers pour créer et équilibrer les niveaux,
            les vagues, les unités, les ennemis et les chapitres. Je peux aussi modifier une sauvegarde sans avoir à jouer,
            et recompiler puis lancer le jeu en un clic. Et comme il vérifie les données de la même façon que le jeu,
            je repère les erreurs avant même de lancer une partie.
        </p>`,
    "tools.importer": `
        <h3>Importeur de sprites</h3>
        <p>
            Je dessine chaque créature image par image dans FireAlpaca. L'importeur lit directement le fichier du dessin,
            range les images de marche, de recul et d'attaque dans une sprite sheet, crée l'icône de l'unité et remplit
            les données d'animation. En quelques clics, le nouveau sprite est déjà dans le jeu.
        </p>`,
    "tools.debug": `
        <h3>Outils de debug dans le jeu</h3>
        <p>
            J'ai ajouté des fenêtres ImGui dans le jeu : un inspecteur d'entités, un outil pour faire apparaître des unités,
            des réglages pour le niveau, un journal de combat, un suivi des performances et des informations affichées à l'écran.
            Je peux équilibrer un niveau en quelques secondes, sans avoir à le recommencer à chaque fois.
        </p>`,

    // ---------- sketchbook ----------
    "sketch.h2": "Bonus : mon carnet de croquis",
    "sketch.lead": "Voici quelques pages que j'ai dessinées avant et pendant le développement. Cliquez sur une page pour l'agrandir.",
    "sketch.a1": "Page de carnet : première architecture de la classe ennemi et de ses données d'apparition, avec des croquis d'ennemis",
    "sketch.c1": `
        <b>La première architecture</b>
        C'est comme ça que j'imaginais un ennemi au départ (points de vie, portée et type d'attaque, vitesse, knockback, foreswing et backswing),
        avec les données de son apparition (boss ou non, nombre, moment d'apparition, délai de réapparition, couche, points de vie de la base).
        Presque tout est encore utilisé dans le jeu aujourd'hui.`,
    "sketch.a2": "Page de carnet : croquis du Small Snail et de Mr. Star",
    "sketch.c2": `
        <b>Small Snail et Mr. Star</b>
        Les premiers croquis de deux ennemis qui sont maintenant dans le jeu. Ma note résume bien le Small Snail : lent, résistant, et il tape fort.`,
    "sketch.a3": "Page de carnet : brainstorm des familles d'ennemis, des effets de statut et d'un niveau",
    "sketch.c3": `
        <b>Brainstorming</b>
        Des idées de familles d'ennemis (crustacés, mollusques, cnidaires, reptiles marins, mammifères, échinodermes),
        des effets de statut (paralysie, épines, poison) et une première idée de niveau.
        La paralysie et les épines ont fini dans le jeu.`,

    // ---------- technical ----------
    "tech.h2": "Détails techniques",
    "tech.lead": "La première partie montre comment le jeu fonctionne aujourd'hui. Les autres expliquent l'architecture que j'ai conçue et codée à la main pour le prototype, et que le jeu utilise encore.",

    "tech.works": "Comment le jeu fonctionne",
    "tech.worksText": `
        <p>
            Le jeu et FishEditor utilisent le même code pour lire les données. Tout ce que le joueur voit vient de fichiers JSON
            et de sprite sheets créés avec mes outils, et le moteur C++ est le même sur PC et sur Android.
        </p>
        <div class="arch">
            <div class="arch-lane">
                <span class="arch-label">Contenu</span>
                <div class="arch-box">Dessins<small>FireAlpaca .mdp</small></div>
                <div class="arch-arrow">➜</div>
                <div class="arch-box tool-made">Importeur de sprites<small>sheets, icônes, données d'images</small></div>
                <div class="arch-arrow">➜</div>
                <div class="arch-box tool-made">FishEditor<small>niveaux, unités, ennemis, chapitres, sauvegardes, validateur</small></div>
                <div class="arch-arrow">➜</div>
                <div class="arch-box data">Données du jeu<small>JSON + sprite sheets</small></div>
            </div>
            <div class="arch-down">⬇</div>
            <div class="arch-lane">
                <span class="arch-label">Jeu</span>
                <div class="arch-box">DataLoader<small>JSON → structures de données</small></div>
                <div class="arch-arrow">➜</div>
                <div class="arch-box">Stage<small>vagues, récompenses, décor</small></div>
                <div class="arch-arrow">➜</div>
                <div class="arch-box">Entités de combat<small>unités &amp; ennemis, une seule machine à états</small></div>
                <div class="arch-arrow">➜</div>
                <div class="arch-box">Combat<small>dégâts, statuts, capacités</small></div>
            </div>
            <div class="arch-lane arch-side">
                <div class="arch-box">UI<small>60+ widgets, skin, texte enrichi</small></div>
                <div class="arch-box">Audio<small>musiques en boucle, SFX, playlist</small></div>
                <div class="arch-box">Données du joueur<small>sauvegardes, monnaies, énergie</small></div>
                <div class="arch-box tool-made">Outils de debug<small>fenêtres ImGui</small></div>
            </div>
            <div class="arch-down">⬇</div>
            <div class="arch-lane">
                <span class="arch-label">Sortie</span>
                <div class="arch-box">Code par plateforme<small>ce qui diffère entre PC et téléphone</small></div>
                <div class="arch-arrow">➜</div>
                <div class="arch-box data">Windows .exe</div>
                <div class="arch-box data">Android .apk</div>
            </div>
        </div>
        <p class="arch-legend"><span class="key tool-made"></span> mes outils <span class="key data"></span> fichiers générés</p>
        <p>Je détaille les principaux systèmes juste en dessous.</p>`,

    "tech.arch": "Architecture du projet",
    "tech.archText": `
        <p>
            Dès le début, je voulais que Fish Fighters soit plus qu'un petit prototype.
            Mon objectif était d'avoir un projet C++ propre et facile à maintenir, où chaque système
            a un rôle précis et communique avec les autres de façon claire.
        </p>
        <p>
            Comme je n'utilise pas de moteur existant, j'ai divisé le projet en plusieurs petits systèmes :
            les entités, les niveaux, l'UI, les données du joueur et le rendu. Chaque système gère ses propres données
            et ne partage avec le reste du jeu que ce qui est nécessaire.
        </p>
        <p>
            Le jeu est aussi data-driven : la plupart du contenu (unités, ennemis, niveaux, progression)
            est défini dans des fichiers JSON, et pas directement dans le code.
            Le C++ s'occupe donc uniquement de la logique, et il me suffit de modifier les données
            pour équilibrer le jeu ou ajouter du contenu.
        </p>
        <p>
            Enfin, j'ai cherché à rester simple. Les systèmes s'appellent directement quand ils en ont besoin,
            sans passer par un système de messages compliqué. Pour un projet solo, le code est plus facile à lire et à déboguer.
            L'inconvénient, c'est que les systèmes dépendent les uns des autres : dans une plus grande équipe,
            il faudrait sûrement mieux les séparer.
        </p>`,

    "tech.entities": "Les entités du jeu",
    "tech.entitiesText": `
        <p>
            Je ne voulais pas avoir une classe pour les ennemis et une autre, complètement séparée, pour les unités du joueur.
            En combat, ils se comportent presque de la même façon et ont presque tous les mêmes paramètres :
            j'aurais dû écrire beaucoup de code en double.
        </p>
        <p>
            J'ai donc créé une seule classe, <code>BattleEntity</code>, qui peut représenter n'importe quel combattant.
            Les unités du joueur et les ennemis en héritent (<code>BattleUnit</code> et <code>BattleEnemy</code>),
            surtout pour gérer leur création et quelques différences dans leur <code>update(float deltaTime)</code>.
        </p>
        <h3>Toutes les stats au même endroit : EntityData</h3>
        <p>
            Chaque entité est créée à partir d'une structure <code>EntityData</code>, chargée depuis un fichier JSON.
            Elle contient tout ce qui définit l'entité : points de vie, dégâts, vitesse de déplacement,
            chemin de la texture, etc.
        </p>
        <p>
            Ces données ne changent jamais pendant la partie. Chaque <code>BattleEntity</code> garde simplement une référence
            vers son <code>EntityData</code>, qu'elle retrouve grâce à un UID unique.
            Toutes les entités du même type partagent donc les mêmes données, ce qui utilise moins de mémoire.
        </p>
        <p>
            Les valeurs qui changent, comme les points de vie actuels, le multiplicateur de stats ou le niveau de l'unité,
            sont gérées à part. Les stats de base et les stats en cours de partie sont donc bien séparées,
            et le système est plus facile à comprendre et à modifier.
        </p>
        <p>
            Grâce à ça, il suffit d'ajouter une entrée dans le JSON pour créer une unité ou un ennemi,
            sans écrire de code C++ en plus.
        </p>`,

    "tech.sm": "La machine à états des entités",
    "tech.smText": `
        <p>
            Chaque <code>BattleEntity</code> a sa propre <code>StateMachine</code>, qui décide de son comportement.
            L'entité garde seulement une référence vers sa machine à états et l'appelle à chaque mise à jour.
            La classe <code>BattleEntity</code> reste donc petite et s'occupe surtout des données.
        </p>
        <h3>Pourquoi une machine à états ?</h3>
        <p>
            Je ne l'avais pas prévue au départ. J'ai d'abord essayé de gérer tout le comportement
            directement dans <code>BattleEntity::update()</code>, avec un gros <code>switch</code>.
            C'est vite devenu difficile à lire : la fonction n'arrêtait pas de grossir, on ne voyait plus clairement
            comment une entité passait d'un état à l'autre, et je devais bricoler des solutions (avec même des <code>goto</code>)
            pour que certains comportements fonctionnent.
        </p>
        <p>
            C'était tout le contraire de mon objectif de départ : écrire du code propre et bien découpé.
            J'ai donc sorti toute cette logique pour la mettre dans une classe à part, <code>StateMachine</code>.
        </p>
        <h3>Comment elle fonctionne</h3>
        <p>
            La <code>StateMachine</code> a toujours un seul état actif, stocké dans un
            <code>std::unique_ptr&lt;BaseState&gt;</code>. Comme chaque <code>BattleEntity</code> crée sa propre
            machine à états, deux entités ne partagent jamais le même état.
        </p>
        <p>
            La machine à états a aussi accès à son entité (<code>BattleEntity</code>) et au niveau en cours
            (<code>Stage</code>), grâce à des <code>std::weak_ptr</code>. J'ai choisi des références faibles parce qu'elle
            a seulement besoin de lire des informations ou de changer d'état : ce n'est pas à elle de décider
            quand ces objets sont détruits.
        </p>
        <p>À chaque frame, l'entité appelle simplement :</p>
        <pre><code>stateMachine->update_state(deltaTime);</code></pre>
        <p>La machine à états met ensuite à jour l'état actif.</p>
        <h3>Les états</h3>
        <p>
            Tous les états héritent d'une même classe, <code>BaseState</code>, et ont les trois mêmes fonctions :
        </p>
        <ul>
            <li><code>enter()</code> est appelée une fois, quand l'état commence ;</li>
            <li><code>perform(float deltaTime)</code> est appelée à chaque frame, tant que l'état est actif ;</li>
            <li><code>exit()</code> est appelée une fois, quand l'état se termine.</li>
        </ul>
        <p>
            On sait donc toujours quand un état commence et quand il se termine,
            et un état ne peut pas déborder sur un autre par accident.
        </p>
        <p>
            Le jeu a aujourd'hui cinq états :
            <code>IdleState</code>, <code>WalkState</code>, <code>AttackState</code>, <code>KnockbackState</code>
            et <code>DeadState</code>.
            Ils sont tous assez courts, et chacun ne fait qu'une seule chose.
        </p>
        <h3>Exemple : IdleState</h3>
        <p>
            Dans <code>IdleState</code>, l'entité attend et observe la situation.
            Dans sa fonction <code>perform()</code>, l'état regarde s'il y a des ennemis à proximité, si l'attaque est rechargée
            et les points de vie restants, puis il choisit l'état suivant.
        </p>
        <p>Il peut par exemple passer en :</p>
        <ul>
            <li><code>AttackState</code>, si un ennemi est à portée ;</li>
            <li><code>WalkState</code>, s'il n'y a aucune cible ;</li>
            <li><code>KnockbackState</code>, si l'entité reçoit un gros coup ;</li>
            <li><code>DeadState</code>, s'il ne reste plus de points de vie.</li>
        </ul>
        <p>
            Comme tous les changements passent par la machine à états, c'est facile à déboguer :
            il me suffit de regarder l'état actif pour savoir ce que fait une entité.
        </p>
        <h3>Ce que ça a changé</h3>
        <p>
            Le code est devenu beaucoup plus lisible. La fonction de mise à jour de l'entité est courte,
            je peux lire et modifier chaque état séparément, et je peux ajouter un comportement sans toucher aux autres.
        </p>
        <p>
            Et comme le comportement dépend de <code>EntityData</code>, les ennemis et les unités du joueur utilisent
            exactement les mêmes états. C'est l'un des changements les plus importants que j'ai faits sur le projet.
        </p>`,

    "tech.stages": "Niveaux, vagues et récompenses",
    "tech.stagesText": `
        <p>
            Les niveaux fonctionnent comme les entités : chaque niveau est décrit par une structure <code>StageData</code>,
            chargée depuis un fichier JSON.
        </p>
        <p>
            <code>StageData</code> contient toutes les règles du niveau : le nombre maximum d'ennemis et d'unités,
            les points de vie des bases, la longueur du terrain, le décor, les vagues d'ennemis et les récompenses.
            Pendant la partie, la classe <code>Stage</code> utilise ces données pour faire fonctionner le niveau,
            sans aucune valeur écrite en dur dans le code.
        </p>
        <h3>Charger un niveau</h3>
        <p>
            Le <code>DataLoader</code> charge tous les <code>StageData</code> et les range avec un UID unique.
            Quand le joueur choisit un niveau, le <code>Stage</code> récupère les données correspondantes
            et prépare la partie : il place les bases, fixe les limites, charge le décor et copie les données des vagues.
        </p>
        <p>
            La classe <code>Stage</code> fonctionne donc pour tous les niveaux. Pour en ajouter un,
            il suffit d'une nouvelle entrée dans le JSON, sans modifier le code du gameplay.
        </p>
        <h3>Les vagues d'ennemis avec EnemyStageData</h3>
        <p>
            Chaque <code>EnemyStageData</code> correspond à un type d'ennemi qui apparaît pendant le niveau.
            C'est un peu comme un petit spawner, avec ses propres règles.
        </p>
        <p>Il définit :</p>
        <ul>
            <li>l'ennemi à faire apparaître (avec l'UID de son EntityData) ;</li>
            <li>le moment où il commence à apparaître, et le délai entre deux apparitions ;</li>
            <li>le nombre d'ennemis (qui peut être infini) ;</li>
            <li>des conditions facultatives, comme les points de vie restants de la base ;</li>
            <li>des multiplicateurs pour les points de vie et l'attaque des ennemis ;</li>
            <li>des options spéciales, comme l'onde de choc d'un boss ou le fait d'ignorer la limite d'ennemis.</li>
        </ul>
        <p>
            À chaque frame, <code>Stage::update()</code> passe en revue tous les <code>EnemyStageData</code> du niveau.
            Chacun a ses propres minuteurs et compteurs
            (<code>currentTimer</code>, <code>spawnedCount</code>, <code>hasStarted</code>).
        </p>
        <p>
            Si toutes les conditions sont remplies (temps écoulé, points de vie de la base, délai de réapparition,
            nombre d'ennemis), le niveau fait apparaître un nouveau <code>BattleEnemy</code>.
            Comme chaque vague se gère toute seule, plusieurs vagues peuvent tourner en même temps
            sans compliquer le code.
        </p>
        <p>
            Je peux donc créer des niveaux très différents en modifiant seulement les données :
            avec de la pression dès le début, des ennemis qui arrivent plus tard, des vagues infinies ou un boss à la fin.
        </p>
        <h3>Les récompenses</h3>
        <p>
            Chaque niveau a aussi une liste de <code>RewardData</code>, que le joueur reçoit quand il détruit
            la base ennemie. Un niveau peut donner de la monnaie, débloquer de nouvelles unités, ou les deux.
        </p>
        <p>
            <code>RewardData</code> est volontairement très simple : elle indique seulement le type de récompense et sa valeur
            (la quantité de monnaie ou l'UID de l'unité). Quand le joueur gagne, le <code>Stage</code> transmet
            ces récompenses au système de progression.
        </p>
        <p>
            Les niveaux n'ont donc pas besoin de connaître les données du joueur, et je peux facilement ajouter de nouveaux
            types de récompenses. J'explique comment elles sont appliquées dans la partie suivante.
        </p>
        <h3>En pratique</h3>
        <p>
            Je règle le rythme des ennemis, la difficulté et les récompenses dans FishEditor, sans recompiler le jeu.
            Pendant la partie, la classe <code>Stage</code> met à jour les minuteurs, vérifie les conditions,
            fait apparaître les entités et gère le terrain.
        </p>`,

    "tech.player": "Les données du joueur",
    "tech.playerText": `
        <p>
            Toutes les informations du joueur sont dans une seule classe, <code>PlayerData</code>. Elle contient tout ce
            qu'il faut garder d'une partie à l'autre : les unités possédées, les améliorations, les unités équipées,
            la monnaie et la progression.
        </p>
        <p>
            Je voulais garder tout ça au même endroit, au lieu de l'éparpiller entre l'UI, le gameplay et les menus.
            Quand un système a besoin d'une information sur le joueur, il passe par <code>PlayerData</code>.
        </p>
        <h3>Les unités</h3>
        <p>
            <code>PlayerData</code> retient les unités possédées grâce à leur UID, avec leur niveau et leur forme actuelle.
            Le joueur peut en équiper dix au maximum, et ce sont celles qu'il pourra utiliser pendant un niveau.
        </p>
        <p>
            Certaines unités sont débloquées en terminant un niveau, mais ne sont pas utilisables tout de suite.
            Elles passent d'abord dans une liste d'unités « en attente » : le joueur les a découvertes,
            mais il doit encore les acheter dans la boutique.
        </p>
        <p>
            Débloquer une unité et l'acheter sont donc deux étapes bien séparées, et je n'ai pas eu besoin d'ajouter
            de cas particuliers dans le code des unités ou des récompenses.
        </p>
        <h3>La monnaie</h3>
        <p>
            Le jeu a une seule monnaie : les coquillages.
            <code>PlayerData</code> gère tout ce que le joueur gagne et dépense. Comme tout est au même endroit,
            il est facile d'ajouter un prix à une amélioration, à une unité ou à une future fonctionnalité.
        </p>
        <h3>La progression</h3>
        <p>
            Quand le joueur termine un niveau, <code>PlayerData</code> le marque comme réussi
            et lui donne les récompenses prévues dans le <code>StageData</code>.
        </p>
        <p>
            Les chapitres fonctionnent de la même façon : <code>PlayerData</code> retient le chapitre en cours,
            et le marque comme terminé quand tous les niveaux demandés sont réussis. La carte du monde utilise ensuite
            ces données pour afficher ce qui est disponible.
        </p>
        <h3>La sauvegarde</h3>
        <p>
            Toutes ces données sont enregistrées dans un fichier <code>player.json</code>.
            Le <code>DataLoader</code> le charge au lancement du jeu et le met à jour à la fermeture.
        </p>
        <p>
            J'ai choisi de ne pas chiffrer la sauvegarde : pour un petit projet personnel,
            je préférais un fichier simple et lisible plutôt que bien protégé.
        </p>
        <h3>En pratique</h3>
        <p>
            Quand je veux ajouter quelque chose à la progression, il me suffit en général de compléter
            <code>PlayerData</code>, sans toucher au gameplay ni au rendu.
        </p>`,

    "tech.ui": "L'UI",
    "tech.uiText": `
        <p>
            J'ai créé tout le système d'UI à partir de zéro. Je voulais qu'il reste simple, mais qu'il puisse servir
            pour tous les écrans du jeu. Même si les visuels sont assez minimalistes, il devait être facile à compléter,
            à réutiliser et à prendre en main.
        </p>
        <h4>Le fonctionnement général</h4>
        <p>
            Tout passe par une classe, <code>UIManager</code>, qui possède et met à jour les éléments affichés.
            Elle s'occupe de :
        </p>
        <p>
            • créer et supprimer les éléments selon l'écran en cours<br>
            • mettre à jour et afficher chaque élément<br>
            • transmettre les clics et les touches aux bons widgets<br>
            • faire le lien entre l'UI et le reste du jeu
        </p>
        <p>
            Chaque écran (fish tank, améliorations, équipement, HUD de combat, victoire et défaite)
            a sa propre fonction <code>generate_...()</code>. Pour changer d'écran, on supprime les éléments actuels
            et on crée les nouveaux.
        </p>
        <h4>La classe UIElement</h4>
        <p>
            Tous les widgets héritent de la même classe, <code>UIElement</code>, qui contient ce dont ils ont tous besoin :
        </p>
        <p>
            • une position et une taille<br>
            • la possibilité d'être visible ou caché<br>
            • des fonctions de mise à jour et d'affichage<br>
            • la gestion des clics et des touches, si le widget en a besoin<br>
            • l'affichage à l'écran ou dans le monde du jeu
        </p>
        <p>
            L'<code>UIManager</code> n'a donc pas besoin de savoir à quel type de widget il a affaire :
            il met à jour et affiche tous les éléments de la même façon.
        </p>
        <h4>Des widgets réutilisables</h4>
        <p>
            Pour ne pas réécrire sans arrêt le même code, j'ai créé trois widgets de base :
        </p>
        <p>
            • <strong>UIButtonElement</strong> gère la souris et l'action du clic<br>
            • <strong>UITextElement</strong> affiche du texte qui peut changer<br>
            • <strong>UITextureElement</strong> affiche des images et des icônes
        </p>
        <p>
            Ils s'occupent de tout ce qui revient souvent, comme détecter un clic, centrer un texte ou redimensionner une texture.
            Je m'en sers ensuite pour créer des widgets plus précis, sans réécrire cette partie.
        </p>
        <p>
            Dans le prototype, une douzaine de widgets utilisaient ces trois classes (équipement, améliorations,
            carte des chapitres, icônes de combat…). Pendant la deuxième phase, l'UI est passée à plus de 60 widgets
            sur la même base, avec un système de skins et du texte enrichi.
        </p>
        <p>
            Par exemple, pour ajouter un bouton, il suffit de créer un <code>UIButtonElement</code>, de choisir son apparence
            et de lui donner l'action à exécuter.
        </p>
        <h4>Les clics et les touches</h4>
        <p>
            L'<code>UIManager</code> envoie chaque événement à tous les éléments actifs, et c'est le widget qui décide
            s'il doit réagir ou non. Les boutons réagissent aux clics qui les concernent, et les autres éléments
            les ignorent. Je n'ai donc pas eu besoin de règles compliquées.
        </p>
        <h4>À l'écran ou dans le monde du jeu</h4>
        <p>
            Certains éléments restent fixes à l'écran, comme les menus et le HUD. D'autres sont placés dans le monde du jeu,
            comme les points de vie des bases.
        </p>
        <p>
            Chaque <code>UIElement</code> a une option pour ça. Au moment de l'affichage, l'<code>UIManager</code>
            utilise soit la caméra de l'UI, soit celle du jeu.
        </p>
        <h4>Ce qui a bien marché</h4>
        <p>
            Le système a été agréable à utiliser pendant tout le développement. Pour ajouter un menu, il suffisait souvent
            d'écrire une seule fonction <code>generate_...()</code> et d'y assembler des widgets.
        </p>
        <p>
            J'ai même pu le réutiliser pendant une game jam : en moins d'une heure, j'avais une UI
            qui fonctionnait dans un nouveau projet SFML. C'est là que j'ai vu que le système
            ne dépendait pas de Fish Fighters.
        </p>
        <p>
            En faisant mon UI à partir de zéro, j'ai mieux compris les choix des moteurs de jeu.
            J'ai aussi appris que pour un petit projet, une solution simple et bien organisée est souvent plus efficace
            qu'un gros système qui essaie de tout gérer.
        </p>`,

    "tech.debug": "Les outils de debug",
    "tech.debugText": `
        <p>
            J'ai ajouté des outils de debug au jeu avec <strong>ImGui</strong>.
            Ils sont disponibles seulement en <strong>mode Debug</strong> : dans la version Release,
            le joueur ne les voit pas.
        </p>
        <p>
            Pour le prototype, je n'avais pas besoin d'un éditeur complet. Je voulais surtout pouvoir tester
            le gameplay rapidement, sans modifier le code ni relancer le jeu.
            FishEditor est arrivé plus tard, pendant la deuxième phase.
        </p>
        <h4>Dans le prototype</h4>
        <p>Avec ces outils, je pouvais :</p>
        <p>
            • voir les performances en temps réel (FPS, delta time)<br>
            • mettre le jeu en pause et avancer image par image<br>
            • charger un niveau avec son ID<br>
            • modifier les données du joueur en pleine partie (par exemple, ajouter de la monnaie)<br>
            • faire apparaître des unités et des ennemis avec les paramètres de mon choix<br>
            • afficher les hitboxes
        </p>
        <p>
            Pour les ennemis, je pouvais régler les multiplicateurs de points de vie et d'attaque, choisir la couche,
            ignorer la limite d'ennemis ou faire apparaître une version boss.
            C'était pratique pour tester n'importe quelle situation de combat.
        </p>
        <h4>Seulement en mode Debug</h4>
        <p>
            Tout ce code est compilé seulement si l'option <code>DEBUG_MODE</code> est activée.
            Il n'est donc pas présent dans la version finale et ne peut pas la ralentir.
        </p>
        <h4>Ce que ça m'a apporté</h4>
        <p>
            Grâce à ces outils, j'ai gagné énormément de temps. Je pouvais tester une fonctionnalité toute seule,
            reproduire un bug ou essayer un réglage sans ajouter de code temporaire.
            Pendant la deuxième phase, ces fenêtres sont devenues l'inspecteur d'entités, le journal de combat
            et les informations à l'écran que je montre plus haut.
        </p>`,

    "tech.learned": "Ce que j'ai appris",
    "tech.learnedText": `
        <p>
            Avec ce projet, j'ai appris bien plus que faire un jeu.
            J'avais déjà travaillé sur des projets d'école assez ambitieux,
            mais c'était la première fois que je faisais seul un projet de cette taille.
            Comme j'ai dû concevoir, coder et maintenir chaque système moi-même,
            je comprends beaucoup mieux comment s'organise un projet C++ complet.
        </p>
        <p>
            Ce que j'ai le plus appris, c'est l'importance de l'architecture.
            Plus le projet grandissait, plus il fallait que chaque système ait un rôle clair.
            La plupart de mes problèmes ne venaient pas du gameplay, mais de la façon dont le code était organisé,
            et c'est en les résolvant que j'ai progressé.
        </p>
        <p>
            J'ai aussi appris à bien gérer les données d'un jeu.
            Avec des fichiers JSON pour les unités, les niveaux et la progression, les données sont séparées du code,
            et je peux faire des changements beaucoup plus vite.
            Ça a complètement changé ma façon de voir un projet qui doit grandir.
        </p>
        <p>
            Côté C++, c'était un très bon entraînement.
            À force d'utiliser les smart pointers et de réfléchir à quel système possède quoi,
            je fais beaucoup plus attention à la gestion de la mémoire.
            Je vois clairement la différence entre mon code du début et celui de la fin.
        </p>
        <p>
            La deuxième phase m'a appris autre chose : travailler avec l'IA sur un vrai projet.
            Comme le prototype avait déjà une architecture claire, j'ai pu donner une structure à suivre à l'IA,
            relire ce qu'elle écrivait et garder un jeu cohérent au fur et à mesure qu'il grandissait.
        </p>
        <p>
            Le code n'est pas parfait, mais j'ai beaucoup appris en l'écrivant,
            et il me servira de base pour mes prochains projets.
            Je suis vraiment fier du résultat, et je me sens prêt à me lancer dans des projets plus ambitieux.
        </p>`,
};
