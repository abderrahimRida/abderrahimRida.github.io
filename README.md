# Site github.io : Abderrahim RIDA

Portfolio d'une seule page, sombre et animé, en français et en anglais (bouton FR / EN). Peu de texte, beaucoup d'interaction : rôles tapés et orbite d'outils, pipeline DevSecOps où l'on injecte une CVE pour voir le build se bloquer, 12 projets en tuiles avec filtre par domaine et architecture animée dans une fenêtre, frise du parcours de 2010 à aujourd'hui, stack en icônes. Les animations sont illustratives et ne contiennent aucune donnée client. Le mouvement est coupé si le système demande moins d'animations.

## Fichiers
- `index.html` : la structure de la page.
- `style.css` : le design.
- `app.js` : données (projets `P`, parcours `STEPS`, stack `CATS`) et animations. Pour modifier un projet, éditez le tableau `P`.
- Les icônes viennent de cdn.simpleicons.org ; si une icône manque, un badge texte la remplace.
- `og-image.png` : vignette 1200x627 affichée quand le lien est partagé (source : `../assets/featured_site.py`).
- `.nojekyll` : sert les fichiers tels quels.

## Mise en ligne
1. Sur GitHub, créez un dépôt public nommé exactement `abderrahimrida.github.io`.
2. Envoyez-y ces fichiers :
   ```bash
   cd ~/Documents/LinkedIn/github-io
   git init -b main
   git add index.html style.css app.js .nojekyll README.md
   git commit -m "Site personnel"
   git remote add origin git@github.com:abderrahimRida/abderrahimRida.github.io.git
   git push -u origin main
   ```
3. Dans le dépôt : Settings → Pages → Source « Deploy from a branch », branche `main`, dossier `/ (root)`.
4. Après une ou deux minutes, le site est en ligne sur `https://abderrahimrida.github.io`.

## Ensuite, sur LinkedIn (après votre accord)
- Coordonnées → Site web : ajouter l'adresse github.io.
- Section « Sélection » : ajouter le lien.
