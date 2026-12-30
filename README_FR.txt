MES DATES — PREMIÈRE VERSION
================================

Contenu :
- Ajout / modification / suppression d'anniversaires et d'événements.
- Calcul du prochain anniversaire et de l'âge à venir.
- Recherche et vues séparées.
- Export / import de sauvegarde JSON.
- Import simple de calendriers .ics.
- Interface adaptée à l'iPhone et mode hors ligne après premier chargement.

IMPORTANT — LIMITES DE CETTE VERSION
-----------------------------------
1. Les données sont stockées localement dans le navigateur de cet appareil.
   Elles ne sont PAS synchronisées entre appareils. Exportez régulièrement
   une sauvegarde et conservez-la dans Fichiers / iCloud Drive.
2. Les notifications iOS sur le Web nécessitent iOS 16.4 ou ultérieur,
   l'ajout à l'écran d'accueil et l'autorisation de notifications.
3. Cette version vérifie les rappels quand l'application est ouverte.
   Elle ne programme PAS de notifications fiables en arrière-plan lorsque
   l'application est fermée. Pour cela, il faut un service push et un serveur.
4. L'import .ics prend en charge les événements simples avec DTSTART et
   SUMMARY. Il ne gère pas toutes les récurrences ni tous les fuseaux horaires.
5. Snapchat ne peut pas être connecté directement par cette application.
   L'import ne fonctionnera que si un export officiel contient des dates
   lisibles et si on ajoute un convertisseur adapté.

INSTALLATION GRATUITE
---------------------
Pour être installable comme une PWA, le site doit être hébergé en HTTPS.
Le plus simple est un hébergement statique gratuit, par exemple GitHub Pages.

Étapes générales :
1. Créez un compte GitHub si vous n'en avez pas.
2. Créez un dépôt public nommé mes-dates.
3. Déposez les fichiers index.html, manifest.webmanifest, sw.js et icon.svg
   à la racine du dépôt.
4. Dans Settings > Pages, choisissez Deploy from a branch, puis main / root.
5. Attendez l'adresse HTTPS fournie par GitHub Pages.
6. Sur l'iPhone, ouvrez cette adresse dans Safari.
7. Partager > Sur l'écran d'accueil > Ajouter.
8. Ouvrez l'icône Mes Dates pour utiliser l'application.

Ne supprimez pas les données du site dans Safari sans avoir exporté une
sauvegarde. Le stockage local peut être effacé par iOS dans certaines
situations de manque d'espace ou lors de la suppression des données du site.
