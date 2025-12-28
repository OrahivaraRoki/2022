---
featureId: winforms-expert
description: L’agent de codage inclut désormais des instructions spéciales pour le développement WinForms, conçues par des experts de l’équipe.
title: Agent WinForms Expert
thumbnailImage: ../media/winforms-expert.png
area: Desktop

---


L’agent WinForms Expert est un guide complet qui vous aide à relever les défis nuances du développement WinForms. Il couvre plusieurs domaines critiques :

**Code concepteur et code normal** : les projets WinForms ont deux contextes de code distincts, le code de sérialisation généré par le concepteur et la logique métier moderne. L’agent sait quelles fonctionnalités C# vous pouvez utiliser dans chaque contexte.

**Modèles .NET modernes** : l’agent est entièrement mis à jour pour .NET 8-10, notamment :

- Modèles de liaison de données MVVM avec Community Toolkit.
- Modèles async/await avec les surcharges InvokeAsync appropriées.
- Prise en charge du mode sombre et des résolutions élevées.
- Types de référence Nullables (NRT) aux emplacements appropriés.

**Bonnes pratiques en matière de disposition** : obtenez des conseils sur l’utilisation de *TableLayoutPanel* et *FlowLayoutPanel* pour des dispositions réactives et prenant en charge des résolutions fonctionnant sur différentes tailles d’écran et facteurs de mise à l’échelle.

**Gestion de la sérialisation CodeDOM** : découvrez les règles critiques pour la sérialisation des propriétés dans le concepteur WinForms afin d’éviter les pièges courants avec `[DefaultValue]` des attributs et `ShouldSerialize*()` des méthodes.

**Gestion des exceptions** : utilisez des modèles appropriés pour les gestionnaires d’événements asynchrones et la gestion des exceptions au niveau de l’application pour empêcher les blocages de processus.

Les instructions de l’agent sont détaillées et couvrent tout, des conventions d’affectation de noms de contrôle aux exigences d’accessibilité. C’est comme avoir un architecte WinForms senior qui passe en revue chaque ligne de votre code.
