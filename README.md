# PAPAYA DEV

Portfolio de Mbola Jean Ranaivoson, développeur web front-end.

## Développement local

```bash
npm ci
npm start
```

Le site est alors disponible sur `http://localhost:3000`.

## Build de production

```bash
npm run build
```

Le dossier `build/` contient les fichiers statiques à déployer.

## Formulaire de contact

Le formulaire utilise EmailJS. Avant la mise en production, vérifiez dans
`src/components/contact/Contact.js` que le service, le modèle et la clé publique
correspondent au compte EmailJS, et que le modèle attend les champs `nom`,
`email` et `message`. Un envoi réel doit être vérifié depuis ce compte.
