// French text of the Unity page (projects/project-unity.html). Keys match the data-i18n attributes; js/site.js puts them in.
window.I18N_FR = {
    "title": "Unity | Najim Bakkali",
    "meta": "Les prototypes Unity de Najim Bakkali, réalisés pendant un stage : Hack 'n Escape, un jeu d'infiltration avec un monstre qui voit et entend le joueur, et Untitled Pachinko Game.",

    // ---------- header ----------
    "pill": "Stage · solo",
    "h1": "Mes projets Unity",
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
    "s.roles": "Programmation gameplay<br>Conception des systèmes",

    // ---------- overview ----------
    "o.h2": "Présentation",
    "o.text": `
        <p>
            J'ai fait ces jeux pendant un stage de deux mois chez Learn Dev 3D, de mai à juillet 2025.
            Le but était d'apprendre les bases d'Unity et de créer mes premiers jeux pour mon portfolio.
            Ce sont donc de petits prototypes, chacun avec quelque chose de précis à apprendre, et pas des jeux complets.
        </p>
        <p>
            J'en ai fait quatre, tout seul, dans cet ordre : un jeu de pachinko, un jeu de jardinage, un jeu d'infiltration
            et un jeu de photographie. À chaque projet, j'ai découvert de nouvelles choses sur Unity
            et je suis devenu plus à l'aise avec le moteur et ses outils.
        </p>
        <p>
            <em>Untitled Pachinko Game</em> est mon tout premier projet Unity. Il m'a permis de découvrir la 3D,
            la création de scènes, les animations, les particules et les interactions simples.
        </p>
        <p>
            <em>Hack ’n Escape</em> est un petit jeu d'infiltration. Cette fois, je me suis concentré sur le gameplay
            et sur l'IA du monstre : ses différents états, la façon dont il détecte le joueur,
            et comment faire comprendre au joueur qu'il est repéré.
        </p>
        <p>
            Ce sont de petits projets, mais ils m'ont beaucoup appris.
            J'explique mes choix plus en détail dans la partie Détails techniques, plus bas.
        </p>`,
    "goals.h2": "Objectifs du projet",
    "goals.list": `
        <li>Apprendre les bases d'Unity.</li>
        <li>Faire des prototypes jouables en peu de temps.</li>
        <li>Essayer différents genres de jeux.</li>
        <li>Publier mes premiers jeux sur itch.io pour créer mon portfolio.</li>`,
    "links.h2": "Liens",
    "links.pachinko": "Untitled Pachinko Game sur itch.io",
    "links.hack": "Hack 'n Escape sur itch.io",

    // ---------- videos ----------
    "videos.h2": "Vidéos de gameplay",
    "videos.pachinko": "Vidéo de gameplay d'Untitled Pachinko Game",
    "videos.hack": "Vidéo de gameplay de Hack 'n Escape",

    // ---------- technical ----------
    "tech.h2": "Détails techniques",
    "tech.structure": "L'organisation des projets",
    "tech.structureText": `
        <p>
            Même si ce sont de petits prototypes, j'ai essayé de garder un code clair,
            avec des scripts qui ne dépendent pas trop les uns des autres.
        </p>
        <p>
            Le gameplay est divisé en petits systèmes indépendants. La plupart sont des prefabs, rangés dans leurs propres dossiers.
        </p>
        <p>
            Par exemple, les deux projets ont un <code>ScoreManager</code>, mais il ne sert pas à la même chose :
        </p>
        <ul>
            <li>dans le jeu de pachinko, il gère le score du joueur ;</li>
            <li>dans Hack ’n Escape, il compte les ordinateurs piratés pour ouvrir la porte finale.</li>
        </ul>
        <p>
            Comme chaque système a un rôle précis, les prefabs restent simples et le projet est plus facile à modifier.
        </p>`,
    "tech.input": "Les contrôles",
    "tech.inputText": `
        <p>
            Pour les contrôles, j'ai utilisé le nouvel Input System d'Unity plutôt que l'ancien Input Manager.
        </p>
        <p>Il permet :</p>
        <ul>
            <li>de définir des actions sans dépendre d'un clavier ou d'une manette en particulier ;</li>
            <li>de gérer facilement plusieurs configurations de touches.</li>
        </ul>
        <p>
            On peut donc changer les contrôles sans toucher au code du gameplay,
            et c'est le système recommandé aujourd'hui sous Unity.
        </p>`,
    "tech.anim": "Les animations et les particules",
    "tech.animText": `
        <p>
            J'ai beaucoup utilisé les animations dans les deux projets, surtout pour que le joueur comprenne bien ce qui se passe.
        </p>
        <p>
            Dans le jeu de pachinko, elles servent à déplacer les obstacles. Le joueur ne peut donc pas refaire
            exactement la même chose à chaque fois, ce qui rend un jeu très simple un peu plus imprévisible.
        </p>
        <p>J'ai aussi utilisé le Particle System pour récompenser le joueur :</p>
        <ul>
            <li>des confettis apparaissent quand une bille tombe dans la case du milieu ;</li>
            <li>un son se joue en même temps, pour qu'on comprenne tout de suite qu'on a marqué.</li>
        </ul>
        <p>
            Ce sont de petits détails, mais le jeu est beaucoup plus agréable avec.
        </p>`,
    "tech.ai": "L'IA du monstre (Hack ’n Escape)",
    "tech.aiText": `
        <p>
            Hack ’n Escape est le plus technique de mes projets Unity.
        </p>
        <p>
            Le comportement du monstre repose sur une machine à états. Je voulais qu'elle soit simple, mais facile à compléter.
            Chaque état a les trois mêmes fonctions :
        </p>
        <ul>
            <li><code>enter()</code></li>
            <li><code>perform()</code></li>
            <li><code>exit()</code></li>
        </ul>
        <p>
            Ça a tellement bien marché que j'ai repris la même idée plus tard dans Fish Fighters,
            en l'adaptant au C++.
        </p>
        <h3>Se déplacer et voir le joueur</h3>
        <p>Le monstre utilise :</p>
        <ul>
            <li>le NavMesh pour se déplacer et trouver son chemin ;</li>
            <li>des raycasts et un cône de vision pour voir le joueur.</li>
        </ul>
        <p>
            Quand il voit le joueur, il se met à le poursuivre. S'il le perd de vue, il n'abandonne pas tout de suite :
            il va jusqu'au dernier endroit où il l'a vu, fouille un peu la zone, puis reprend sa patrouille.
        </p>
        <p>
            Le monstre paraît donc plus crédible et plus « intelligent », sans algorithme compliqué.
        </p>
        <h3>Entendre le joueur</h3>
        <p>
            Le monstre réagit aussi au bruit. Quand le joueur ouvre une grande porte, le monstre l'entend,
            passe en état d'alerte et va voir d'où vient le son.
        </p>
        <p>
            Je me suis inspiré d'un
            <a href="https://www.youtube.com/watch?v=UuHNmVPDauc" target="_blank" rel="noopener noreferrer">algorithme d'IA</a>
            que j'avais déjà programmé pour un projet d'école. J'ai pu passer de la théorie à la pratique sous Unity.
        </p>`,
    "tech.audio": "Le son et l'ambiance",
    "tech.audioText": `
        <p>
            Le son est très important dans Hack ’n Escape.
        </p>
        <p>Quand le monstre repère le joueur :</p>
        <ul>
            <li>il pousse un grand cri ;</li>
            <li>une musique stressante se lance ;</li>
            <li>on entend un battement de cœur, de plus en plus fort quand le monstre se rapproche.</li>
        </ul>
        <p>
            Le gameplay est assez simple, mais avec ces sons, le jeu devient vraiment stressant.
        </p>
        <p>
            Dans le jeu de pachinko, le son est géré par un système à part. J'ai donc pu ajouter facilement
            un menu pour régler le volume, sans modifier le gameplay.
        </p>`,
    "tech.flow": "Recommencer une partie",
    "tech.flowText": `
        <p>
            J'ai fait attention à ce que les deux jeux se relancent correctement après une victoire ou une défaite,
            pour que le joueur puisse rejouer autant qu'il veut sans fermer le jeu.
        </p>
        <p>À chaque nouvelle partie, je réinitialise :</p>
        <ul>
            <li>le score et la progression ;</li>
            <li>l'état des ennemis ;</li>
            <li>la position du joueur et ses contrôles.</li>
        </ul>
        <p>
            Le joueur ne reste donc jamais bloqué, et les prototypes donnent l'impression d'être mieux finis.
        </p>`,
    "tech.scope": "Le temps passé",
    "tech.scopeText": `
        <p>Je n'ai pas passé le même temps sur les deux projets :</p>
        <ul>
            <li>Untitled Pachinko Game m'a pris moins d'une semaine ;</li>
            <li>Hack ’n Escape m'a pris environ deux semaines, car ses systèmes sont plus complexes.</li>
        </ul>
        <p>
            J'ai aussi fait deux autres prototypes pendant ce stage, un jeu de jardinage et un jeu de photographie,
            mais ils ne sont pas assez avancés pour que je les présente ici.
        </p>`,
    "tech.learned": "Ce que j'ai appris",
    "tech.learnedText": `
        <p>Ces projets m'ont donné de bonnes bases sur Unity. J'ai appris à :</p>
        <ul>
            <li>organiser un projet pour qu'il reste clair quand il grandit ;</li>
            <li>créer des systèmes de gameplay simples mais efficaces ;</li>
            <li>utiliser les outils d'Unity (Input System, NavMesh, animations, particules) ;</li>
            <li>rendre un jeu plus agréable grâce au son et aux effets visuels.</li>
        </ul>
        <p>
            J'ai aussi beaucoup appris sur le game design. J'ai surtout aimé chercher le bon équilibre entre un jeu simple
            et un jeu soigné, et voir à quel point de petits détails peuvent changer l'expérience du joueur.
        </p>`,
};
