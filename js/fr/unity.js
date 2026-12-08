// French text of the Unity page (projects/project-unity.html). Keys match the data-i18n attributes; js/site.js puts them in.
window.I18N_FR = {
    "title": "Unity | Najim Bakkali",
    "meta": "Les prototypes Unity de Najim Bakkali, réalisés pendant un stage : Hack 'n Escape, un jeu d'infiltration avec un monstre piloté par une machine à états, et Untitled Pachinko Game.",

    // ---------- header ----------
    "pill": "Stage · solo",
    "h1": "Projets Unity",
    "alt.hack": "Capture d'écran de Hack 'n Escape",
    "alt.pachinko": "Capture d'écran d'Untitled Pachinko Game",

    // ---------- sidebar ----------
    "s.platform": "Plateforme",
    "s.windows": "PC Windows",
    "s.engine": "Moteur",
    "s.tools": "Outils",
    "s.duration": "Durée",
    "s.durationText": "Pachinko : moins d'une semaine<br>Hack 'n Escape : environ 2 semaines<br><span class=\"dim\">stage chez Learn Dev 3D, mai – juillet 2025</span>",
    "s.team": "Équipe",
    "s.role": "Mon rôle",
    "s.roles": "Gameplay Programmer<br>Systems Designer",

    // ---------- overview ----------
    "o.h2": "Présentation",
    "o.text": `
        <p>
            Pendant un stage Unity de deux mois chez Learn Dev 3D (mai – juillet 2025), j'ai travaillé sur plusieurs projets
            pour apprendre les bases du moteur tout en construisant mon premier portfolio de jeux.
            Chaque projet était pensé comme un court prototype avec un objectif d'apprentissage précis,
            plutôt que comme un jeu entièrement fini.
        </p>
        <p>
            Au fil du stage, j'ai développé seul quatre prototypes, dans cet ordre :
            un jeu de Pachinko, un jeu de jardinage, un jeu d'infiltration et un jeu de photographie.
            Chaque projet m'a fait découvrir de nouvelles notions d'Unity et m'a aidé à prendre peu à peu en main
            le moteur, sa façon de travailler et ses outils.
        </p>
        <p>
            <em>Untitled Pachinko Game</em> était mon tout premier projet Unity. Son but principal était de me familiariser
            avec les outils 3D d'Unity, les animations de base et les systèmes de particules.
            Il m'a servi d'introduction à la construction de scènes, aux interactions simples et au feedback visuel.
        </p>
        <p>
            <em>Hack ’n Escape</em> est un petit prototype d'infiltration où je me suis concentré sur la logique de gameplay
            et le comportement de l'IA. Ce projet m'a appris à mettre en place des états d'ennemi simples, une logique
            de détection et du feedback pour le joueur avec le système de scripts d'Unity.
        </p>
        <p>
            Ces projets sont modestes, mais ils représentent une étape d'apprentissage importante.
            Les choix techniques et de design sont expliqués plus en détail dans la section Détails techniques, plus bas.
        </p>`,
    "goals.h2": "Objectifs du projet",
    "goals.list": `
        <li>Apprendre les notions de base et la façon de travailler d'Unity.</li>
        <li>Produire des prototypes jouables en un temps limité.</li>
        <li>Expérimenter différents genres et systèmes de gameplay.</li>
        <li>Construire mon premier portfolio de jeux en publiant mes projets sur itch.io.</li>`,
    "links.h2": "Liens",
    "links.pachinko": "Untitled Pachinko Game sur itch.io",
    "links.hack": "Hack 'n Escape sur itch.io",

    // ---------- videos ----------
    "videos.h2": "Vidéos de gameplay",
    "videos.pachinko": "Vidéo de gameplay d'Untitled Pachinko Game",
    "videos.hack": "Vidéo de gameplay de Hack 'n Escape",

    // ---------- technical ----------
    "tech.h2": "Détails techniques",
    "tech.structure": "Structure du projet et systèmes modulaires",
    "tech.structureText": `
        <p>
            Les deux projets Unity ont été construits avec un vrai souci de clarté et de modularité.
            Même s'il s'agit de petits prototypes, j'ai fait l'effort de séparer les responsabilités
            et d'éviter les scripts trop dépendants les uns des autres.
        </p>
        <p>
            La logique de gameplay est organisée en petits systèmes autonomes, généralement sous forme
            de prefabs rangés dans des dossiers dédiés.
        </p>
        <p>
            Par exemple, j'ai mis en place un système <code>ScoreManager</code> dans les deux projets, mais avec des rôles différents :
        </p>
        <ul>
            <li>dans le jeu de Pachinko, il gère le score du joueur ;</li>
            <li>dans Hack ’n Escape, il compte le nombre d'ordinateurs piratés pour déverrouiller la porte finale.</li>
        </ul>
        <p>
            Organiser la logique de cette façon me permet de garder une architecture claire et d'éviter des prefabs trop complexes.
            Chaque système a un rôle précis, ce qui rend le projet plus facile à maintenir et à faire évoluer.
        </p>`,
    "tech.input": "Le système d'entrées",
    "tech.inputText": `
        <p>
            Pour les contrôles du joueur, j'ai utilisé uniquement le nouvel Input System d'Unity, plutôt que l'ancien Input Manager.
        </p>
        <p>Cela m'a permis :</p>
        <ul>
            <li>de définir des actions indépendamment des périphériques d'entrée ;</li>
            <li>de gérer facilement plusieurs schémas de contrôle.</li>
        </ul>
        <p>
            Avec le nouvel Input System, il est beaucoup plus simple d'adapter les contrôles sans toucher au code de gameplay,
            et il correspond mieux à la façon de travailler actuelle sous Unity.
        </p>`,
    "tech.anim": "Animations et particules",
    "tech.animText": `
        <p>
            Le système d'animation d'Unity a joué un rôle important dans les deux projets, surtout pour la lisibilité et le feedback.
        </p>
        <p>
            Dans le jeu de Pachinko, les animations servent à déplacer les obstacles.
            Le joueur ne peut donc pas répéter la même action à chaque fois, ce qui ajoute
            une part d'imprévu à une mécanique par ailleurs très simple.
        </p>
        <p>J'ai aussi utilisé le Particle System d'Unity pour mettre en valeur les réussites :</p>
        <ul>
            <li>des confettis apparaissent quand le joueur marque en faisant tomber une bille dans le compartiment central ;</li>
            <li>ces effets visuels sont accompagnés d'effets sonores, pour que la réussite soit immédiatement lisible et satisfaisante.</li>
        </ul>
        <p>
            Même si les mécaniques sont simples, ces retours améliorent nettement le ressenti général du jeu.
        </p>`,
    "tech.ai": "IA et machine à états (Hack ’n Escape)",
    "tech.aiText": `
        <p>
            Hack ’n Escape était mon prototype centré sur l'infiltration, et le projet Unity le plus poussé techniquement.
        </p>
        <p>
            Le comportement de l'ennemi repose sur une machine à états modulaire, pensée pour rester simple tout en étant flexible.
            Chaque état suit un cycle de vie clair :
        </p>
        <ul>
            <li><code>enter()</code></li>
            <li><code>perform()</code></li>
            <li><code>exit()</code></li>
        </ul>
        <p>
            Cette approche a si bien marché que je l'ai ensuite reprise et étendue dans mon projet C++,
            Fish Fighters, en l'adaptant à un autre contexte technique.
        </p>
        <h3>Navigation et perception</h3>
        <p>Le monstre utilise :</p>
        <ul>
            <li>le NavMesh pour la navigation et la recherche de chemin ;</li>
            <li>des raycasts combinés à un cône de vision pour détecter le joueur.</li>
        </ul>
        <p>
            Quand le joueur entre dans son champ de vision, le monstre passe en état de poursuite.
            Si le joueur sort de son champ de vision, il n'abandonne pas tout de suite :
            il se rend à la dernière position connue du joueur, fouille la zone un court instant,
            et seulement ensuite reprend sa patrouille.
        </p>
        <p>
            Ce comportement donne un ennemi plus crédible et plus « intelligent », sans algorithmes complexes.
        </p>
        <h3>Écoute et état d'alerte</h3>
        <p>
            Le monstre réagit aussi aux sons.
            Ouvrir les grandes portes fait du bruit et l'attire : il passe alors en état d'alerte
            et se dirige vers la source du son.
        </p>
        <p>
            Cette logique s'inspire d'un
            <a href="https://www.youtube.com/watch?v=UuHNmVPDauc" target="_blank" rel="noopener noreferrer">algorithme d'IA</a>
            que j'avais implémenté pour un projet d'école, ce qui m'a aidé à passer de notions théoriques
            à une implémentation concrète sous Unity.
        </p>`,
    "tech.audio": "Audio et ambiance",
    "tech.audioText": `
        <p>
            Le son est beaucoup utilisé pour renforcer les états du jeu, surtout dans Hack ’n Escape.
        </p>
        <p>Quand le monstre détecte le joueur :</p>
        <ul>
            <li>il pousse un grand cri ;</li>
            <li>une musique intense se lance ;</li>
            <li>un battement de cœur devient de plus en plus fort à mesure que le monstre se rapproche.</li>
        </ul>
        <p>
            Ces couches sonores créent une vraie tension, alors que les systèmes de gameplay
            eux-mêmes restent assez simples.
        </p>
        <p>
            Dans le jeu de Pachinko, l'audio passe par un système de son séparé, ce qui a permis d'ajouter facilement
            un menu de réglages pour ajuster le volume, sans modifier la logique de gameplay.
        </p>`,
    "tech.flow": "Déroulement du jeu et réinitialisation",
    "tech.flowText": `
        <p>
            J'ai fait particulièrement attention à ce que les deux jeux se réinitialisent correctement après une victoire ou une défaite.
            Tous les systèmes concernés sont remis à zéro, pour que le joueur puisse rejouer autant qu'il veut sans relancer
            l'application.
        </p>
        <p>Cela comprend la réinitialisation :</p>
        <ul>
            <li>des scores et de la progression ;</li>
            <li>des états des ennemis ;</li>
            <li>de la position du joueur et de l'état de ses contrôles.</li>
        </ul>
        <p>
            Ce soin apporté au déroulement du jeu a évité les blocages (soft locks) et donne aux prototypes
            un aspect plus complet et plus fini.
        </p>`,
    "tech.scope": "Ampleur et contexte de production",
    "tech.scopeText": `
        <p>Les deux projets Unity présentés ont été développés avec des contraintes de temps différentes :</p>
        <ul>
            <li>Untitled Pachinko Game a été terminé en moins d'une semaine ;</li>
            <li>Hack ’n Escape a pris environ deux semaines, avec des systèmes plus complexes.</li>
        </ul>
        <p>
            Les deux projets ont été développés seul pendant un stage de deux mois, avec pour objectif principal
            d'apprendre les bases d'Unity tout en construisant un portfolio présentable.
        </p>
        <p>
            Deux autres prototypes (un jeu de jardinage et un jeu de photographie) ont aussi été créés pendant cette période,
            mais sont restés à un stade précoce et ne sont pas présentés ici.
        </p>`,
    "tech.learned": "Ce que j'ai appris avec Unity",
    "tech.learnedText": `
        <p>Ces projets m'ont donné une base solide en développement sous Unity :</p>
        <ul>
            <li>structurer un projet pour qu'il reste clair et évolutif ;</li>
            <li>concevoir des systèmes de gameplay simples mais efficaces ;</li>
            <li>utiliser à bon escient les outils d'Unity (Input System, NavMesh, animation, particules) ;</li>
            <li>comprendre comment le feedback, le son et le game feel influencent l'expérience du joueur.</li>
        </ul>
        <p>
            Au-delà de la technique, ces projets m'ont beaucoup appris sur le game design et l'itération.
            J'ai particulièrement aimé chercher l'équilibre entre simplicité et finition, et découvrir à quel point
            de petits détails peuvent changer la perception du joueur.
        </p>
        <p>
            Au final, ces projets Unity ont été une expérience d'apprentissage très enrichissante, et ont joué
            un rôle important dans le développement de mes compétences techniques comme de mon portfolio.
        </p>`,
};
