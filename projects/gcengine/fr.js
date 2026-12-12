// French text of the GCEngine page. Keys match the data-i18n attributes of index.html; ../../js/site.js puts them in.
window.I18N_FR = {
    "title": "GCEngine | Najim Bakkali",
    "meta": "GCEngine, un moteur de jeu 3D en C++ réalisé à cinq pour l'école. Najim Bakkali s'est occupé de l'audio, de la physique avec une camarade, et de la bibliothèque de maths.",

    // ---------- header ----------
    "icon": "Icône de GCEngine : une tour de blocs et une sphère dorée sur la grille de l'éditeur",
    "pill": "Projet d'école · équipe de 5",
    "subtitle": "Un moteur de jeu 3D en C++ avec un rendu Vulkan, réalisé à cinq pour l'école",
    "v.audio": "Démo du son 3D dans l'éditeur de GCEngine : une sphère dorée joue de la musique, et le son change selon la position de la caméra",
    "v.physics": "Tests de physique : une balle dévale une pente et percute une pyramide de caisses, puis des caisses qui portent un modèle de chat",
    "i.editor": "L'éditeur de GCEngine : l'arborescence de la scène, la vue avec un modèle de chat texturé, une tête de singe, des caisses, un cône et la sphère sonore dorée, les panneaux audio et réglages",
    "i.physics": "L'éditeur de GCEngine pendant un test de physique : le modèle du chat sur trois caisses, une rampe devant",
    "prev": "Précédent",
    "next": "Suivant",
    "t.audio": "Vidéo du son 3D",
    "t.physics": "Vidéo de la physique",
    "t.editor": "Capture de l'éditeur",
    "t.physicsShot": "Capture d'un test de physique",
    "caption": "Images prises dans l'éditeur. Mettez un casque pour la démo du son 3D. Le modèle du chat et le morceau de jazz sont des assets gratuits, on ne les a pas créés.",

    // ---------- sidebar ----------
    "s.platform": "Plateforme",
    "s.windows": "PC Windows",
    "s.engine": "Moteur",
    "s.own": "Notre propre moteur",
    "s.vulkan": "Rendu Vulkan",
    "s.libraries": "Bibliothèques",
    "s.tools": "Outils",
    "s.duration": "Durée",
    "s.durationText": "2 mois<br><span class=\"dim\">févr. – mars 2026</span>",
    "s.team": "Équipe",
    "s.teamText": "5<br><span class=\"dim\">projet d'école de 2e année</span>",
    "s.role": "Mon rôle",
    "s.roles": "<li>Programmation audio</li><li>Physique (à deux)</li><li>Tests unitaires</li><li>Bibliothèque de maths</li>",

    // ---------- overview ----------
    "o.h2": "Présentation",
    "o.p1": `GCEngine est un projet d'école de deuxième année. Le but était de comprendre comment fonctionne un moteur de jeu,
        en créant le nôtre à partir de zéro. C'est un moteur 3D modulaire : le rendu Vulkan est isolé derrière une
        interface, et l'éditeur est séparé du reste du moteur. Avant de commencer à coder, on a rédigé tous les cinq
        un document de conception technique.`,
    "o.p2": `On s'est réparti le travail par module. Dylan s'est occupé du rendu Vulkan, de l'éditeur et de l'API de scripting,
        Léo de l'ECS, de la sérialisation et de l'interface de l'éditeur, Clément du scripting et de la caméra,
        et Morgane et moi de la physique. De mon côté, j'ai aussi fait l'audio et la bibliothèque de maths.`,
    "o.p3": "Sur ce projet, j'ai écrit mon code moi-même, en utilisant très peu l'IA.",
    "goals.h2": "Objectifs du projet",
    "goals.list": `
        <li>Comprendre comment on fait un moteur de jeu, du rendu jusqu'à l'audio.</li>
        <li>Isoler les bibliothèques externes (Jolt, miniaudio) derrière nos propres interfaces.</li>
        <li>Écrire un mixeur audio en temps réel.</li>
        <li>Vérifier le code du moteur avec des tests unitaires.</li>
        <li>Travailler à cinq sur le même code C++, avec Git et une documentation.</li>`,
    "links.h2": "Liens",
    "links.github": "GCEngine sur GitHub",
    "links.docs": "Documentation du moteur",
    "links.note": "C'est le dépôt de notre équipe. La documentation est générée avec Doxygen.",

    // ---------- my part ----------
    "part.h2": "Ce que j'ai fait",
    "part.lead": "Voici les quatre parties du moteur sur lesquelles j'ai travaillé. Je les explique plus en détail en bas de la page.",
    "part.audio": "Audio",
    "part.audioText": "J'ai conçu et écrit seul le module audio, avec mon propre mixeur et du son 3D. La bibliothèque miniaudio sert seulement à lire les fichiers et à communiquer avec la carte son.",
    "part.physics": "Physique, avec Morgane",
    "part.physicsText": "La physique du moteur utilise Jolt Physics. On l'a conçue à deux, pour que le reste du moteur n'ait jamais besoin d'utiliser Jolt directement.",
    "part.tests": "Tests unitaires",
    "part.testsText": "J'ai ajouté GoogleTest au projet et écrit les 24 tests de la physique : les corps, les formes, les raycasts et la stabilité.",
    "part.math": "Bibliothèque de maths",
    "part.mathText": "Des vecteurs, des matrices et des quaternions, écrits avec un camarade de classe. Dans GCEngine, ils remplacent ceux de Jolt.",

    // ---------- technical ----------
    "tech.h2": "Détails techniques",
    "tech.mixer": "Le mixeur audio",
    "tech.mixerText": `
        <p>
            miniaudio propose déjà un système complet qui gère le son 3D, mais j'ai préféré écrire mon propre mixeur.
            Le but du projet était de comprendre comment fonctionne un moteur, et ça me permettait aussi de l'adapter
            au nôtre. miniaudio sert seulement à lire les fichiers et à communiquer avec la carte son.
        </p>
        <div class="layers">
            <div class="layer"><b>Sources sonores</b><span>côté gameplay : quel son est joué, et à quel endroit</span></div>
            <div class="layer"><b>Voix</b><span>les sons que le mixeur est en train de jouer</span></div>
            <div class="layer core"><b>Mixeur</b><span>additionne les voix : volume, pitch, distance, gauche / droite, saturation</span></div>
            <div class="layer"><b>miniaudio</b><span>lit les fichiers et communique avec la carte son</span></div>
        </div>
        <ul>
            <li>Les sources sonores, utilisées par le gameplay, sont séparées des voix, utilisées par le mixeur.</li>
            <li>Le mixeur additionne les voix en appliquant le volume et le pitch (avec une interpolation linéaire entre les échantillons), et limite le résultat pour éviter qu'il dépasse le maximum.</li>
            <li>Pour le son 3D, le volume baisse quand on s'éloigne de la source, entre une distance minimale et une distance maximale,
                et le son est réparti entre la gauche et la droite. On peut l'entendre dans la première vidéo, en haut de la page.</li>
        </ul>`,
    "tech.jolt": "La physique avec Jolt",
    "tech.joltText": `
        <p>
            Morgane et moi avons développé ensemble la physique du moteur, avec Jolt Physics.
            On a passé beaucoup de temps à réfléchir à l'interface, pour que le reste du moteur n'ait jamais besoin
            d'utiliser Jolt directement. Morgane a commencé par les corps, le monde physique et leur synchronisation
            avec les transforms. Ensuite, j'ai ajouté :
        </p>
        <ul>
            <li>les formes redimensionnées, avec un cache pour ne pas créer plusieurs fois la même forme ;</li>
            <li>les raycasts, qui renvoient le point touché, la normale et la distance ;</li>
            <li>les triggers, avec un contact listener ;</li>
            <li>un manager pour chaque type de composant physique ;</li>
            <li>la documentation Doxygen du module.</li>
        </ul>`,
    "tech.tests": "Les 24 tests de la physique",
    "tech.testsText": `
        <p>
            J'ai ajouté GoogleTest au projet et écrit les 24 tests de la physique. Ils vérifient les corps statiques et
            dynamiques, leur destruction, les formes, la stabilité avec beaucoup de corps, et la synchronisation entre la
            physique et les transforms. Douze d'entre eux testent les raycasts : un rayon qui ne touche rien, la normale,
            la distance maximale, l'objet le plus proche, un rayon qui part de l'intérieur d'une forme, un objet
            redimensionné, un corps détruit, etc.
        </p>`,
    "tech.math": "La bibliothèque de maths, un an plus tard",
    "tech.mathText": `
        <p>
            Le moteur utilise une bibliothèque de maths que j'avais écrite avec un camarade pour un projet d'école précédent.
            Elle contient des vecteurs, des matrices et des quaternions, documentés avec Doxygen. Dans GCEngine, elle
            remplace les types de Jolt, avec des fonctions pour convertir de l'un à l'autre.
        </p>
        <p>
            En troisième année (sept. – oct. 2026), on a repris cette bibliothèque tous les deux pour un autre projet d'école.
            On a relu tout le code et corrigé cinq bugs dans les matrices 4×4, avec des tests pour éviter qu'ils reviennent.
            Ensuite, on a ajouté des fonctions SIMD (SSE) qui traitent beaucoup de vecteurs d'un coup, écrit une fonction
            en assembleur x64, et comparé deux façons de ranger les données en mémoire (tableau de structures et
            structure de tableaux). On a tout mesuré avec des benchmarks et un profileur CPU.
        </p>`,
};
