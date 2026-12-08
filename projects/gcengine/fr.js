// French text of the GCEngine page. Keys match the data-i18n attributes of index.html; ../../js/site.js puts them in.
window.I18N_FR = {
    "title": "GCEngine | Najim Bakkali",
    "meta": "GCEngine, un moteur de jeu 3D en C++ créé en équipe de cinq : Najim Bakkali a écrit son module audio et son mixeur, et co-développé la couche physique et ses tests.",

    // ---------- header ----------
    "icon": "Icône de GCEngine : une tour de blocs et une sphère dorée sur la grille de l'éditeur",
    "pill": "Projet d'école · équipe de 5",
    "subtitle": "Un moteur de jeu 3D en C++ avec un rendu Vulkan, créé en équipe de cinq",
    "v.audio": "Démo de son 3D dans l'éditeur de GCEngine : une sphère dorée joue de la musique, et le volume et l'équilibre gauche / droite suivent la caméra",
    "v.physics": "Tests de physique : une balle dévale une pente jusqu'à une pyramide de caisses, puis jusqu'à des caisses qui soutiennent un modèle de chat",
    "i.editor": "L'éditeur de GCEngine : l'arborescence de la scène, la vue avec un modèle de chat texturé, une tête de singe, des caisses, un cône et la sphère sonore dorée, les panneaux audio et réglages",
    "i.physics": "L'éditeur de GCEngine pendant un test de physique : le modèle du chat sur trois caisses, une rampe devant",
    "prev": "Précédent",
    "next": "Suivant",
    "t.audio": "Vidéo du son 3D",
    "t.physics": "Vidéo de la physique",
    "t.editor": "Capture de l'éditeur",
    "t.physicsShot": "Capture d'un test de physique",
    "caption": "Capturé dans l'éditeur. Mettez un casque pour la démo sonore. Le modèle du chat et le morceau de jazz sont des assets gratuits, pas les nôtres.",

    // ---------- sidebar ----------
    "s.platform": "Plateforme",
    "s.windows": "PC Windows",
    "s.engine": "Moteur",
    "s.own": "Le nôtre",
    "s.vulkan": "Rendu Vulkan",
    "s.libraries": "Bibliothèques",
    "s.tools": "Outils",
    "s.duration": "Durée",
    "s.durationText": "2 mois<br><span class=\"dim\">févr. – mars 2026</span>",
    "s.team": "Équipe",
    "s.teamText": "5<br><span class=\"dim\">projet d'école de 2e année</span>",
    "s.role": "Mon rôle",
    "s.roles": "<li>Programmeur audio</li><li>Physique (co-développeur)</li><li>Tests unitaires</li><li>Bibliothèque mathématique</li>",

    // ---------- overview ----------
    "o.h2": "Présentation",
    "o.p1": `GCEngine était un projet d'école de deuxième année. Le but : comprendre comment fonctionne un
        moteur de jeu en en construisant un de zéro. Un moteur 3D modulaire, avec un rendu Vulkan caché derrière
        sa propre interface de rendu, et un éditeur séparé du runtime. Avant d'écrire la moindre ligne de code,
        nous avons rédigé à cinq le document de conception technique.`,
    "o.p2": `Le travail était réparti par module. Dylan s'occupait du rendu Vulkan, de l'éditeur et de l'API
        de scripting, Léo de l'ECS, de la sérialisation et de l'interface de l'éditeur, Clément du scripting et
        de la caméra, et Morgane et moi de la physique. J'ai aussi pris en charge l'audio et la bibliothèque mathématique.`,
    "o.p3": "Sur ce projet, j'ai écrit mon code moi-même, avec très peu d'aide de l'IA.",
    "goals.h2": "Objectifs du projet",
    "goals.list": `
        <li>Comprendre comment se construit un moteur de jeu, du rendu à l'audio.</li>
        <li>Cacher les bibliothèques tierces (Jolt, miniaudio) derrière nos propres interfaces.</li>
        <li>Écrire un mixeur audio temps réel.</li>
        <li>Tester le code du moteur avec des tests unitaires.</li>
        <li>Travailler à cinq sur une même base de code C++, avec Git et du code documenté.</li>`,
    "links.h2": "Liens",
    "links.github": "GCEngine sur GitHub",
    "links.docs": "Documentation du moteur",
    "links.note": "Le dépôt de notre équipe. La documentation est générée avec Doxygen.",

    // ---------- my part ----------
    "part.h2": "Ma contribution",
    "part.lead": "Les quatre parties du moteur sur lesquelles j'ai travaillé. Le détail est dans la section Détails techniques, plus bas.",
    "part.audio": "Audio",
    "part.audioText": "Le module audio, conçu et écrit seul : un mixeur maison avec du son 3D. miniaudio se contente de parler à la carte son et de décoder les fichiers.",
    "part.physics": "Physique, avec Morgane",
    "part.physicsText": "La couche physique au-dessus de Jolt Physics, conçue à deux pour que le reste du moteur ne voie jamais les types de Jolt.",
    "part.tests": "Tests unitaires",
    "part.testsText": "GoogleTest intégré au projet, et les 24 tests de physique : corps, formes, douze cas de raycast, stabilité.",
    "part.math": "Bibliothèque mathématique",
    "part.mathText": "Vecteurs, matrices et quaternions, écrits avec un camarade de classe. Dans GCEngine, ils remplacent les types mathématiques de Jolt.",

    // ---------- technical ----------
    "tech.h2": "Détails techniques",
    "tech.mixer": "Le mixeur audio",
    "tech.mixerText": `
        <p>
            miniaudio a déjà un moteur haut niveau qui gère le son 3D, mais j'ai choisi d'écrire mon propre mixeur :
            le projet consistait à comprendre un moteur de l'intérieur, et un mixeur maison pouvait être pensé pour
            s'intégrer au reste du moteur. miniaudio se contente de parler à la carte son et de décoder les fichiers.
        </p>
        <div class="layers">
            <div class="layer"><b>Sources sonores</b><span>côté gameplay : ce qui joue, et où</span></div>
            <div class="layer"><b>Voix</b><span>ce que joue le mixeur, séparé des sources</span></div>
            <div class="layer core"><b>Mixeur</b><span>additionne les voix : volume, pitch, distance et panoramique 3D, écrêtage</span></div>
            <div class="layer"><b>miniaudio</b><span>décode les fichiers et parle à la carte son</span></div>
        </div>
        <ul>
            <li>Les sources sonores, côté gameplay, sont séparées des voix que joue le mixeur.</li>
            <li>Le mixeur additionne les voix, avec le volume, le pitch (interpolation linéaire entre les échantillons) et l'écrêtage.</li>
            <li>Son 3D : le volume baisse avec la distance à l'auditeur, entre une distance minimale et une distance maximale,
                et chaque son est réparti entre la gauche et la droite. La première vidéo, plus haut, le montre.</li>
        </ul>`,
    "tech.jolt": "La physique au-dessus de Jolt",
    "tech.joltText": `
        <p>
            Morgane et moi avons co-développé la couche physique au-dessus de Jolt Physics.
            Nous avons passé beaucoup de temps à concevoir l'abstraction ensemble, pour que le reste du moteur
            ne voie jamais les types de Jolt. Elle a commencé le wrapper (les corps, le monde physique, la
            synchronisation des corps avec les transforms), et j'ai ajouté :
        </p>
        <ul>
            <li>les formes mises à l'échelle, et un cache pour que les formes identiques soient partagées ;</li>
            <li>les raycasts, avec un résultat d'impact (point, normale, distance) ;</li>
            <li>les triggers, grâce à un contact listener ;</li>
            <li>un manager par type de composant physique ;</li>
            <li>la documentation Doxygen du module.</li>
        </ul>`,
    "tech.tests": "Les 24 tests de physique",
    "tech.testsText": `
        <p>
            J'ai intégré GoogleTest au projet et écrit les 24 tests de physique : corps statiques et dynamiques,
            destruction, formes, douze cas de raycast (un rayon qui ne touche rien, la normale d'impact, la distance
            maximale, l'impact le plus proche, un rayon qui part de l'intérieur d'une forme, un objet mis à l'échelle,
            un corps détruit...), la stabilité avec beaucoup de corps, et la synchronisation entre la physique et les transforms.
        </p>`,
    "tech.math": "La bibliothèque mathématique, un an plus tard",
    "tech.mathText": `
        <p>
            Le moteur utilise une bibliothèque mathématique qu'un camarade et moi avions écrite pour un projet d'école
            précédent : vecteurs, matrices et quaternions, documentés avec Doxygen. Dans GCEngine, elle remplace les types
            mathématiques de Jolt, avec des convertisseurs là où les deux se rencontrent.
        </p>
        <p>
            En troisième année (sept. – oct. 2026), ce même camarade et moi avons dû retravailler cette bibliothèque pour
            un autre projet d'école. Nous l'avons auditée et avons corrigé cinq bugs dans le code des matrices 4×4, avec des
            tests pour qu'ils ne reviennent pas. Puis nous avons ajouté des opérations par lots en SIMD (SSE), écrit une
            fonction en assembleur x64, comparé deux organisations de la mémoire (tableau de structures et structure de
            tableaux), et tout mesuré avec des benchmarks et un profileur CPU.
        </p>`,
};
