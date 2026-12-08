# Massar Note Edit

Application de saisie des notes des élèves dans les fichiers Excel de type Massar : on ouvre la liste de la classe, on saisit les notes **élève par élève**, puis on enregistre. Seules les cellules de notes sont modifiées : mise en forme, cellules fusionnées et formules restent intactes.

Disponible pour **Windows, Linux, macOS, Android et iOS**.

## Fonctionnement

- Fichier attendu (.xlsx ou .xls) :
  - lignes **1 à 14** : informations (établissement, classe, matière…), affichées à l'ouverture ;
  - lignes **16 et 17** : titres des colonnes (N°, nom complet, date de naissance, contrôle 1, contrôle 2…), en arabe, en français ou les deux ;
  - à partir de la ligne **18** : la liste des élèves.
- La colonne d'appréciation « - » est ignorée tant qu'elle est vide, et affichée dès qu'elle contient quelque chose.
- Une liste peut contenir **un seul devoir** ou **plusieurs** (2, 3…). Les colonnes sont détectées automatiquement et se corrigent dans « Colonnes détectées ».
- **Compatible avec les exports Massar** (`export_notesCC_*.xlsx`) : la feuille `NotesCC` est ouverte d'office, chaque contrôle (الفرض الأول، الثاني، الثالث، الأنشطة المندمجة) n'apparaît qu'une fois, les colonnes d'absence cachées (التغيب) sont ignorées, et l'en-tête (القسم، المادة، الدورة…) s'affiche dans le sens de lecture arabe.
- À l'enregistrement, seules les cellules de notes modifiées changent : le reste du fichier (protection, validations, format interne de Massar) reste identique octet par octet, pour que le fichier puisse être réimporté dans Massar.
- **Paramètres** (bouton dans la liste, s'ouvre dans une fenêtre) :
  - *Informations affichées* : pour chaque info (Titre, Niveau, Classe, Matière, Semestre, Année scolaire…), la cellule qui la contient (ex. `D9`). Par défaut, les cellules des exports Massar : Titre `F4`, Académie `D7`, Direction `I7`, Établissement `O7`, Niveau `D9`, Classe `I9`, Professeur `O9`, Semestre `D11`, Matière `O11`, Année scolaire `D13`. On peut renommer, retirer ou ajouter des informations. Le Titre sert de titre à la page.
  - *Feuille* : seulement si le classeur a plusieurs feuilles visibles (les feuilles cachées sont ignorées ; `NotesCC` est ouverte d'office).
  - *Lignes du tableau* : lignes des titres et du premier élève (détectées automatiquement, modifiables).
  - *Éléments cachés* : lignes/cellules cachées et colonnes cachées ignorées par défaut.
  - *Colonnes détectées* : rôle de chaque colonne (N°, Nom, Date, Note, Autre info, Ignorer).
  - *Appréciation automatique* : remplit la colonne d'appréciation (titrée « - ») selon la **moyenne pondérée** des notes saisies. Chaque contrôle a un coefficient (1 par défaut), modifiable dans Paramètres, par exemple pour la note d'activités ; la moyenne s'affiche sur la fiche de l'élève, à côté de l'appréciation. Barème modifiable, avec deux barèmes suggérés :

    | Note | Français | العربية |
    |---|---|---|
    | 0 – 3,99 | Faible | ضعيف جدا |
    | 4 – 5,99 | Très insuffisant | ضعيف |
    | 6 – 7,99 | Insuffisant | غير كاف |
    | 8 – 9,99 | Proche de la moyenne | قريب من المعدل |
    | 10 – 11,99 | Passable | متوسط |
    | 12 – 13,99 | Assez bien | مستحسن |
    | 14 – 15,99 | Bien | حسن |
    | 16 – 17,99 | Très bien | حسن جدا |
    | 18 – 20 | Excellent | ممتاز |

    L'appréciation reste modifiable élève par élève ; « Remplir pour tous les élèves » l'applique aux notes déjà saisies.
  - Les réglages restent sur l'appareil et sont réutilisés pour les fichiers de même forme ; « Rétablir la détection automatique » les efface.
- **Saisir** : un seul élève à l'écran, son nom complet sur une ligne dans une liste déroulante pour choisir directement un élève ; **Précédent / Suivant**.
- **Enregistrer** réécrit le fichier ouvert (sur ordinateur) ; **Enregistrer sous…** crée un nouveau fichier. Sur téléphone, Enregistrer range le fichier dans le dossier de l'appli et Enregistrer sous ouvre aussi le menu de partage.
- En fermant la fenêtre ou le fichier avec des modifications non enregistrées, l'appli propose de les enregistrer.
- Raccourcis : `Entrée` passe à la case suivante puis à l'élève suivant, `Page↑ / Page↓` change d'élève, `Ctrl+S` enregistre, `Ctrl+Maj+S` enregistre sous.
- Notes acceptées : de 0 à 20, avec virgule ou point.
- Les notes non enregistrées sont gardées et proposées à la réouverture du même fichier.

## Télécharger

Les fichiers sont dans l'onglet **Releases** (versions publiées) ou dans **Actions** → dernier build → *Artifacts*.

| Système | Fichier | Remarque |
|---|---|---|
| Windows | `…-setup.exe` ou `.msi` | ou `MassarNoteEdit-portable-windows-x64.exe` (sans installation). SmartScreen : « Informations complémentaires » → « Exécuter quand même ». |
| Linux | `.deb` (Ubuntu/Debian), `.rpm`, `.AppImage` | `sudo apt install ./Massar-Note-Edit_*.deb` |
| macOS | `.dmg` (Intel + Apple Silicon) | Application non signée : après l'avoir copiée dans Applications, lancez `xattr -cr "/Applications/Massar Note Edit.app"`. |
| Android | `MassarNoteEdit-android.apk` | Autoriser l'installation d'applications inconnues. Les fichiers enregistrés vont dans `Documents/MassarNoteEdit` et le menu de partage s'ouvre. |
| iOS | `MassarNoteEdit-ios-unsigned.ipa` | Non signée : à installer avec AltStore, Sideloadly ou TrollStore. Les fichiers sont dans l'app Fichiers › Sur mon iPhone › Massar Note Edit. |

## Publier une version

```bash
git tag v1.0.0
git push origin v1.0.0
```
GitHub Actions construit les 5 plateformes et crée la Release avec tous les fichiers.

### APK signé (facultatif, recommandé)

Sans clé, l'APK est signé avec une clé de debug qui change à chaque build : il faut désinstaller l'ancienne version avant d'installer la nouvelle. Pour des mises à jour directes, créez une clé une seule fois :

```bash
keytool -genkeypair -v -keystore mne.jks -alias mne -keyalg RSA -keysize 2048 -validity 10000
base64 -w0 mne.jks   # copier le résultat
```
puis, dans *Settings → Secrets and variables → Actions*, ajoutez `ANDROID_KEYSTORE` (le texte base64), `ANDROID_KEYSTORE_PASSWORD` et `ANDROID_KEY_ALIAS` (`mne`). Gardez `mne.jks` en lieu sûr et ne le mettez jamais dans le dépôt.

## Développement

- `www/index.html` : toute l'interface (HTML/CSS/JS, commune aux 5 plateformes)
- `src/native.js` : ouverture/enregistrement natifs (Tauri sur ordinateur, Capacitor sur mobile)
- `src-tauri/` : application de bureau (Tauri 2)
- `capacitor.config.json` : applications mobiles (Capacitor 9, dossiers `android/` et `ios/` générés au build)

```bash
npm install
npm run build          # prépare www/ (bibliothèques hors ligne + pont natif)
npm run desktop        # lance l'appli de bureau (Rust + dépendances Tauri requises)
```
Node.js 24 ou plus est requis.
