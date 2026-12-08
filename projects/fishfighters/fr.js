// French text of the Fish Fighters page. Keys match the data-i18n attributes of index.html; ../../js/site.js puts them in.
window.I18N_FR = {
    "title": "Fish Fighters | Najim Bakkali",
    "meta": "Fish Fighters : un tower defense complet dans l'esprit de The Battle Cats, construit sur mon propre moteur C++ et mes propres outils. Jouable sur PC et Android.",

    // ---------- header ----------
    "icon": "Icône de l'application Fish Fighters",
    "pill": "Projet solo · moteur C++ maison",
    "subtitle": "Un tower defense dans l'esprit de <em>The Battle Cats</em> · jouable sur PC &amp; Android",
    "trailer": "Bande-annonce de Fish Fighters",
    "prev": "Précédent",
    "next": "Suivant",
    "g.trailer": "Bande-annonce",
    "g.battle": "Combat de boss : le Small Snail attaque en pleine bataille",
    "g.phone": "La version téléphone du jeu",
    "g.tank": "Le Fish Tank, le hub du jeu",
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
    "s.product": "Produit : depuis nov. 2026<br><span class=\"dim\">assisté par IA</span>",
    "s.team": "Équipe",
    "s.role": "Mon rôle",
    "s.roles": "<li>Programmation gameplay</li><li>Systèmes &amp; outils</li><li>Game design</li><li>Dessin &amp; animation</li>",

    // ---------- overview ----------
    "o.h2": "Présentation",
    "o.p1": `J'ai toujours adoré <em>The Battle Cats</em> : des contrôles simples, une vraie profondeur stratégique.
        Fish Fighters est parti d'un défi : est-ce que je pouvais faire un jeu comme celui-là de zéro,
        sur mon propre moteur C++, sans Unity ni Unreal ?`,
    "o.p2": `Aujourd'hui, c'est un jeu complet : un chapitre de 60 niveaux (les 27 premiers sont jouables sur itch.io
        pendant que je finis de dessiner la suite), une douzaine de poissons à débloquer et à faire évoluer,
        des boss et des niveaux spéciaux, une économie et un système de progression, le tout jouable sur PC et Android.`,
    "o.p3": `Il s'est construit en deux phases. D'abord, un prototype écrit entièrement à la main, sans IA, en environ
        quatre mois de travail : le but était d'apprendre à architecturer un jeu C++ sans moteur (ownership et smart
        pointers, classes propres, contenu piloté par les données, code lisible et commenté). Puis, après une longue
        pause, j'ai transformé ce prototype en un produit complet. Pour cette deuxième phase, l'IA a écrit la plus
        grande partie du nouveau code, tandis que je gardais le design, l'architecture, les dessins et le dernier mot
        sur chaque changement.`,
    "o.p4": `J'ai conçu le jeu, dessiné chaque créature et créé les outils qui permettent à une seule personne de
        produire un jeu complet : FishEditor pour construire et équilibrer les niveaux, un importeur qui transforme
        mes dessins en sprite sheets prêtes pour le jeu, et des outils de debug en jeu.`,
    "goals.h2": "Objectifs du projet",
    "goals.list": `
        <li>Apprendre à architecturer un jeu C++ sans moteur, en écrivant le prototype entièrement à la main.</li>
        <li>Faire un jeu complet et fini, dans l'esprit de <em>The Battle Cats</em>.</li>
        <li>Le construire sur mon propre moteur C++, sans Unity ni Unreal.</li>
        <li>Piloter tout le contenu par des données, éditées dans mes propres outils.</li>
        <li>Mettre en place une méthode de travail (mes outils + l'IA) qui permet à une seule personne de produire un jeu complet.</li>
        <li>Le sortir sur PC et Android.</li>`,
    "links.h2": "Liens",
    "links.play": "Jouer sur itch.io",
    "links.free": "téléchargement gratuit",
    "links.github": "Code source sur GitHub",

    // ---------- two phases ----------
    "phases.h2": "Deux phases",
    "phases.lead": "D'abord, j'ai appris à construire un jeu sans moteur, à la main. Ensuite, j'ai transformé ce prototype en produit.",
    "p1.tag": "Phase 1 · juil. – nov. 2025",
    "p1.h3": "Le prototype, écrit à la main",
    "p1.text": `Environ 8 900 lignes de C++, écrites sans IA. Le but était d'apprendre : l'architecture d'un projet,
        l'ownership et les smart pointers, des classes propres, du contenu piloté par les données, du code lisible et commenté.`,
    "p1.list": `
        <li>Les entités et leur machine à états</li>
        <li>Des niveaux et des vagues pilotés par les données</li>
        <li>Les données du joueur et la progression</li>
        <li>Le système d'UI et les outils de debug ImGui</li>`,
    "p1.release": "Voir la release de mon prototype (v0.1.0)",
    "p2.tag": "Phase 2 · depuis nov. 2026",
    "p2.h3": "Le produit, assisté par IA",
    "p2.text": `Construit sur l'architecture du prototype. L'IA a écrit la plus grande partie du nouveau code ; j'ai gardé
        le design, l'architecture, les dessins et le dernier mot sur chaque changement.`,
    "p2.list": `
        <li>FishEditor et l'importeur de sprites</li>
        <li>Le portage Android</li>
        <li>Un chapitre de 60 niveaux, des boss et des niveaux spéciaux</li>
        <li>Plus de 60 widgets d'UI, l'audio, l'économie</li>`,

    // ---------- tools ----------
    "tools.h2": "Les outils que j'ai créés",
    "tools.lead": "Faire un jeu complet seul, c'est supprimer chaque étape lente et répétitive. Ce sont ces outils qui ont rendu Fish Fighters possible.",
    "tools.editorVideo": "FishEditor : aperçu des animations d'une unité, puis modification des vagues d'ennemis d'un niveau",
    "tools.importerVideo": "Importeur de sprites : les calques du dessin deviennent une sprite sheet, une icône et des données d'animation, puis le poisson marche",
    "tools.debugVideo": "Outils de debug : étiquettes des entités, portées d'attaque et fenêtre des outils de développement pendant un combat",
    "tools.editor": `
        <h3>FishEditor</h3>
        <p>
            Un éditeur autonome construit sur le même code que le jeu. J'y construis et j'y équilibre les niveaux,
            les vagues, les unités, les ennemis et les chapitres, j'y modifie les sauvegardes sans jouer, et je recompile
            et lance le jeu en un clic. Un validateur vérifie les données comme le jeu les lira, pour qu'aucun contenu
            cassé n'arrive jusqu'à une session de test.
        </p>`,
    "tools.importer": `
        <h3>Importeur de sprites</h3>
        <p>
            Je dessine chaque créature image par image dans FireAlpaca. L'importeur lit directement le fichier de dessin,
            range les images de marche, de recul et d'attaque dans une sprite sheet prête pour le jeu, génère l'icône de
            l'unité et remplit les données d'animation. Une nouvelle créature passe du dessin au jeu en une minute.
        </p>`,
    "tools.debug": `
        <h3>Outils de debug en jeu</h3>
        <p>
            Des panneaux ImGui dans le jeu : un inspecteur d'entités, un spawner, un panneau de niveau, un journal de combat,
            des vues d'état et de performances, et des overlays à l'écran. Équilibrer un niveau devient une affaire de
            secondes, sans avoir à le rejouer.
        </p>`,

    // ---------- sketchbook ----------
    "sketch.h2": "Bonus : extraits de mon carnet",
    "sketch.lead": "Des pages dessinées avant et pendant le développement. Cliquez sur une page pour la voir en entier.",
    "sketch.a1": "Page de carnet : première architecture de la classe ennemi et de ses données d'apparition, avec des croquis d'ennemis",
    "sketch.c1": `
        <b>La première architecture</b>
        Comment j'imaginais un ennemi au départ (points de vie, portée et type d'attaque, vitesse, knockback, foreswing et backswing)
        et les données d'un ennemi qui apparaît (boss ou non, nombre, début d'apparition, délai de réapparition, couche, points de vie de base).
        La plupart de ces champs sont encore dans les données du jeu aujourd'hui.`,
    "sketch.a2": "Page de carnet : croquis du Small Snail et de Mr. Star",
    "sketch.c2": `
        <b>Small Snail et Mr. Star</b>
        Les premiers croquis de deux ennemis qui sont aujourd'hui dans le jeu. La note dit tout : lent, résistant, frappe fort.`,
    "sketch.a3": "Page de carnet : brainstorm des familles d'ennemis, des effets de statut et d'un niveau",
    "sketch.c3": `
        <b>Brainstorm</b>
        Des familles d'ennemis (crustacés, mollusques, cnidaires, reptiles marins, mammifères, échinodermes),
        des effets de statut (paralysie, épines, poison) et une première idée de niveau.
        La paralysie et les épines sont arrivées dans le jeu.`,

    // ---------- technical ----------
    "tech.h2": "Détails techniques",
    "tech.lead": "La première section montre le jeu tel qu'il est aujourd'hui. Les suivantes décrivent l'architecture de base que j'ai conçue et écrite à la main dans le prototype, et qui reste la fondation du jeu.",

    "tech.works": "Comment fonctionne le jeu",
    "tech.worksText": `
        <p>
            Le jeu et FishEditor partagent le même code de données. Tout ce que voit le joueur vient de données JSON
            et de sprite sheets produites par mes outils, lues par un moteur C++ identique sur PC et sur Android.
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
                <div class="arch-box tool-made">Outils de debug<small>panneaux ImGui</small></div>
            </div>
            <div class="arch-down">⬇</div>
            <div class="arch-lane">
                <span class="arch-label">Sortie</span>
                <div class="arch-box">Couche plateforme<small>ce qui diffère entre PC et téléphone</small></div>
                <div class="arch-arrow">➜</div>
                <div class="arch-box data">Windows .exe</div>
                <div class="arch-box data">Android .apk</div>
            </div>
        </div>
        <p class="arch-legend"><span class="key tool-made"></span> outils que j'ai créés <span class="key data"></span> fichiers produits</p>
        <p>Les sections suivantes détaillent les principaux systèmes.</p>`,

    "tech.arch": "Architecture du projet",
    "tech.archText": `
        <p>
            Dès le départ, Fish Fighters a été pensé comme plus qu'un simple prototype jouable.
            L'objectif principal était de construire un projet C++ propre et maintenable, où chaque système
            a une responsabilité claire et interagit avec les autres de façon prévisible.
        </p>
        <p>
            Au lieu de s'appuyer sur un moteur de jeu, le projet est structuré autour de petits systèmes bien définis :
            les entités, les niveaux, l'UI, les données du joueur et le rendu. Chacun de ces systèmes possède ses données
            et n'expose au reste du jeu que ce qui est nécessaire.
        </p>
        <p>
            J'ai beaucoup misé sur une conception pilotée par les données. La plupart du contenu
            (unités, ennemis, niveaux, progression) est défini dans des fichiers JSON plutôt qu'en valeurs codées en dur.
            Le code C++ reste ainsi concentré sur la logique et le comportement, tandis que l'équilibrage et l'itération
            sur le contenu se font au niveau des données.
        </p>
        <p>
            L'architecture privilégie aussi la simplicité plutôt que la sur-ingénierie.
            Les systèmes communiquent directement quand c'est nécessaire, sans couches de messages complexes ni abstractions lourdes.
            Le code reste facile à lire et à déboguer pour un projet solo ; la contrepartie, c'est que les systèmes
            se connaissent entre eux, ce qu'une équipe plus grande voudrait sans doute découpler.
        </p>`,

    "tech.entities": "Les entités du jeu",
    "tech.entitiesText": `
        <p>
            L'un de mes principaux objectifs était d'éviter d'avoir des classes séparées pour les ennemis et les unités du joueur.
            En pratique, ils se comportent presque de la même façon en combat et partagent la plupart de leurs paramètres.
            Maintenir deux hiérarchies de classes distinctes aurait voulu dire dupliquer beaucoup de logique.
        </p>
        <p>
            Pour y remédier, j'ai conçu une seule classe d'entité capable de représenter n'importe quoi sur le champ de bataille :
            <code>BattleEntity</code>. Les unités du joueur et les ennemis sont des classes dérivées
            (<code>BattleUnit</code> et <code>BattleEnemy</code>), surtout pour gérer leur construction
            et de petites différences dans leur <code>update(float deltaTime)</code>.
        </p>
        <h3>Une seule source de vérité : EntityData</h3>
        <p>
            Chaque entité est construite à partir d'une structure <code>EntityData</code> chargée depuis un fichier JSON.
            Cette structure contient tous les paramètres statiques qui définissent le comportement d'une entité : points de vie,
            dégâts d'attaque, vitesse de déplacement, chemin de la texture, etc.
        </p>
        <p>
            Ces données ne changent jamais pendant l'exécution. Chaque <code>BattleEntity</code> garde une référence
            vers son <code>EntityData</code>, retrouvé grâce à un UID unique.
            Toutes les entités d'un même type partagent donc les mêmes données immuables, ce qui réduit la mémoire utilisée
            et garde un comportement cohérent.
        </p>
        <p>
            Les valeurs dynamiques, comme les points de vie actuels, le multiplicateur de stats ou le niveau de l'unité,
            sont gérées à part pendant l'exécution. On obtient une séparation nette entre les stats de base et les stats
            en jeu, ce qui rend le système plus facile à comprendre et plus sûr à étendre.
        </p>
        <p>
            Avec ce fonctionnement, ajouter une nouvelle unité ou un nouvel ennemi demande seulement une nouvelle entrée JSON.
            Aucun code C++ supplémentaire n'est nécessaire.
        </p>`,

    "tech.sm": "La machine à états des entités",
    "tech.smText": `
        <p>
            Chaque <code>BattleEntity</code> du jeu est contrôlée par sa propre <code>StateMachine</code>.
            L'entité elle-même ne contient aucune logique de comportement complexe : elle garde seulement une référence vers
            sa machine à états et lui délègue les mises à jour. La classe <code>BattleEntity</code> reste ainsi petite,
            concentrée sur les données plutôt que sur les décisions.
        </p>
        <h3>Pourquoi une machine à états ?</h3>
        <p>
            Ce système ne faisait pas partie de ma conception initiale. Au début, j'ai essayé de gérer tout le comportement
            directement dans <code>BattleEntity::update()</code>, avec un gros <code>switch</code>.
            Très vite, cette approche est devenue difficile à lire et à maintenir. La fonction de mise à jour ne cessait
            de grossir, les transitions n'étaient pas claires, et je devais recourir à des bidouilles (dont des <code>goto</code>)
            juste pour que certains comportements fonctionnent correctement.
        </p>
        <p>
            Cette direction allait clairement à l'encontre de mon objectif de départ : écrire du code propre et modulaire.
            Pour corriger ça, j'ai décidé d'extraire toute la logique de comportement dans une classe <code>StateMachine</code> dédiée.
        </p>
        <h3>Conception de la StateMachine</h3>
        <p>
            La <code>StateMachine</code> possède exactement un état actif à la fois, via un
            <code>std::unique_ptr&lt;BaseState&gt;</code>. Chaque <code>BattleEntity</code> crée sa propre
            machine à états : les états ne sont donc jamais partagés entre entités.
        </p>
        <p>
            La machine à états garde aussi des références faibles vers son propriétaire (<code>BattleEntity</code>) et
            vers le <code>Stage</code> en cours. Ce sont des <code>std::weak_ptr</code>, car la machine à états ne doit
            jamais contrôler leur durée de vie : elle a seulement besoin d'y accéder pour obtenir des informations
            ou déclencher des transitions.
        </p>
        <p>À chaque frame, l'entité appelle simplement :</p>
        <pre><code>stateMachine->update_state(deltaTime);</code></pre>
        <p>La machine à états transmet ensuite la mise à jour à l'état actif.</p>
        <h3>Les états et leur cycle de vie</h3>
        <p>
            Tous les états héritent d'une classe de base commune, <code>BaseState</code>.
            Chaque état suit le même cycle de vie, très simple :
        </p>
        <ul>
            <li><code>enter()</code> : appelée une fois, quand l'état devient actif ;</li>
            <li><code>perform(float deltaTime)</code> : appelée à chaque frame tant que l'état est actif ;</li>
            <li><code>exit()</code> : appelée une fois, quand l'état est remplacé.</li>
        </ul>
        <p>
            Ce cycle de vie strict a rendu les transitions de comportement beaucoup plus faciles à suivre.
            Il n'y a aucune ambiguïté sur le moment où un état commence ou se termine, et aucun état ne peut
            déborder par accident sur un autre.
        </p>
        <p>
            Le jeu utilise aujourd'hui cinq états :
            <code>IdleState</code>, <code>WalkState</code>, <code>AttackState</code>, <code>KnockbackState</code>
            et <code>DeadState</code>.
            Chaque état est petit et n'a qu'une seule responsabilité.
        </p>
        <h3>Exemple : IdleState</h3>
        <p>
            <code>IdleState</code> montre bien comment les états s'utilisent en pratique.
            Son rôle est simplement d'attendre et d'évaluer la situation.
            Pendant son appel à <code>perform()</code>, il regarde s'il y a des ennemis à proximité, où en sont les temps
            de recharge d'attaque et les points de vie, et décide du prochain état.
        </p>
        <p>Selon le contexte, <code>IdleState</code> peut déclencher des transitions comme :</p>
        <ul>
            <li>passer en <code>AttackState</code> si un ennemi est à portée ;</li>
            <li>passer en <code>WalkState</code> s'il n'y a aucune cible ;</li>
            <li>passer en <code>KnockbackState</code> si l'entité encaisse un coup puissant ;</li>
            <li>passer en <code>DeadState</code> si les points de vie tombent à zéro.</li>
        </ul>
        <p>
            Comme toutes les transitions passent par la machine à états, le déroulement du comportement reste
            explicite et facile à déboguer. À tout moment, je peux savoir exactement ce que fait une entité,
            simplement en regardant son état actif.
        </p>
        <h3>Pourquoi cette approche a mieux marché</h3>
        <p>
            Sortir la logique de comportement de <code>BattleEntity</code> pour la mettre dans une machine à états
            a nettement amélioré la lisibilité du code. La fonction de mise à jour de l'entité est redevenue courte,
            chaque état peut être lu et modifié seul, et ajouter un comportement ne demande plus de toucher à la logique existante.
        </p>
        <p>
            Comme le comportement est piloté par <code>EntityData</code>, les mêmes états servent aux ennemis
            comme aux unités du joueur, sans cas particuliers.
            Ça a été l'un des refactors les plus importants du projet.
        </p>`,

    "tech.stages": "Niveaux, vagues et récompenses",
    "tech.stagesText": `
        <p>
            Les niveaux de Fish Fighters sont entièrement pilotés par les données. De la même façon que les entités sont définies
            par <code>EntityData</code>, chaque niveau est décrit par une structure <code>StageData</code>
            chargée depuis un fichier JSON. Cette structure sert de plan pour tout le niveau.
        </p>
        <p>
            <code>StageData</code> définit toutes les règles statiques d'un niveau : les limites d'ennemis et d'unités,
            les points de vie des bases, la longueur du champ de bataille, le décor, les vagues d'ennemis et les récompenses.
            Pendant l'exécution, la classe <code>Stage</code> est initialisée à partir de ces données et s'en sert
            pour piloter le déroulement du niveau, sans valeurs codées en dur.
        </p>
        <h3>Charger un niveau</h3>
        <p>
            Toutes les instances de <code>StageData</code> sont chargées par le <code>DataLoader</code> et rangées
            sous un UID unique. Quand un niveau est choisi, le <code>Stage</code> demande simplement
            les données correspondantes et s'initialise en conséquence : les bases apparaissent,
            les limites sont fixées, le décor est chargé, et les données des vagues sont copiées pour l'exécution.
        </p>
        <p>
            Cette conception garde la classe <code>Stage</code> générique. Ajouter un niveau demande seulement
            une nouvelle entrée JSON ; aucun code de gameplay n'a besoin d'être modifié.
        </p>
        <h3>Les vagues d'ennemis avec EnemyStageData</h3>
        <p>
            Les vagues d'ennemis passent par <code>EnemyStageData</code>.
            Chaque instance représente un type d'ennemi qui apparaît pendant le niveau.
            On peut le voir comme un petit spawner d'ennemis, avec ses propres règles et son propre état interne.
        </p>
        <p>Un <code>EnemyStageData</code> définit :</p>
        <ul>
            <li>l'ennemi à faire apparaître (via l'UID de son EntityData) ;</li>
            <li>quand les apparitions commencent, et à quelle fréquence les ennemis réapparaissent ;</li>
            <li>combien d'ennemis doivent apparaître (ou une apparition infinie) ;</li>
            <li>des conditions facultatives, comme des seuils de points de vie de la base ;</li>
            <li>des multiplicateurs pour les points de vie et l'attaque des ennemis ;</li>
            <li>des options spéciales, comme une onde de choc de boss à l'apparition, ou ignorer la limite d'ennemis.</li>
        </ul>
        <p>
            Pendant <code>Stage::update()</code>, le niveau parcourt tous les objets <code>EnemyStageData</code>
            à chaque frame. Chacun suit ses propres minuteurs et compteurs
            (<code>currentTimer</code>, <code>spawnedCount</code>, <code>hasStarted</code>).
        </p>
        <p>
            Si toutes les conditions sont réunies (temps écoulé, seuil de points de vie de la base atteint,
            minuteur de réapparition prêt, nombre d'apparitions non dépassé), le niveau fait apparaître
            un nouveau <code>BattleEnemy</code>.
            Comme chaque vague gère son propre état, plusieurs vagues peuvent tourner en même temps
            sans logique de contrôle complexe.
        </p>
        <p>
            Cette approche permet de créer des niveaux très variés :
            de la pression dès le début, des ennemis retardés, des apparitions infinies ou des boss en fin de niveau,
            le tout uniquement avec des données.
        </p>
        <h3>Le système de récompenses</h3>
        <p>
            Chaque niveau définit aussi une liste de <code>RewardData</code>.
            Ces récompenses sont données au joueur quand la base ennemie est détruite.
            Un niveau peut donner de la monnaie, débloquer de nouvelles unités, ou les deux.
        </p>
        <p>
            <code>RewardData</code> est volontairement simple.
            Elle indique seulement le type de récompense et la valeur associée
            (quantité de monnaie ou UID d'unité).
            Le <code>Stage</code> se charge de détecter la victoire et de transmettre
            ces récompenses au système de progression du joueur.
        </p>
        <p>
            Les récompenses restent ainsi flexibles et faciles à étendre, sans couplage entre la logique
            des niveaux et la gestion des données du joueur.
            La section suivante détaille comment les récompenses sont appliquées.
        </p>
        <h3>Ce que ça change en pratique</h3>
        <p>
            Le rythme des ennemis, la difficulté et les récompenses se règlent en modifiant le JSON dans FishEditor,
            sans recompiler. La classe <code>Stage</code> ne fait qu'orchestrer pendant l'exécution :
            elle met à jour les minuteurs, vérifie les conditions, fait apparaître les entités et gère le champ de bataille.
        </p>`,

    "tech.player": "Données du joueur et progression",
    "tech.playerText": `
        <p>
            Toutes les informations liées au joueur sont centralisées dans une seule classe,
            <code>PlayerData</code>. Elle stocke tout ce qui doit persister d'une session de jeu à l'autre :
            les unités possédées, les améliorations, les unités équipées, la monnaie et la progression globale.
        </p>
        <p>
            L'objectif était d'avoir une seule source de vérité claire pour l'état du joueur,
            au lieu d'éparpiller cette logique entre l'UI, le gameplay et les menus.
            Tout système qui a besoin d'informations sur le joueur passe par <code>PlayerData</code>.
        </p>
        <h3>Gestion des unités</h3>
        <p>
            <code>PlayerData</code> garde la trace de toutes les unités possédées grâce à leur UID.
            Pour chaque unité, elle stocke le niveau actuel et la forme active. Les unités peuvent aussi
            être équipées dans l'un des dix emplacements, qui définissent directement ce que le joueur
            peut déployer pendant un niveau.
        </p>
        <p>
            Certaines unités sont débloquées comme récompenses de niveau, mais ne sont pas utilisables tout de suite.
            Dans ce cas, l'unité est ajoutée à une liste « en attente de déblocage » : le joueur a découvert l'unité,
            mais doit encore l'acheter dans la boutique avant de pouvoir la déployer.
        </p>
        <p>
            On sépare ainsi proprement le fait de débloquer une unité par la progression et le fait de l'obtenir vraiment
            grâce à l'économie du jeu, sans ajouter de cas particuliers dans les systèmes d'unités ou de récompenses.
        </p>
        <h3>La monnaie</h3>
        <p>
            Le jeu utilise une seule monnaie : les coquillages.
            <code>PlayerData</code> gère tous les gains et toutes les dépenses de coquillages,
            pour que la logique de la monnaie reste centralisée et cohérente.
            Il est aussi facile d'ajouter des coûts pour des améliorations, des unités ou de futures fonctionnalités.
        </p>
        <h3>Suivi de la progression</h3>
        <p>
            La progression du joueur est suivie à travers les niveaux et les chapitres terminés.
            Quand un niveau est terminé, <code>PlayerData</code> le marque comme réussi
            et applique les récompenses définies dans le <code>StageData</code> correspondant.
        </p>
        <p>
            Les chapitres fonctionnent de la même façon : entrer dans un chapitre met à jour le chapitre en cours,
            et terminer tous les niveaux requis marque le chapitre comme terminé. Ces données servent ensuite à l'UI
            de la carte du monde pour savoir quel contenu est disponible.
        </p>
        <h3>Sauvegarde et chargement</h3>
        <p>
            Toutes les données du joueur sont sérialisées dans un fichier <code>player.json</code>.
            Le <code>DataLoader</code> charge ce fichier au lancement du jeu et
            le réécrit sur le disque à la fermeture.
        </p>
        <p>
            Le joueur garde ainsi sa progression, ses unités débloquées et sa monnaie, même après avoir quitté le jeu.
            Je n'ai volontairement ajouté aucune couche de chiffrement ou d'encodage : pour un petit projet personnel,
            la lisibilité et la simplicité comptaient plus que la protection des données.
        </p>
        <h3>Ce que ça change en pratique</h3>
        <p>
            Ajouter une fonctionnalité de progression revient en général à étendre <code>PlayerData</code>,
            sans toucher au code du gameplay ni du rendu.
        </p>`,

    "tech.ui": "Le système d'UI",
    "tech.uiText": `
        <p>
            Le système d'UI a été entièrement construit de zéro, avec un objectif principal : rester simple tout en étant
            assez flexible pour couvrir chaque écran du jeu. Même si les visuels sont assez minimalistes, je voulais
            un système facile à étendre, facile à réutiliser et rapide à prendre en main.
        </p>
        <h4>Architecture générale</h4>
        <p>
            Le système tourne autour d'un seul <code>UIManager</code>, qui possède et met à jour tous les éléments
            d'UI actifs. Son rôle :
        </p>
        <p>
            • Créer et détruire les layouts d'UI selon l'écran en cours<br>
            • Mettre à jour et afficher chaque élément d'UI<br>
            • Transmettre les événements d'entrée aux widgets concernés<br>
            • Faire le lien entre l'UI et les systèmes du jeu
        </p>
        <p>
            Chaque menu ou écran (fish tank, améliorations, menu d'équipement, HUD de combat, écrans de victoire et de défaite)
            est généré par une fonction <code>generate_...()</code> dédiée. Changer de menu revient simplement à vider
            les éléments actuels et à créer un nouveau layout.
        </p>
        <h4>La classe de base UIElement</h4>
        <p>
            Tous les widgets d'UI héritent d'une classe de base commune, <code>UIElement</code>. Elle définit
            le comportement partagé dont chaque widget a besoin :
        </p>
        <p>
            • Position et taille<br>
            • Visibilité<br>
            • Méthodes de mise à jour et d'affichage<br>
            • Gestion des entrées, facultative<br>
            • Affichage dans l'espace écran ou dans l'espace monde
        </p>
        <p>
            L'UIManager ne connaît donc aucun type de widget en particulier. Il se contente de mettre à jour, d'afficher
            et de transmettre les événements aux éléments actifs, quels qu'ils soient.
        </p>
        <h4>Des briques de widgets réutilisables</h4>
        <p>
            Pour éviter de réécrire sans cesse la même logique, j'ai créé un petit ensemble de types de widgets réutilisables,
            dérivés de <code>UIElement</code> :
        </p>
        <p>
            • <strong>UIButtonElement</strong> : gère l'interaction avec la souris et les callbacks de clic<br>
            • <strong>UITextElement</strong> : affiche des valeurs de texte dynamiques<br>
            • <strong>UITextureElement</strong> : affiche des images et des icônes
        </p>
        <p>
            Ces classes encapsulent les comportements courants, comme la détection de clic, le centrage du texte ou la mise
            à l'échelle des textures. Des widgets plus spécifiques peuvent ensuite être créés par composition ou par héritage,
            sans réimplémenter cette logique.
        </p>
        <p>
            Dans le prototype, une douzaine de widgets du jeu (emplacements d'équipement, curseurs d'amélioration,
            carte des chapitres, icônes de combat…) reposaient sur ces trois briques. La phase produit a fait passer
            l'UI à plus de 60 widgets sur la même base, avec un système de skin et du texte enrichi.
        </p>
        <p>
            Par exemple, créer un nouveau bouton ne demande jamais de réécrire la détection des entrées. Il suffit d'instancier
            un <code>UIButtonElement</code>, de configurer son apparence et de lui attacher un callback.
        </p>
        <h4>Gestion des entrées</h4>
        <p>
            L'UIManager transmet les événements d'entrée à tous les éléments d'UI actifs. Chaque widget décide si
            l'événement le concerne ou non.
        </p>
        <p>
            Le système d'entrées reste ainsi simple, sans règles de propagation complexes. Les widgets qui n'ont pas besoin
            d'interaction ignorent simplement les événements, tandis que les boutons et les éléments interactifs ne réagissent
            qu'aux entrées qui les concernent.
        </p>
        <h4>UI dans l'espace monde et dans l'espace écran</h4>
        <p>
            Le système gère à la fois l'UI dans l'espace écran (menus, HUD) et l'UI dans l'espace monde (des éléments attachés
            au monde du jeu, comme les indicateurs de points de vie des bases).
        </p>
        <p>
            Un simple drapeau sur chaque <code>UIElement</code> s'en charge. Au moment de l'affichage, l'UIManager
            passe de la caméra d'UI à la caméra du monde selon ce drapeau.
        </p>
        <h4>Pourquoi ce système a bien marché</h4>
        <p>
            Le résultat est un framework d'UI modulaire et efficace, agréable à utiliser tout au long du développement.
            Créer un nouveau menu revenait généralement à ajouter une seule fonction <code>generate_...()</code> et à assembler
            des widgets comme des briques.
        </p>
        <p>
            J'ai pu réutiliser exactement ce système pendant une game jam. En moins d'une heure, j'avais une UI entièrement
            fonctionnelle pour un nouveau projet SFML, ce qui a confirmé que sa conception n'était pas liée à ce jeu en particulier.
        </p>
        <p>
            Construire ce système d'UI de zéro m'a aidé à comprendre les compromis derrière les frameworks d'UI des moteurs,
            et m'a montré que pour de petits projets, une solution simple et bien structurée est souvent plus productive
            qu'une couche d'abstraction lourde.
        </p>`,

    "tech.debug": "Les outils de debug",
    "tech.debugText": `
        <p>
            Pour faciliter le développement et l'itération, j'ai intégré un petit ensemble d'outils de debug avec
            <strong>ImGui</strong>. Ces outils ne sont disponibles qu'en <strong>mode Debug</strong>
            et sont complètement désactivés dans les builds Release : le jeu se joue normalement,
            sans aucune interface de debug.
        </p>
        <p>
            Dans le prototype, le but n'était pas d'avoir un éditeur complet, mais un ensemble pratique d'utilitaires
            pour tester rapidement les systèmes de gameplay, sans modifier le code ni relancer le jeu.
            FishEditor est arrivé plus tard, pendant la phase produit.
        </p>
        <h4>Dans le prototype</h4>
        <p>L'interface de debug du prototype proposait :</p>
        <p>
            • Des informations de performance en temps réel (FPS, delta time)<br>
            • La mise en pause du jeu et l'avance image par image<br>
            • Le chargement rapide d'un niveau par son ID<br>
            • La modification en direct des données du joueur (par exemple, donner de la monnaie)<br>
            • L'apparition manuelle d'unités et d'ennemis, avec des paramètres réglables<br>
            • L'affichage des hitboxes
        </p>
        <p>
            Les outils d'apparition d'ennemis permettent de régler les multiplicateurs (points de vie et attaque),
            de forcer les couches, d'ignorer la limite d'ennemis et de faire apparaître des variantes boss.
            On peut ainsi mettre à l'épreuve des scénarios de combat instantanément.
        </p>
        <h4>Réservés au debug, par conception</h4>
        <p>
            Tout le système est placé derrière un flag de compilation (<code>DEBUG_MODE</code>).
            Le code de debug reste isolé de la logique de production, sans aucun coût à l'exécution
            ni risque de le voir apparaître dans le build final.
        </p>
        <h4>Pourquoi c'est important</h4>
        <p>
            Ces outils accélèrent énormément l'itération. On peut tester des fonctionnalités isolément,
            reproduire facilement des cas limites et évaluer des réglages d'équilibrage sans bidouilles dans le code
            ni logique temporaire. Pendant la phase produit, ces panneaux sont devenus l'inspecteur d'entités,
            le journal de combat et les overlays à l'écran montrés plus haut.
        </p>`,

    "tech.learned": "Ce que j'ai appris",
    "tech.learnedText": `
        <p>
            Ce projet m'a appris bien plus que la simple création d'un jeu.
            J'avais déjà travaillé sur des projets d'école assez ambitieux,
            mais c'était la première fois que je m'attaquais seul à un projet de cette ampleur.
            Concevoir, implémenter et maintenir chaque système moi-même
            m'a fait comprendre beaucoup mieux comment s'assemble une base de code C++ complète.
        </p>
        <p>
            L'une des plus grandes leçons concerne l'architecture de projet.
            J'ai appris à quel point des responsabilités claires, des systèmes modulaires
            et des choix de conception cohérents comptent quand une base de code commence à grandir.
            Beaucoup des problèmes que j'ai rencontrés n'étaient pas des problèmes de gameplay, mais de structure,
            et les résoudre m'a poussé à repenser l'organisation de mon code.
        </p>
        <p>
            J'ai aussi appris à stocker et à gérer correctement les données d'un jeu.
            Utiliser des fichiers JSON pour les unités, les niveaux et la progression du joueur m'a aidé à séparer
            les données de la logique, et a rendu l'itération beaucoup plus rapide et plus propre.
            Cette approche a complètement changé ma façon de penser l'évolutivité et la maintenabilité.
        </p>
        <p>
            Côté C++, ce projet a été un excellent terrain d'entraînement.
            Travailler avec les smart pointers, les règles d'ownership et les frontières entre systèmes
            m'a rendu beaucoup plus attentif à la gestion de la mémoire et aux compromis de conception.
            Je sens clairement une différence de maturité technique entre le début
            et la fin du projet.
        </p>
        <p>
            La deuxième phase m'a appris autre chose : travailler avec l'IA sur une vraie base de code.
            Comme le prototype avait déjà une architecture claire, j'ai pu donner à l'IA une structure à suivre,
            relire ce qu'elle écrivait, et garder le jeu cohérent à mesure qu'il grandissait.
        </p>
        <p>
            Le code n'est pas parfait, et il n'a jamais été censé l'être.
            Ce qui compte le plus, c'est qu'il représente une vraie expérience d'apprentissage
            et une base solide pour mes futurs projets.
            Je suis sincèrement fier du résultat, et je me sens prêt à relever
            des défis plus ambitieux.
        </p>`,
};
