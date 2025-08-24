# MadinTouch Clone - Site Libertin

Un site web moderne et responsive inspiré de [MadinTouch](https://www.madintouch.com), construit avec Next.js, React et Tailwind CSS.

## 🚀 Technologies Utilisées

- **Next.js 14** - Framework React avec SSR et optimisations
- **React 18** - Bibliothèque UI moderne
- **Tailwind CSS** - Framework CSS utilitaire
- **TypeScript** - Typage statique pour JavaScript
- **Lucide React** - Icônes modernes et optimisées

## ✨ Fonctionnalités

- 🎨 Design moderne et responsive
- 📱 Interface mobile-first
- 🔒 Section sécurité et vérification
- 💕 Présentation des pratiques libertines
- 📍 Couverture géographique
- ⭐ Témoignages et avis clients
- ❓ FAQ interactive
- 🌍 Support multilingue
- 🎯 Call-to-action optimisé

## 🛠️ Installation

1. **Cloner le projet**
   ```bash
   git clone <repository-url>
   cd madintouch-clone
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   # ou
   yarn install
   ```

3. **Lancer le serveur de développement**
   ```bash
   npm run dev
   # ou
   yarn dev
   ```

4. **Ouvrir dans le navigateur**
   ```
   http://localhost:3000
   ```

## 📁 Structure du Projet

```
madintouch-clone/
├── app/                    # App Router Next.js 14
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Page d'accueil
│   └── globals.css        # Styles globaux
├── components/             # Composants React
│   ├── Header.tsx         # Navigation et header
│   ├── Hero.tsx           # Section héro
│   ├── Features.tsx       # Fonctionnalités
│   ├── Statistics.tsx     # Statistiques
│   ├── Practices.tsx      # Pratiques libertines
│   ├── Locations.tsx      # Localisations
│   ├── Testimonials.tsx   # Témoignages
│   ├── FAQ.tsx            # Questions fréquentes
│   ├── CTA.tsx            # Call-to-action
│   └── Footer.tsx         # Pied de page
├── tailwind.config.js      # Configuration Tailwind
├── postcss.config.js       # Configuration PostCSS
├── tsconfig.json          # Configuration TypeScript
└── package.json           # Dépendances et scripts
```

## 🎨 Personnalisation

### Couleurs
Les couleurs principales sont définies dans `tailwind.config.js` :
- **Primary**: Rouge (#ef4444) - Couleur principale du thème
- **Secondary**: Gris (#64748b) - Couleurs secondaires

### Typographie
- **Police principale**: Inter (Google Fonts)
- **Tailles**: Responsive avec breakpoints Tailwind

### Animations
- **Transitions**: Hover effects et animations CSS
- **Transformations**: Scale, translate, et rotations
- **Durées**: 200ms, 300ms pour les transitions

## 📱 Responsive Design

Le site est entièrement responsive avec :
- **Mobile-first** approach
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Grid layouts** adaptatifs
- **Navigation mobile** avec menu hamburger

## 🚀 Déploiement

### Vercel (Recommandé)
```bash
npm run build
vercel --prod
```

### Netlify
```bash
npm run build
# Déployer le dossier .next
```

### Autres plateformes
```bash
npm run build
npm run start
```

## 🔧 Scripts Disponibles

- `npm run dev` - Serveur de développement
- `npm run build` - Build de production
- `npm run start` - Serveur de production
- `npm run lint` - Vérification du code

## 📝 Notes de Développement

- **Composants**: Tous les composants sont fonctionnels avec hooks React
- **État**: Utilisation de `useState` pour l'interactivité
- **Accessibilité**: Balises sémantiques et attributs ARIA
- **Performance**: Optimisations Next.js et lazy loading
- **SEO**: Métadonnées et structure HTML optimisée

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est créé à des fins éducatives et de démonstration. Tous les droits appartiennent à leurs propriétaires respectifs.

## 📞 Support

Pour toute question ou problème :
- Ouvrir une issue sur GitHub
- Vérifier la documentation Next.js
- Consulter la documentation Tailwind CSS

---

**Note**: Ce projet est une démonstration technique et ne doit pas être utilisé à des fins commerciales sans autorisation appropriée.
