# Configuration Azure AD - Al Madina Boutique

## Erreur AADSTS9002326 - RÃ©solution

L'erreur AADSTS9002326: Cross-origin token redemption is permitted only for the 'Single-Page Application' client-type indique que votre application Azure AD n'est pas configurÃ©e comme **Single-Page Application (SPA)**.

## Solution : Configurer l'application comme SPA dans Azure Portal

### 1. AccÃ©der Ã  Azure Portal

1. Connectez-vous Ã  https://portal.azure.com
2. Allez dans **Azure Active Directory** > **App registrations**
3. SÃ©lectionnez votre application (Client ID: 9ae1078f-966e-478d-b911-e1a90b1ea31f)

### 2. Modifier le type d'application

#### Option A : Si l'application existe dÃ©jÃ  comme "Web"

1. Allez dans **Authentication** (Authentification) dans le menu de gauche
2. Dans la section **Platform configurations**, trouvez la plateforme **Web**
3. **Supprimez** la configuration Web existante (bouton "Remove")
4. Cliquez sur **Add a platform** > **Single-page application**
5. Ajoutez les URI de redirection suivantes :

**Pour le dÃ©veloppement :**
`
http://localhost:3000/admin/login
http://localhost:3000/caisse/login
`

**Pour la production :**
`
https://votre-domaine.com/admin/login
https://votre-domaine.com/caisse/login
`
(Remplacez otre-domaine.com par votre vrai domaine)

6. Cliquez sur **Configure** pour sauvegarder

#### Option B : Si vous crÃ©ez une nouvelle application

1. Cliquez sur **New registration**
2. Remplissez le formulaire :
   - **Name** : Al Madina Boutique
   - **Supported account types** : Accounts in any organizational directory and personal Microsoft accounts
   - **Redirect URI** : 
     - Platform : **Single-page application (SPA)**
     - URI : http://localhost:3000/admin/login
3. Cliquez sur **Register**
4. Une fois l'application crÃ©Ã©e, allez dans **Authentication** et ajoutez les autres URI de redirection

### 3. Configurer les URI de redirection

Dans **Authentication** > **Single-page application**, ajoutez :

#### DÃ©veloppement :
`
http://localhost:3000/admin/login
http://localhost:3000/caisse/login
http://localhost:3000/
`

#### Production :
`
https://votre-domaine.com/admin/login
https://votre-domaine.com/caisse/login
https://votre-domaine.com/
`

### 4. Configuration des API Permissions

1. Allez dans **API permissions**
2. VÃ©rifiez que les permissions suivantes sont configurÃ©es :
   - **Microsoft Graph** > **User.Read** (Delegated) - DÃ©jÃ  prÃ©sent par dÃ©faut
3. Si nÃ©cessaire, cliquez sur **Add a permission** > **Microsoft Graph** > **Delegated permissions** > **User.Read**
4. Cliquez sur **Grant admin consent** si vous Ãªtes administrateur

### 5. VÃ©rifier la configuration

1. Allez dans **Overview**
2. VÃ©rifiez que le **Application (client) ID** correspond Ã  : 9ae1078f-966e-478d-b911-e1a90b1ea31f
3. Dans **Authentication**, vÃ©rifiez que :
   - Le type de plateforme est bien **Single-page application (SPA)**
   - Les URI de redirection sont correctement configurÃ©es
   - **Implicit grant and hybrid flows** n'a pas besoin d'Ãªtre activÃ© (MSAL 2.x ne l'utilise pas)

### 6. Implicit Grant (Ã  dÃ©sactiver)

âš ï¸ **Important** : Avec MSAL 2.x, vous ne devez **PAS** activer "Implicit grant". L'erreur mentionne que cela n'est plus nÃ©cessaire.

Dans **Authentication**, assurez-vous que :
- âœ… **Access tokens** : Non cochÃ©
- âœ… **ID tokens** : Non cochÃ©

### 7. AprÃ¨s la configuration

1. Attendez quelques minutes pour que les changements se propagent
2. Testez l'authentification Ã  nouveau
3. L'erreur AADSTS9002326 devrait Ãªtre rÃ©solue

## Notes importantes

1. **Type d'application** : L'application **DOIT** Ãªtre de type "Single-page application (SPA)", pas "Web"
2. **Redirect URIs** : Les URI doivent correspondre exactement (avec trailing slash ou sans, selon votre configuration)
3. **HTTPS en production** : Azure AD exige HTTPS pour les applications en production (sauf localhost)
4. **Client ID** : VÃ©rifiez que le Client ID dans 
uxt.config.ts correspond Ã  celui dans Azure Portal

## Code actuel

Le code utilise dÃ©jÃ  MSAL 2.x avec PublicClientApplication et loginPopup, ce qui est correct pour une SPA.

`	ypescript
const msalConfig = {
  auth: {
    clientId: microsoftClientId, // '9ae1078f-966e-478d-b911-e1a90b1ea31f'
    authority: 'https://login.microsoftonline.com/common',
    redirectUri: window.location.origin + '/admin/login' // ou '/caisse/login'
  },
  cache: {
    cacheLocation: 'sessionStorage',
    storeAuthStateInCookie: false
  }
}
`

## ProblÃ¨mes courants

- **Erreur AADSTS9002326** : Application pas configurÃ©e comme SPA â†’ Suivre les Ã©tapes ci-dessus
- **Redirect URI mismatch** : L'URI dans le code ne correspond pas Ã  celle dans Azure Portal â†’ VÃ©rifier les deux
- **CORS errors** : VÃ©rifier que l'origine (localhost ou domaine) est autorisÃ©e dans Azure AD
