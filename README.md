# ParaBank QA Automation

Automatisation de tests end-to-end sur ParaBank avec Playwright et TypeScript et GitHub Actions

## Scénarios automatisés
- Inscription d'un nouvel utilisateur
- Connexion
- Connexion refusée avec mauvais identifiants
- Virement entre comptes
- Tests API : comptes, transactions et clients, avec Playwright, lancés automatiquement par GitHub Actions.
- Intégration continue avec GitHub Actions, tests lancés à chaque push 

## Lancer les tests
npm install
npx playwright test --project=chromium
npx playwright show-report

## Auteure
Samia Lafi, Consultante QA, certifiée ISTQB

<img width="1296" height="600" alt="image" src="https://github.com/user-attachments/assets/2d1697f4-9e9f-4138-9a1b-3e5fb4953b60" />
