# RÃ©solution du problÃ¨me HTTPS Facebook - Al Madina Boutique

## ProblÃ¨me

Facebook affiche l'erreur : \"Al Madinah boutique n'utilise pas de connexion sÃ©curisÃ©e pour le transfert d'informations. Tant que Al Madinah boutique n'a pas mis ses paramÃ¨tres de sÃ©curitÃ© Ã  jour, vous ne pouvez pas utiliser Facebook pour vous y connecter.\"

Facebook exige HTTPS pour les connexions sÃ©curisÃ©es. Pour le dÃ©veloppement local (localhost), il existe plusieurs solutions.

## Solution 1 : Configurer Facebook Developer pour autoriser localhost (RECOMMANDÃ‰)

### Ã‰tapes dans Facebook Developer Console

1. **AccÃ©der Ã  Facebook Developer**
   - Allez sur https://developers.facebook.com
   - Connectez-vous avec votre compte Facebook
   - SÃ©lectionnez votre application (App ID: 1194756695367866)

2. **Aller dans les paramÃ¨tres de base**
   - Cliquez sur **Settings** > **Basic** dans le menu de gauche
   - Faites dÃ©filer jusqu'Ã  la section **App Domains**

3. **Ajouter localhost comme domaine autorisÃ©**
   - Dans **App Domains**, ajoutez : localhost
   - Cliquez sur **Save Changes**

4. **Configurer les URI de redirection**
   - Dans **Settings** > **Basic**, section **Valid OAuth Redirect URIs**
   - Assurez-vous que les URI suivantes sont prÃ©sentes :
     `
     http://localhost:3000/
     http://localhost:3000/boutique
     `

5. **VÃ©rifier le mode de l'application**
   - En haut de la page, vÃ©rifiez le **App Mode**
   - Pour le dÃ©veloppement, vous pouvez utiliser **Development Mode**
   - En Development Mode, seuls les administrateurs et dÃ©veloppeurs de l'application peuvent s'authentifier

6. **DÃ©sactiver les vÃ©rifications de sÃ©curitÃ© pour le dÃ©veloppement (Optionnel)**
   - Allez dans **Settings** > **Advanced**
   - VÃ©rifiez que l'application est en mode **Development**
   - Facebook est plus permissif avec localhost en mode dÃ©veloppement

### Important pour la production

Pour la production, vous **DEVEZ** utiliser HTTPS :
- L'application dÃ©ployÃ©e sur O2Switch doit Ãªtre accessible via HTTPS
- Configurez les URI de redirection en HTTPS dans Facebook Developer :
  `
  https://votre-domaine.com/
  https://votre-domaine.com/boutique
  `

## Solution 2 : Utiliser HTTPS en local (Optionnel)

Si vous prÃ©fÃ©rez tester avec HTTPS mÃªme en local :

### Installer mkcert (recommandÃ©)

1. **Installer mkcert** (Windows) :
   `powershell
   # Avec Chocolatey
   choco install mkcert
   
   # Ou tÃ©lÃ©charger depuis : https://github.com/FiloSottile/mkcert/releases
   `

2. **GÃ©nÃ©rer un certificat local** :
   `powershell
   mkcert -install
   mkcert localhost 127.0.0.1 ::1
   `
   Cela crÃ©era localhost.pem et localhost-key.pem

3. **Configurer Nuxt pour HTTPS** :
   - Modifier 
uxt.config.ts ou utiliser --https avec le serveur de dÃ©veloppement

### Alternative : Utiliser ngrok (pour tester rapidement)

1. **Installer ngrok** :
   `powershell
   choco install ngrok
   # ou tÃ©lÃ©charger depuis : https://ngrok.com/download
   `

2. **CrÃ©er un tunnel HTTPS** :
   `powershell
   ngrok http 3000
   `

3. **Utiliser l'URL ngrok** :
   - ngrok fournira une URL HTTPS (ex: https://abc123.ngrok.io)
   - Ajoutez cette URL dans Facebook Developer comme URI de redirection

## Solution 3 : Configuration dans Facebook Developer

### VÃ©rifier les paramÃ¨tres de sÃ©curitÃ©

1. **Settings > Advanced**
   - **Require App Secret** : DÃ©sactivÃ© pour les applications publiques
   - **App Secret** : Ne doit pas Ãªtre exposÃ© cÃ´tÃ© client (dÃ©jÃ  le cas)

2. **Settings > Security**
   - **App Secret** : VÃ©rifier qu'il n'est pas utilisÃ© cÃ´tÃ© client
   - **IP Whitelist** : Laisser vide pour autoriser toutes les IPs

### Mode de dÃ©veloppement vs Production

- **Development Mode** : 
  - Permet l'authentification uniquement pour les administrateurs/dÃ©veloppeurs de l'application
  - Plus permissif avec localhost
  - âœ… RecommandÃ© pour le dÃ©veloppement

- **Live Mode** :
  - Accessible Ã  tous les utilisateurs
  - Exige HTTPS strict
  - âœ… Pour la production uniquement

## VÃ©rification

AprÃ¨s configuration :

1. **VÃ©rifier que l'application est en Development Mode**
2. **VÃ©rifier que localhost est dans App Domains**
3. **VÃ©rifier les URI de redirection**
4. **Tester l'authentification Facebook**

## Erreurs courantes

- **\"Requires secure connection\"** : 
  - Solution : VÃ©rifier que l'application est en Development Mode
  - VÃ©rifier que localhost est dans App Domains

- **\"Redirect URI mismatch\"** : 
  - Solution : VÃ©rifier que les URI dans le code correspondent Ã  celles dans Facebook Developer

- **\"App not accessible\"** :
  - Solution : VÃ©rifier le mode de l'application (Development/Live)

## Code actuel

Le code utilise dÃ©jÃ  le SDK Facebook correctement :

\\\	ypescript
FB.init({
  appId: facebookAppId, // '1194756695367866'
  cookie: true,
  xfbml: true,
  version: 'v18.0'
})
\\\

## Pour la production

âš ï¸ **IMPORTANT** : Pour le dÃ©ploiement en production :

1. L'application **DOIT** Ãªtre accessible via HTTPS
2. Basculer l'application Facebook en **Live Mode**
3. Configurer les URI de redirection en HTTPS :
   `
   https://votre-domaine.com/
   https://votre-domaine.com/boutique
   `
4. VÃ©rifier que le domaine est correctement configurÃ© dans App Domains
