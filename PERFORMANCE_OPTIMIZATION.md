# Optimisations de Performance - Al Madina Boutique

## Problèmes identifiés

Le site était très lent à charger et affichait un écran blanc sur O2Switch à cause de :
1. Bundles JavaScript trop volumineux
2. Pas de code splitting efficace
3. Trop de polices chargées (toutes les variantes de Poppins)
4. Pas de compression et cache optimisé
5. Pas de lazy loading

## Optimisations appliquées ✅

### 1. Configuration Nuxt (`nuxt.config.ts`)

- ✅ **Code splitting** : Séparation des vendor chunks (Vue, Pinia, autres)
- ✅ **Minification** : Terser avec suppression des console.log en production
- ✅ **CSS extraction** : CSS extrait dans des fichiers séparés
- ✅ **Nitro optimisations** : Compression des assets et minification
- ✅ **Chunk size warning** : Réduit à 800KB pour détecter les bundles trop gros
- ✅ **Optimisation des dépendances** : Optimisation de Vue et Pinia

### 2. Configuration .htaccess

- **Compression GZIP** : Activation pour tous les fichiers texte
- **Cache des assets statiques** : 1 an pour images/fonts, 1 mois pour CSS/JS
- **Headers de cache** : Configuration optimale pour le navigateur
- **Pas de cache HTML** : Pour toujours servir la dernière version

### 3. Optimisations des polices (APPLIQUÉE ✅)

**Problème identifié** : Toutes les variantes de Poppins étaient chargées (18 fichiers : Thin, ExtraLight, Light, Regular, Medium, SemiBold, Bold, ExtraBold, Black, et leurs versions italiques) ce qui représentait plusieurs Mo.

**Solution appliquée** : Réduit à seulement 4 variantes dans `assets/css/tailwind.css` :
- Poppins Regular (400) ✅
- Poppins Medium (500) ✅
- Poppins SemiBold (600) ✅
- Poppins Bold (700) ✅

**Gain estimé** : Réduction de ~70% de la taille des polices (de ~2-3 Mo à ~500-800 Ko).

### 4. Gestion des erreurs JavaScript (APPLIQUÉE ✅)

- ✅ **Gestion globale des erreurs** : Ajout dans `app.vue` pour éviter l'écran blanc en cas d'erreur
- ✅ **Gestion des promesses rejetées** : Évite que l'application se bloque complètement

## Prochaines étapes recommandées

### 1. Optimiser les polices

Dans `tailwind.config.js`, limiter les variantes de police :

```js
fontFamily: {
  sans: ['Poppins', 'sans-serif'],
},
fontWeight: {
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
}
```

Supprimer les fichiers de polices non utilisés dans `assets/fonts/`.

### 2. Lazy loading des images

Ajouter `loading="lazy"` sur toutes les images non critiques :
```html
<img src="..." loading="lazy" alt="..." />
```

### 3. Optimiser les images

- Convertir les images en WebP
- Réduire la taille des images
- Utiliser des tailles appropriées (responsive images)

### 4. Vérifier la taille des bundles

Après build, vérifier la taille des fichiers JS générés :
```bash
npm run build
ls -lh .output/public/_nuxt/*.js
```

### 5. Utiliser un CDN (optionnel)

Pour améliorer encore les performances, envisager un CDN pour :
- Les assets statiques (images, fonts)
- Les fichiers JavaScript et CSS

## Commandes utiles

```bash
# Build pour la production
npm run build

# Générer le site statique
npm run generate

# Analyser la taille des bundles (nécessite @nuxtjs/web-vitals)
npm run build -- --analyze
```

## Vérifications après déploiement

1. Tester la vitesse de chargement avec :
   - Google PageSpeed Insights
   - GTmetrix
   - WebPageTest

2. Vérifier la console du navigateur pour :
   - Erreurs JavaScript
   - Fichiers qui échouent à charger
   - Warnings de performance

3. Vérifier les headers HTTP :
   - Compression GZIP activée
   - Cache headers corrects
   - Content-Type correct
