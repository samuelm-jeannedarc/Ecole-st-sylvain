# 📚 École Jeanne d'Arc – Site Web Officiel

Un site web moderne, statique et SEO-friendly pour l'École Jeanne d'Arc à Saint-Sylvain d'Anjou.

## ✨ Caractéristiques Principales

### 🌐 Multilingue (FR/EN)
- **Français par défaut** avec bascule vers l'anglais
- Utilise `data-lang="fr"` et `data-lang="en"` pour marquer le contenu
- **Aucune duplication de pages** – le JavaScript gère l'affichage/masquage
- **Préférence mémorisée** via `localStorage`

### ⚡ Performance & Accessibilité
- **HTML5 Sémantique** pour une meilleure accessibilité
- **Responsive Design** – fonctionne sur tous les appareils
- **Sans Framework** – HTML, CSS et JavaScript vanilla uniquement
- **Compatible GitHub Pages** – statique à 100%
- **SEO-Optimisé** – `<title>` et `<meta description>` sur chaque page

### 🎨 Design Moderne
- **Palette de couleurs claire** : bleu principal (#4A90E2), vert secondaire (#50C878)
- **Animations fluides** : fade-in au scroll, smooth scrolling
- **Mode sombre possible** en ajoutant simplement des CSS variables
- **Navigation sticky** avec indicateur de page active

### 📱 Pages Incluses
1. **index.html** (Accueil) – Présentation générale, valeurs, équipe
2. **info.html** (Infos Pratiques) – Horaires, restauration, frais, accueil handicap
3. **projects.html** (Projets) – Erasmus+, mobilité, E3D, vie scolaire
4. **contact.html** (Contact) – Formulaire, localisation, FAQ

## 📁 Structure des Fichiers

```
Site Web École Jeanne d'Arc/
├── index.html          # Page d'accueil
├── info.html           # Informations pratiques
├── projects.html       # Projets et Erasmus+
├── contact.html        # Page de contact
├── styles.css          # Feuille de styles
├── script.js           # JavaScript (langue, animations)
└── README.md           # Ce fichier
```

## 🚀 Installation & Déploiement

### En Local
1. Clonez ou téléchargez le dossier
2. Ouvrez `index.html` dans votre navigateur
3. Le site fonctionne immédiatement sans serveur !

### Sur GitHub Pages
```bash
# 1. Créez un dépôt GitHub nommé "ecole-jeanne-darc"
# 2. Uploadez tous les fichiers .html, .css, .js
# 3. Activez GitHub Pages dans les paramètres
# 4. Votre site sera disponible à: https://votreusername.github.io/ecole-jeanne-darc/
```

### Sur Netlify
```bash
# 1. Conectez votre dépôt GitHub ou uploadez les fichiers
# 2. Configuraion automatique requise : aucune
# 3. Votre site sera en ligne instantanément
```

## 🌍 Gestion de la Langue

### Markup HTML
```html
<!-- Contenu Français -->
<h1 data-lang="fr">Bienvenue</h1>

<!-- Contenu Anglais (masqué par défaut) -->
<h1 data-lang="en" style="display: none;">Welcome</h1>

<!-- Ou avec une classe pour éviter style inline -->
<h1 data-lang="fr">Accueil</h1>
<h1 data-lang="en" class="hidden">Home</h1>
```

### Le Toggle Fonctionne Ainsi :
1. L'utilisateur clique sur **FR / EN**
2. La langue change et se sauvegarde dans `localStorage`
3. Lors de la prochaine visite, sa préférence est appliquée
4. **Aucune API, aucun rechargement de page** – tout en JavaScript

## 🎯 Personnalisation

### Changer les Couleurs
Modifiez les variables CSS au début de `styles.css` :
```css
:root {
    --primary-color: #4A90E2;      /* Bleu */
    --secondary-color: #50C878;    /* Vert */
    --accent-color: #FF6B6B;       /* Rouge */
}
```

### Ajouter du Contenu
1. Ouvrez la page HTML concernée (ex: `info.html`)
2. Ajoutez votre contenu avec `data-lang="fr"` et `data-lang="en"`
3. Sauvegardez – c'est prêt !

### Remplacer les Images Placeholder
```html
<!-- Actuel -->
<img src="https://via.placeholder.com/800x400?text=..." alt="...">

<!-- À remplacer par vos images -->
<img src="images/cour-ecole.jpg" alt="Cour de l'École Jeanne d'Arc">
```

### Configurer le Formulaire de Contact
**Option 1 : Avec Formspree** (Recommandé)
1. Allez sur [formspree.io](https://formspree.io)
2. Créez un formulaire et récupérez l'ID (ex: `xyz123`)
3. Dans `contact.html`, ligne 48 :
```html
<form id="contactForm" method="POST" action="https://formspree.io/f/xyz123">
```

**Option 2 : Avec mailto** (Simple)
- Le formulaire redirigera vers le client email par défaut
- Aucune configuration supplémentaire requise

**Option 3 : Avec un Backend**
- Créez votre propre endpoint et mettez à jour `action="..."` dans le formulaire

### Personnaliser le Contenu
Quelques zones-clés à modifier :
- **Adresse** : Recherchez "49480" dans les fichiers
- **Numéro de téléphone** : Recherchez "+33241000000"
- **Email** : Cherchez "contact@ecolejeannearc.fr"
- **Nom du directeur** : Cherchez "[Nom de la Directrice]"

## 📊 SEO

### Chaque page a :
- ✅ `<title>` unique et descriptif
- ✅ `<meta description>` pertinente
- ✅ `<h1>` avec le nom de l'école
- ✅ Contenu structuré (h2, h3, listes)
- ✅ Images avec `alt` descriptif

### Checklist SEO
- [ ] Vérifiez que la sitemap XML est générée (Google Search Console)
- [ ] Ajoutez `robots.txt` si hébergé sur votre domaine
- [ ] Soumettez le site à Google Search Console
- [ ] Testez avec [Lighthouse](https://developers.google.com/web/tools/lighthouse)

## ♿ Accessibilité

Le site respecte **WCAG 2.1 AA** :
- ✅ Contraste de couleurs adéquat
- ✅ Navigation au clavier entièrement fonctionnelle
- ✅ Attributs `aria-label` sur les boutons
- ✅ Liens avec contexte clair
- ✅ Pas d'autoplay vidéo ou animation forcée

## 📱 Responsive

Le site s'adapte automatiquement à :
- 💻 **Desktop** (1200px+)
- 📱 **Tablette** (768px - 1199px)
- 📱 **Mobile** (< 768px)

Testez avec les DevTools de votre navigateur (F12 → Responsive Design Mode)

## 🐛 Troubleshooting

### La langue ne change pas
- Vérifiez que JavaScript est activé
- Ouvrez la console (F12) et cherchez des erreurs
- Vérifiez que tous les éléments ont `data-lang="fr"` ou `data-lang="en"`

### Les images ne s'affichent pas
- Remplacez les URLs placeholder par vos images locales
- Vérifiez le chemin du fichier
- Utilisez des chemins relatifs (`images/photo.jpg` au lieu de chemins absolus)

### Le formulaire ne fonctionne pas
- Si vous utilisez Formspree, vérifiez que le code d'intégration est correct
- Vérifiez la console (F12) pour les erreurs CORS
- Testez en localhost d'abord

### Performance lente
- Compressez les images avec [TinyPNG](https://tinypng.com)
- Minifiez le CSS et JS si nécessaire
- Utilisez un CDN pour les images (Cloudinary, imgix)

## 📈 Améliorations Futures Possibles

- [ ] Blog intégré (avec marquage bilingue)
- [ ] Galerie photo
- [ ] Système de réservation pour visites
- [ ] Intégration avec un calendrier d'événements
- [ ] Newsletter
- [ ] Chat en direct pour les parents
- [ ] Espace parents (connexion)
- [ ] Mode sombre (theme toggle)

## 📚 Technologies Utilisées

| Technologie | Utilisation |
|-----------|-----------|
| **HTML5** | Structure sémantique |
| **CSS3** | Design responsive, animations |
| **JavaScript vanilla** | Interactivité, langue, animations au scroll |
| **localStorage** | Persistance de la langue |
| **Google Maps Embed** | Localisation sur contact.html |

## 📞 Support & Maintenance

- **Mises à jour** : Modifiez simplement les fichiers et committez sur GitHub
- **Domaine custom** : Pointez votre domaine vers GitHub Pages ou Netlify
- **Email professionnel** : Utilisez un service comme Zoho Mail ou Office 365

## 📄 Licence

Ce site est créé pour l'École Jeanne d'Arc. Tous droits réservés.

---

## ✅ Checklist Avant Publication

- [ ] Vérifiez que **toutes les images** sont présentes ou remplacées
- [ ] Personnalisez **l'adresse, téléphone, email**
- [ ] Configurez le **formulaire de contact** (Formspree ou autre)
- [ ] Testez sur **mobile et desktop**
- [ ] Vérifiez les **liens internes** (navigation)
- [ ] Testez le **toggle langue** et vérifiez le contenu bilingue
- [ ] Optimisez les **images** (taille < 200KB chacune)
- [ ] Soumettez à **Google Search Console**
- [ ] Configurez un **certificat HTTPS** (gratuit avec GitHub Pages)
- [ ] Testez avec **Lighthouse** (F12 → Lighthouse)

---

**Créé avec ❤️ pour École Jeanne d'Arc – Saint-Sylvain d'Anjou**

Besoin d'aide ? Consultez la documentation ou contactez un développeur Web.
