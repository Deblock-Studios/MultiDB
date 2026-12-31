// ===== MultiDB =====
// Charge la liste des mods/textures depuis le CDN dans la langue du site
// (multidb-cdn/mods_<langue>.json), avec repli sur le français du CDN.
// Gère l'affichage (liste + page détail), la recherche, la traduction et les filtres

(function () {
  'use strict';

  // ========== SYSTÈME DE TRADUCTION ==========
  var translations = {
    fr: {
      'hero-title-start': 'Mods',
      'hero-title-gradient': '& Textures',
      'hero-subtitle': 'Parcours, découvre et télécharge des mods et packs de textures créés par la communauté.',
      'search-placeholder': 'Rechercher un mod, un auteur…',
      'filter-all': 'Tout',
      'filter-mods': 'Mods',
      'filter-textures': 'Packs de textures',
      'filter-games': 'Jeux',
      'filter-server-mods': 'Mods serveur',
      'filter-server-mods-desc': 'Mods conçus pour les serveurs MultiCraft.',
      'server-mods-empty': 'Les mods serveurs ne sont pas encore disponible sur MultiCraft',
      'beta-badge': 'BETA',
      'beta-popup-title': 'Mod en beta',
      'beta-popup-text': 'Ce mod est en beta. Cela signifie que des bugs peuvent survenir. Il est recommandé de tester sur un second serveur avant.',
      'repo-button': 'Voir le dépôt Git',
      'sort-label': 'Trier :',
      'sort-downloads-desc': 'Du plus téléchargé au moins téléchargé',
      'sort-downloads-asc': 'Du moins téléchargé au plus téléchargé',
      'sort-name-asc': 'Ordre alphabétique',
      'sort-name-desc': 'Ordre alphabétique inversé',
      'sort-rating-desc': 'Mieux notés',
      'sort-rating-asc': 'Moins bien notés',
      'loading-label': 'Chargement…',
      'loading-mods': 'Chargement des mods…',
      'error-load': 'Impossible de charger la liste des mods. Réessaie plus tard.',
      'mod-found-singular': 'mod trouvé',
      'mod-found-plural': 'mods trouvés',
      'no-results': 'Aucun élément ne correspond à ta recherche.',
      'new-badge': 'Nouveau !',
      'back-button': 'Retour à la liste',
      'mod-not-found': 'Ce mod n\'existe pas ou plus.',
      'author-label': 'Par',
      'discord-button': 'Discord',
      'discord-copied': 'Nom d\'utilisateur copié !',
      'description-title': 'Description',
      'download-button': 'Télécharger',
      'downloads-label-singular': 'téléchargement',
      'downloads-label-plural': 'téléchargements',
      'footer-text': 'MultiDB — Store communautaire de mods et textures pour MultiCraft. Non affilié à MultiCraft.',
      'page-title': 'MultiDB — Mods & Textures pour MultiCraft',
      'page-description': 'MultiDB, le store communautaire de mods et textures pour MultiCraft.',
      'page-detail-title': '— MultiDB',
      'post-mod-button': 'Poster un mod',
      'post-mod-title': 'Poster un mod',
      'post-mod-text': 'Pour poster un mod, envoie un message sur Discord à <strong>.lucas76.</strong> ou un mail à <a href="mailto:deblock-studios@proton.me">deblock-studios@proton.me</a>.',
      'post-mod-close': 'Fermer',
      'tuto-button': 'Tutoriel',
      'survey-text': "Nous aimerions connaitre votre avis sur MultiDB. Nous avons créé un sondage : il ne dure pas plus d'une minute à remplir ! Un grand merci à ceux qui le feront, vous aidez le développement de MultiDB.",
      'survey-btn': 'Donner mon avis',
      'survey-skip': 'Plus tard',
      'announcement-text': '+8000 serveurs répertoriés sur notre autre site, <strong>MultiCraft Info</strong> !',
      'announcement-btn': 'Accéder',
      // Compte Deblock
      'account-login': 'Connexion',
      'account-hero-title': 'COMPTE DEBLOCK',
      'account-hero-sub': 'Un seul compte pour tout un univers',
      'account-login-title': 'Connexion Deblock',
      'account-email': 'Email',
      'account-password': 'Mot de passe',
      'account-login-btn': 'Se connecter',
      'account-no-account': 'Pas encore de compte ?',
      'account-create': 'Créer un compte',
      'account-forgot': 'Mot de passe oublié ?',
      'account-signup-title': 'Créer un compte',
      'account-pseudo': 'Pseudo',
      'account-pseudo-placeholder': 'Votre pseudo',
      'account-confirm-password': 'Confirmer le mot de passe',
      'account-consent': 'J\'accepte la <a href="legal.html#privacy-title" target="_blank" rel="noopener noreferrer" style="color:var(--green);">politique de confidentialité</a> et les <a href="legal.html" target="_blank" rel="noopener noreferrer" style="color:var(--green);">conditions d\'utilisation</a>.',
      'account-shared-note': 'Note : Ce sont les mêmes comptes que sur MultiCraft Info. Si vous avez déjà un compte là-bas, connectez-vous avec les mêmes identifiants.',
      'account-signup-btn': 'Créer mon compte',
      'account-has-account': 'Déjà un compte ?',
      'account-forgot-title': 'Mot de passe oublié',
      'account-send-reset': 'Envoyer le lien de réinitialisation',
      'account-back-login': 'Retour à la connexion',
      'account-loading': 'Chargement…',
      'account-err-fill': 'Veuillez remplir tous les champs.',
      'account-err-password-short': 'Le mot de passe doit contenir au moins 6 caractères.',
      'account-err-password-match': 'Les mots de passe ne correspondent pas.',
      'account-err-consent': 'Veuillez accepter la politique de confidentialité et les conditions d\'utilisation.',
      'account-err-login': 'Erreur de connexion',
      'account-err-signup': 'Erreur lors de l\'inscription',
      'account-signup-success': 'Compte créé ! Vérifiez votre email pour confirmer votre inscription.',
      'account-err-email': 'Veuillez entrer votre email.',
      'account-reset-sent': 'Lien de réinitialisation envoyé par email',
      'account-err-send': 'Erreur lors de l\'envoi',
      // Profil
      'profile-title': 'Mon Profil',
      'profile-subtitle': 'Gérez vos informations personnelles',
      'profile-avatar': 'Photo de profil',
      'profile-avatar-hint': 'JPG, PNG ou GIF · max 2 Mo',
      'profile-avatar-save': 'Enregistrer',
      'profile-avatar-remove': 'Supprimer',
      'profile-pseudo': 'Pseudo',
      'profile-pseudo-placeholder': 'Votre pseudo',
      'profile-email': 'Email',
      'profile-password': 'Mot de passe',
      'profile-new-password': 'Nouveau mot de passe (6 caractères minimum)',
      'profile-confirm-password': 'Confirmer le mot de passe',
      'profile-save': 'Enregistrer',
      'profile-logout': 'Déconnexion',
      'profile-logout-btn': 'Se déconnecter',
      'profile-delete-title': 'Supprimer mon compte',
      'profile-delete-text': 'Êtes-vous sûr de vouloir supprimer votre compte ? Cette action est irréversible.',
      'profile-delete-btn': 'Supprimer mon compte',
      'profile-delete-cancel': 'Annuler',
      'profile-delete-confirm-btn': 'Oui, supprimer',
      'profile-avatar-too-big': 'Image trop lourde (max 2 Mo).',
      'profile-avatar-saved': 'Photo de profil mise à jour !',
      'profile-avatar-removed': 'Photo supprimée.',
      'profile-pseudo-empty': 'Le pseudo ne peut pas être vide.',
      'profile-email-empty': 'L\'email ne peut pas être vide.',
      'profile-pseudo-changed': 'Pseudo mis à jour !',
      'profile-email-changed': 'Email de confirmation envoyé.',
      'profile-password-changed': 'Mot de passe changé !',
      'profile-error': 'Erreur : ',
      'profile-deleted': 'Compte supprimé.',
      'profile-login-required': 'Connectez-vous pour accéder à votre profil.',
      // Double authentification
      'mfa-title': 'Double authentification',
      'mfa-hint': "Un code à 6 chiffres de ton application d'authentification, en plus du mot de passe.",
      'mfa-on': 'Activée',
      'mfa-start': 'Activer la 2FA',
      'mfa-step1': 'Scanne ce QR code avec Google Authenticator, Microsoft Authenticator, Authy ou 1Password.',
      'mfa-step2': "Entre ensuite le code à 6 chiffres affiché dans l'application.",
      'mfa-secret-label': 'Clé manuelle (si le scan ne marche pas)',
      'mfa-code': 'Code à 6 chiffres',
      'mfa-confirm': 'Vérifier et activer',
      'mfa-cancel': 'Annuler',
      'mfa-disable': 'Désactiver la 2FA',
      'mfa-disable-hint': "Entre un code de ton application pour confirmer.",
      'mfa-login-title': 'Vérification en 2 étapes',
      'mfa-login-hint': "Ouvre ton application d'authentification et entre le code à 6 chiffres.",
      'mfa-verify': 'Vérifier',
      'mfa-logout': 'Se déconnecter',
      'mfa-active': '2FA activée. Un code sera demandé à chaque connexion.',
      'mfa-disabled': '2FA désactivée.',
      'mfa-since': 'Activée le ',
      'mfa-need-code': 'Entre un code à 6 chiffres.',
      'mfa-bad-code': "Code incorrect. Vérifie l'heure de ton téléphone et réessaie.",
      'mfa-error': 'La 2FA ne répond pas. Réessaie dans un instant.',
      'mfa-setup-failed': 'Impossible de préparer la 2FA. Réessaie.',
      'mfa-action-blocked': 'Saisis le code de vérification en 2 étapes pour continuer.',
      'mfa-enter-code': 'Saisir le code',
      'mfa-retry': 'Réessayer',
      // Avis
      'reviews-title': 'Avis',
      'reviews-no-reviews': 'Aucun avis pour le moment. Soyez le premier !',
      'reviews-loading': 'Chargement…',
      'reviews-sort-recent': 'Plus récents',
      'reviews-sort-desc': 'Meilleures notes',
      'reviews-sort-asc': 'Notes les plus basses',
      'reviews-rating-label': 'Note :',
      'reviews-placeholder': 'Votre avis (facultatif)',
      'reviews-success': 'Merci pour votre avis !',
      'reviews-already-done': 'Vous avez déjà laissé un avis.',
      'reviews-already-left': 'Vous avez déjà laissé un avis pour ce mod.',
      'reviews-error': 'Erreur : ',
      'reviews-login-btn': 'Se connecter',
      'reviews-form-title-pre': 'Laisser un avis en tant que ',
      'reviews-no-badge': 'Aucun avis',
      'reviews-count-suffix': 'avis',
      'reviews-connect-prompt': 'Connectez-vous pour laisser un avis.',
      'reviews-load-error': 'Impossible de charger les avis.',
      'review-submit-btn': 'Publier',
      // Favoris, tags, partage, galerie
      'filter-favorites': 'Favoris',
      'favorites-add': 'Ajouter aux favoris',
      'favorites-remove': 'Retirer des favoris',
      'favorites-empty': "Aucun favori pour le moment. Clique sur le cœur d'un mod pour l'ajouter ici.",
      'downloaded-badge': 'Téléchargé',
      'tag-label': 'Tag',
      'author-filter-label': 'Auteur',
      'filter-remove': 'Retirer le filtre',
      'share-button': 'Partager',
      'share-title': 'Partager ce mod',
      'share-copy': 'Copier le lien',
      'share-copied': 'Lien copié !',
      'share-native': 'Partager…',
      'share-qr-unavailable': "Le QR code n'a pas pu être chargé.",
      'share-qr-label': 'QR code vers la page du mod',
      'mod-tuto-button': "Comment l'installer",
      'similar-title': 'Mods similaires',
      'gallery-prev': 'Image précédente',
      'gallery-next': 'Image suivante',
      'gallery-image-alt': 'Image de présentation de',
      'tag-ores': 'Minerais',
      'tag-tools': 'Outils',
      'tag-armor': 'Armures',
      'tag-weapons': 'Armes',
      'tag-blocks': 'Blocs',
      'tag-glass': 'Verre',
      'tag-bricks': 'Briques',
      'tag-items': 'Objets',
      'tag-particles': 'Particules',
      'tag-visibility': 'Visibilité',
      'tag-world': 'Monde',
      'tag-chest': 'Coffre',
      'tag-textures': 'Textures',
      'tag-game': 'Jeu',
      'tag-animations': 'Animations',
      'tag-code': 'Code',
      'author-stat-mods': 'mods / packs de textures',
      'author-stat-downloads': 'téléchargements',
      'author-stat-rating': 'note moyenne',
      'author-mods-title': 'Ses mods et packs de textures',
      'author-not-found': 'Auteur introuvable.',
      'tags-filter-label': 'Filtrer par tag :',
      'theme-label': 'Thème du site',
      'theme-dark': 'Sombre',
      'theme-light': 'Clair',
      'theme-material': 'Material 3 Expressive'
    },
    en: {
      'hero-title-start': 'Mods',
      'hero-title-gradient': '& Textures',
      'hero-subtitle': 'Browse, discover and download mods and texture packs created by the community.',
      'search-placeholder': 'Search for a mod, an author…',
      'filter-all': 'All',
      'filter-mods': 'Mods',
      'filter-textures': 'Texture Packs',
      'filter-games': 'Games',
      'filter-server-mods': 'Server mods',
      'filter-server-mods-desc': 'Mods made for MultiCraft servers.',
      'server-mods-empty': 'Server mods are not available on MultiCraft yet.',
      'beta-badge': 'BETA',
      'beta-popup-title': 'Beta mod',
      'beta-popup-text': 'This mod is in beta. This means bugs may occur. It is recommended to test it on a second server first.',
      'repo-button': 'View Git repository',
      'sort-label': 'Sort:',
      'sort-downloads-desc': 'Most downloaded',
      'sort-downloads-asc': 'Least downloaded',
      'sort-name-asc': 'Alphabetical (A to Z)',
      'sort-name-desc': 'Alphabetical (Z to A)',
      'sort-rating-desc': 'Highest rated',
      'sort-rating-asc': 'Lowest rated',
      'loading-label': 'Loading…',
      'loading-mods': 'Loading mods…',
      'error-load': 'Failed to load the mod list. Try again later.',
      'mod-found-singular': 'mod found',
      'mod-found-plural': 'mods found',
      'no-results': 'No items match your search.',
      'new-badge': 'New!',
      'back-button': 'Back to list',
      'mod-not-found': 'This mod doesn\'t exist or has been removed.',
      'author-label': 'By',
      'discord-button': 'Discord',
      'discord-copied': 'Username copied!',
      'description-title': 'Description',
      'download-button': 'Download',
      'downloads-label-singular': 'download',
      'downloads-label-plural': 'downloads',
      'footer-text': 'MultiDB — Community store of mods and textures for MultiCraft. Not affiliated with MultiCraft.',
      'page-title': 'MultiDB — Mods & Textures for MultiCraft',
      'page-description': 'MultiDB, the community store of mods and textures for MultiCraft.',
      'page-detail-title': '— MultiDB',
      'post-mod-button': 'Post a mod',
      'post-mod-title': 'Post a mod',
      'post-mod-text': 'To post a mod, send a message on Discord to <strong>.lucas76.</strong> or an email to <a href="mailto:deblock-studios@proton.me">deblock-studios@proton.me</a>.',
      'post-mod-close': 'Close',
      'tuto-button': 'Tutorial',
      'survey-text': 'We would love to know your opinion on MultiDB. We created a survey: it takes no more than a minute to fill out! Many thanks to those who will do it, you help develop MultiDB.',
      'survey-btn': 'Give my opinion',
      'survey-skip': 'Later',
      'announcement-text': '+8000 servers listed on our other site, <strong>MultiCraft Info</strong>!',
      'announcement-btn': 'Visit',
      // Deblock account
      'account-login': 'Log in',
      'account-hero-title': 'DEBLOCK ACCOUNT',
      'account-hero-sub': 'One account for a whole universe',
      'account-login-title': 'Deblock login',
      'account-email': 'Email',
      'account-password': 'Password',
      'account-login-btn': 'Log in',
      'account-no-account': 'No account yet?',
      'account-create': 'Create an account',
      'account-forgot': 'Forgot your password?',
      'account-signup-title': 'Create an account',
      'account-pseudo': 'Username',
      'account-pseudo-placeholder': 'Your username',
      'account-confirm-password': 'Confirm password',
      'account-consent': 'I accept the <a href="legal.html#privacy-title" target="_blank" rel="noopener noreferrer" style="color:var(--green);">privacy policy</a> and the <a href="legal.html" target="_blank" rel="noopener noreferrer" style="color:var(--green);">terms of use</a>.',
      'account-shared-note': 'Note: These are the same accounts as on MultiCraft Info. If you already have an account there, log in with the same credentials.',
      'account-signup-btn': 'Create my account',
      'account-has-account': 'Already have an account?',
      'account-forgot-title': 'Forgot password',
      'account-send-reset': 'Send the reset link',
      'account-back-login': 'Back to login',
      'account-loading': 'Loading…',
      'account-err-fill': 'Please fill in all fields.',
      'account-err-password-short': 'The password must be at least 6 characters long.',
      'account-err-password-match': 'Passwords do not match.',
      'account-err-consent': 'Please accept the privacy policy and the terms of use.',
      'account-err-login': 'Login error',
      'account-err-signup': 'Signup error',
      'account-signup-success': 'Account created! Check your email to confirm your registration.',
      'account-err-email': 'Please enter your email.',
      'account-reset-sent': 'Reset link sent by email',
      'account-err-send': 'Error while sending',
      // Profile
      'profile-title': 'My Profile',
      'profile-subtitle': 'Manage your personal information',
      'profile-avatar': 'Profile picture',
      'profile-avatar-hint': 'JPG, PNG or GIF · max 2 MB',
      'profile-avatar-save': 'Save',
      'profile-avatar-remove': 'Remove',
      'profile-pseudo': 'Username',
      'profile-pseudo-placeholder': 'Your username',
      'profile-email': 'Email',
      'profile-password': 'Password',
      'profile-new-password': 'New password (at least 6 characters)',
      'profile-confirm-password': 'Confirm password',
      'profile-save': 'Save',
      'profile-logout': 'Log out',
      'profile-logout-btn': 'Log out',
      'profile-delete-title': 'Delete my account',
      'profile-delete-text': 'Are you sure you want to delete your account? This action is irreversible.',
      'profile-delete-btn': 'Delete my account',
      'profile-delete-cancel': 'Cancel',
      'profile-delete-confirm-btn': 'Yes, delete',
      'profile-avatar-too-big': 'Image too large (max 2 MB).',
      'profile-avatar-saved': 'Profile picture updated!',
      'profile-avatar-removed': 'Picture removed.',
      'profile-pseudo-empty': 'The username cannot be empty.',
      'profile-email-empty': 'The email cannot be empty.',
      'profile-pseudo-changed': 'Username updated!',
      'profile-email-changed': 'Confirmation email sent.',
      'profile-password-changed': 'Password changed!',
      'profile-error': 'Error: ',
      'profile-deleted': 'Account deleted.',
      'profile-login-required': 'Log in to access your profile.',
      // Two-step verification
      'mfa-title': 'Two-step verification',
      'mfa-hint': 'A 6-digit code from your authenticator app, on top of the password.',
      'mfa-on': 'On',
      'mfa-start': 'Turn on 2FA',
      'mfa-step1': 'Scan this QR code with Google Authenticator, Microsoft Authenticator, Authy or 1Password.',
      'mfa-step2': 'Then enter the 6-digit code shown in the app.',
      'mfa-secret-label': 'Manual key (if the scan fails)',
      'mfa-code': '6-digit code',
      'mfa-confirm': 'Verify and turn on',
      'mfa-cancel': 'Cancel',
      'mfa-disable': 'Turn off 2FA',
      'mfa-disable-hint': 'Enter a code from your app to confirm.',
      'mfa-login-title': 'Two-step verification',
      'mfa-login-hint': 'Open your authenticator app and enter the 6-digit code.',
      'mfa-verify': 'Verify',
      'mfa-logout': 'Log out',
      'mfa-active': '2FA is on. A code is asked at each sign-in.',
      'mfa-disabled': '2FA is off.',
      'mfa-since': 'Turned on ',
      'mfa-need-code': 'Enter a 6-digit code.',
      'mfa-bad-code': 'Wrong code. Check your phone clock and try again.',
      'mfa-error': 'Two-step verification is not responding. Try again in a moment.',
      'mfa-setup-failed': 'Could not start 2FA. Try again.',
      'mfa-action-blocked': 'Enter your two-step code to continue.',
      'mfa-enter-code': 'Enter the code',
      'mfa-retry': 'Try again',
      // Reviews
      'reviews-title': 'Reviews',
      'reviews-no-reviews': 'No reviews yet. Be the first!',
      'reviews-loading': 'Loading…',
      'reviews-sort-recent': 'Most recent',
      'reviews-sort-desc': 'Highest rated',
      'reviews-sort-asc': 'Lowest rated',
      'reviews-rating-label': 'Rating:',
      'reviews-placeholder': 'Your review (optional)',
      'reviews-success': 'Thanks for your review!',
      'reviews-already-done': 'You have already left a review.',
      'reviews-already-left': 'You have already reviewed this mod.',
      'reviews-error': 'Error: ',
      'reviews-login-btn': 'Log in',
      'reviews-form-title-pre': 'Leave a review as ',
      'reviews-no-badge': 'No reviews',
      'reviews-count-suffix': 'reviews',
      'reviews-connect-prompt': 'Log in to leave a review.',
      'reviews-load-error': 'Unable to load reviews.',
      'review-submit-btn': 'Publish',
      // Favorites, tags, share, gallery
      'filter-favorites': 'Favorites',
      'favorites-add': 'Add to favorites',
      'favorites-remove': 'Remove from favorites',
      'favorites-empty': 'No favorites yet. Click the heart on a mod to add it here.',
      'downloaded-badge': 'Downloaded',
      'tag-label': 'Tag',
      'author-filter-label': 'Author',
      'filter-remove': 'Remove filter',
      'share-button': 'Share',
      'share-title': 'Share this mod',
      'share-copy': 'Copy link',
      'share-copied': 'Link copied!',
      'share-native': 'Share…',
      'share-qr-unavailable': 'The QR code could not be loaded.',
      'share-qr-label': 'QR code for the mod page',
      'mod-tuto-button': 'How to install',
      'similar-title': 'Similar mods',
      'gallery-prev': 'Previous image',
      'gallery-next': 'Next image',
      'gallery-image-alt': 'Preview image of',
      'tag-ores': 'Ores',
      'tag-tools': 'Tools',
      'tag-armor': 'Armor',
      'tag-weapons': 'Weapons',
      'tag-blocks': 'Blocks',
      'tag-glass': 'Glass',
      'tag-bricks': 'Bricks',
      'tag-items': 'Items',
      'tag-particles': 'Particles',
      'tag-visibility': 'Visibility',
      'tag-world': 'World',
      'tag-chest': 'Chest',
      'tag-textures': 'Textures',
      'tag-game': 'Game',
      'tag-animations': 'Animations',
      'tag-code': 'Code',
      'author-stat-mods': 'mods / texture packs',
      'author-stat-downloads': 'downloads',
      'author-stat-rating': 'average rating',
      'author-mods-title': 'Their mods and texture packs',
      'author-not-found': 'Author not found.',
      'tags-filter-label': 'Filter by tag:',
      'theme-label': 'Site theme',
      'theme-dark': 'Dark',
      'theme-light': 'Light',
      'theme-material': 'Material 3 Expressive'
    }
  };

  // Moteur de traduction : locales/<code>.json via i18n.js (une langue par fichier).
  // Le dictionnaire `translations` ci-dessus ne sert plus que de repli si i18n.js
  // n'a pas pu être chargé (CDN bloqué, fichier local manquant…).
  function t(key, vars) {
    if (window.i18n && window.i18n.t) {
      var value = window.i18n.t(key, vars);
      if (value !== key) return value;
    }
    var dict = translations[langCode()] || translations.fr || {};
    return dict[key] || (translations.fr && translations.fr[key]) || key;
  }

  function langCode() {
    return (window.i18n && window.i18n.lang) ? window.i18n.lang : 'fr';
  }

  // Balise de locale sûre pour Intl (formatage des nombres et des dates).
  function localeTag() {
    var code = langCode();
    try { new Date().toLocaleDateString(code); return code; } catch (e) { return 'en-US'; }
  }

  var mods = [];
  var loadError = false;
  var currentFilter = 'all';
  var currentSort = 'downloads-desc';
  var downloadCounts = {};
  var modReviewStats = {};

  var modsListEl = document.getElementById('mods-list');
  var modsCountEl = document.getElementById('mods-count');
  var searchInput = document.getElementById('search-input');
  var pageHome = document.getElementById('page-home');
  var pageDetail = document.getElementById('page-detail');
  var detailContent = document.getElementById('mod-detail-content');
  var backBtn = document.getElementById('back-btn');
  var pageAccount = document.getElementById('page-account');
  var pageProfile = document.getElementById('page-profile');
  var pageAuthor = document.getElementById('page-author');
  var authorContent = document.getElementById('author-profile-content');
  var filterButtons = document.querySelectorAll('.filter-btn');
  var activeFiltersEl = document.getElementById('active-filters');
  var currentAuthor = '';
  var lastListQuery = '';
  var galleryImages = [];
  var galleryIndex = 0;

  // ========== FAVORIS & TÉLÉCHARGÉS (localStorage) ==========

  var FAVORITES_KEY = 'multidb-favorites';
  var DOWNLOADED_KEY = 'multidb-downloaded';

  function readIdList(key) {
    try {
      var raw = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(raw) ? raw.filter(function (x) { return typeof x === 'string'; }) : [];
    } catch (e) { return []; }
  }

  function writeIdList(key, list) {
    try { localStorage.setItem(key, JSON.stringify(list)); } catch (e) { /* stockage indisponible */ }
  }

  var favoriteIds = readIdList(FAVORITES_KEY);
  var downloadedIds = readIdList(DOWNLOADED_KEY);

  function isFavorite(id) { return favoriteIds.indexOf(id) !== -1; }
  function isDownloaded(id) { return downloadedIds.indexOf(id) !== -1; }

  function setFavoriteButtonState(btn, id) {
    var fav = isFavorite(id);
    btn.classList.toggle('active', fav);
    btn.setAttribute('aria-pressed', fav ? 'true' : 'false');
    var label = btn.querySelector('.fav-toggle-label');
    if (label) label.textContent = fav ? t('favorites-remove') : t('favorites-add');
    btn.setAttribute('aria-label', fav ? t('favorites-remove') : t('favorites-add'));
  }

  function toggleFavorite(id) {
    if (!id) return;
    var idx = favoriteIds.indexOf(id);
    if (idx === -1) favoriteIds.push(id); else favoriteIds.splice(idx, 1);
    writeIdList(FAVORITES_KEY, favoriteIds);
    renderList(searchInput.value);
    syncListUrl();
    var favBtn = document.getElementById('fav-toggle-btn');
    if (favBtn && favBtn.getAttribute('data-fav-id') === id) setFavoriteButtonState(favBtn, id);
  }

  function markDownloaded(id) {
    if (!id || isDownloaded(id)) return;
    downloadedIds.push(id);
    writeIdList(DOWNLOADED_KEY, downloadedIds);
    renderList(searchInput.value);
    var badge = document.getElementById('mod-detail-downloaded');
    if (badge) badge.hidden = false;
  }

  // ========== TAGS ==========

  var KNOWN_TAGS = {
    ores: 1, tools: 1, armor: 1, weapons: 1, blocks: 1, glass: 1, bricks: 1,
    items: 1, particles: 1, visibility: 1, world: 1, chest: 1, textures: 1,
    game: 1, animations: 1, code: 1
  };

  function getModTags(mod) {
    if (!mod || !Array.isArray(mod.tags)) return [];
    return mod.tags.filter(function (tag) { return typeof tag === 'string' && tag; });
  }

  function tagLabel(tag) {
    if (KNOWN_TAGS[tag]) {
      var translated = t('tag-' + tag);
      if (translated !== 'tag-' + tag) return translated;
    }
    var str = String(tag || '');
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  function tagChipHtml(tag, extraClass) {
    return '<span class="tag-chip' + (extraClass ? ' ' + extraClass : '') +
      '">' + escapeHtml(tagLabel(tag)) + '</span>';
  }

  function getModImages(mod) {
    var list = [];
    if (mod && mod.image) list.push(mod.image);
    if (mod && Array.isArray(mod.images)) {
      mod.images.forEach(function (src) {
        if (typeof src === 'string' && src && list.indexOf(src) === -1) list.push(src);
      });
    }
    return list;
  }

  // ========== MISE À JOUR DE L'INTERFACE ==========

  function updateUILanguage() {
    document.getElementById('page-title').textContent = t('page-title');
    document.getElementById('page-description').content = t('page-description');
    document.getElementById('search-input').placeholder = t('search-placeholder');
    document.getElementById('hero-title').innerHTML = t('hero-title-start') + ' <span class="gradient-text">' + t('hero-title-gradient') + '</span>';
    document.getElementById('hero-subtitle').textContent = t('hero-subtitle');
    document.querySelectorAll('.filter-btn').forEach(function (btn) {
      var category = btn.getAttribute('data-category');
      if (category === 'all') btn.textContent = t('filter-all');
      else if (category === 'mod') btn.textContent = t('filter-mods');
      else if (category === 'texture') btn.textContent = t('filter-textures');
      else if (category === 'game') btn.textContent = t('filter-games');
      else if (category === 'server') {
        btn.textContent = t('filter-server-mods');
        btn.title = t('filter-server-mods-desc');
        btn.setAttribute('aria-label', t('filter-server-mods') + ' — ' + t('filter-server-mods-desc'));
      }
      else if (category === 'favorites') btn.innerHTML = iconLabel('heart', t('filter-favorites'));
    });
    var sortLabelEl = document.getElementById('sort-label');
    if (sortLabelEl) sortLabelEl.textContent = t('sort-label');
    var sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
      sortSelect.setAttribute('aria-label', t('sort-label'));
      document.querySelectorAll('#sort-select option').forEach(function (opt) {
        var sortValue = opt.getAttribute('data-value');
        if (sortValue) opt.textContent = t('sort-' + sortValue);
      });
    }
    document.getElementById('back-btn').innerHTML = iconLabel('arrow-left', t('back-button'));
    var authorBackLabel = document.getElementById('author-back-btn');
    if (authorBackLabel) authorBackLabel.innerHTML = iconLabel('arrow-left', t('back-button'));
    document.getElementById('footer-text').textContent = t('footer-text');
    document.getElementById('post-mod-btn').textContent = t('post-mod-button');
    document.getElementById('post-mod-title').textContent = t('post-mod-title');
    document.getElementById('post-mod-text').innerHTML = t('post-mod-text');
    document.getElementById('post-mod-close').setAttribute('aria-label', t('post-mod-close'));
    var betaTitleEl = document.getElementById('beta-popup-title');
    if (betaTitleEl) betaTitleEl.textContent = t('beta-popup-title');
    var betaTextEl = document.getElementById('beta-popup-text');
    if (betaTextEl) betaTextEl.textContent = t('beta-popup-text');
    var betaCloseEl = document.getElementById('beta-close');
    if (betaCloseEl) betaCloseEl.setAttribute('aria-label', t('post-mod-close'));
    var tutoBtn = document.getElementById('tuto-btn');
    if (tutoBtn) tutoBtn.innerHTML = iconLabel('book-open', t('tuto-button'));
    var surveyTextEl = document.getElementById('survey-text');
    if (surveyTextEl) surveyTextEl.textContent = t('survey-text');
    var surveyLinkEl = document.getElementById('survey-link');
    if (surveyLinkEl) surveyLinkEl.innerHTML = iconLabel('handshake', t('survey-btn'));
    var surveySkipEl = document.getElementById('survey-skip');
    if (surveySkipEl) surveySkipEl.textContent = t('survey-skip');
    var announcementTextEl = document.getElementById('announcement-text');
    if (announcementTextEl) announcementTextEl.innerHTML = t('announcement-text');
    var announcementBtnEl = document.getElementById('announcement-btn');
    if (announcementBtnEl) announcementBtnEl.innerHTML = '<span>' + escapeHtml(t('announcement-btn')) + '</span>' + icon('arrow-right');
    var surveyCloseEl = document.getElementById('survey-close');
    if (surveyCloseEl) surveyCloseEl.setAttribute('aria-label', t('post-mod-close'));
    applyAccountTranslations();
    if (typeof syncThemeButtons === 'function') syncThemeButtons();
  }


  // ========== UTILITAIRES ==========

  function escapeHtml(str) {
    var div = document.createElement('div');
    div.textContent = str == null ? '' : String(str);
    return div.innerHTML;
  }

  function icon(name) {
    return window.MDIcons ? window.MDIcons.svg(name) : '';
  }

  function iconLabel(name, text) {
    return icon(name) + '<span>' + escapeHtml(text) + '</span>';
  }

  function excerpt(text, max) {
    if (!text) return '';
    var clean = text.replace(/\s+/g, ' ').trim();
    if (clean.length <= max) return clean;
    return clean.slice(0, max).trim() + '…';
  }

  function findMod(id) {
    for (var i = 0; i < mods.length; i++) {
      if (mods[i].id === id) return mods[i];
    }
    return null;
  }

  function getLocalizedText(field) {
    if (typeof field === 'object' && field !== null) {
      // Description sous forme d'objet { fr, en } : on choisit la langue.
      return field[langCode()] || field.en || field.fr || '';
    }
    return field || '';
  }

  function getDownloadCount(mod) {
    if (!mod) return 0;
    var count = downloadCounts[mod.name];
    return typeof count === 'number' ? count : 0;
  }

  // Un mod marqué "new": true dans le catalogue est épinglé en tête de liste.
  function isNew(mod) {
    if (!mod) return false;
    return mod.new === true || mod.new === 'true';
  }

  // Un mod peut être en beta ("beta": true) : badge cliquable + pop-up d'avertissement.
  function isBeta(mod) {
    if (!mod) return false;
    return mod.beta === true || mod.beta === 'true';
  }

  // Catégories d'un mod : "categories": [...] (plusieurs) ou "category": "..." (une seule).
  function getModCategories(mod) {
    var result = [];
    if (!mod) return result;
    var add = function (value) {
      if (typeof value !== 'string') return;
      var cat = value.trim().toLowerCase();
      if (cat && result.indexOf(cat) === -1) result.push(cat);
    };
    if (Array.isArray(mod.categories)) mod.categories.forEach(add);
    if (Array.isArray(mod.category)) mod.category.forEach(add);
    else add(mod.category);
    return result;
  }

  // URL du dépôt Git fournie par l'index (repo, repository, github, git, source, repo_url).
  function getModRepo(mod) {
    if (!mod) return '';
    var fields = [mod.repo, mod.repository, mod.github, mod.git, mod.source, mod.repo_url];
    for (var i = 0; i < fields.length; i++) {
      if (typeof fields[i] === 'string' && /^https?:\/\//i.test(fields[i].trim())) {
        return fields[i].trim();
      }
    }
    return '';
  }

  function formatCount(count) {
    return count.toLocaleString(localeTag());
  }

  function getModRating(mod) {
    var stat = modReviewStats[mod.id];
    return (stat && stat.count) ? stat.avg : null;
  }

  function sortMods(arr) {
    return arr.slice().sort(function (a, b) {
      // Les mods marqués « Nouveau » passent toujours en premier, quel que soit le tri.
      var newA = isNew(a);
      var newB = isNew(b);
      if (newA !== newB) return newA ? -1 : 1;
      var diff;
      if (currentSort === 'rating-desc' || currentSort === 'rating-asc') {
        var ra = getModRating(a);
        var rb = getModRating(b);
        // Les mods sans note restent toujours en fin de liste.
        if (ra === null && rb === null) return a.name.localeCompare(b.name, localeTag());
        if (ra === null) return 1;
        if (rb === null) return -1;
        diff = currentSort === 'rating-asc' ? ra - rb : rb - ra;
      } else if (currentSort === 'downloads-asc') {
        diff = getDownloadCount(a) - getDownloadCount(b);
      } else if (currentSort === 'name-asc') {
        diff = a.name.localeCompare(b.name, localeTag());
      } else if (currentSort === 'name-desc') {
        diff = b.name.localeCompare(a.name, localeTag());
      } else {
        diff = getDownloadCount(b) - getDownloadCount(a);
      }
      if (diff !== 0) return diff;
      return a.name.localeCompare(b.name, localeTag());
    });
  }

  function downloadIcon() {
    return (
      '<svg class="dl-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>' +
      '<polyline points="7 10 12 15 17 10"/>' +
      '<line x1="12" y1="15" x2="12" y2="3"/>' +
      '</svg>'
    );
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand('copy');
        resolve();
      } catch (err) {
        reject(err);
      } finally {
        document.body.removeChild(textarea);
      }
    });
  }

  // ========== FILTRES PARTAGEABLES (URL) ==========

  var VALID_FILTERS = ['all', 'mod', 'texture', 'game', 'server', 'favorites'];

  function setFilterButtonsActive() {
    filterButtons.forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-category') === currentFilter);
    });
  }

  function applyListParams(search) {
    var params = new URLSearchParams(search || '');
    searchInput.value = params.get('q') || '';
    var cat = params.get('cat') || 'all';
    currentFilter = VALID_FILTERS.indexOf(cat) === -1 ? 'all' : cat;
    currentAuthor = params.get('author') || '';
    var sortSelect = document.getElementById('sort-select');
    var sort = params.get('sort') || '';
    var validSort = !!(sort && sortSelect && Array.prototype.some.call(sortSelect.options, function (opt) { return opt.value === sort; }));
    // Sans paramètre `sort` (ou avec une valeur invalide), on revient au tri
    // par défaut : sinon un ancien tri resterait appliqué à la liste et serait
    // réécrit dans l'URL au retour navigateur.
    currentSort = validSort ? sort : 'downloads-desc';
    if (sortSelect) sortSelect.value = currentSort;
    setFilterButtonsActive();
  }

  function buildListQuery() {
    var params = new URLSearchParams();
    var q = (searchInput.value || '').trim();
    if (q) params.set('q', q);
    if (currentFilter && currentFilter !== 'all') params.set('cat', currentFilter);
    if (currentAuthor) params.set('author', currentAuthor);
    if (currentSort && currentSort !== 'downloads-desc') params.set('sort', currentSort);
    var s = params.toString();
    return s ? '?' + s : '';
  }

  function syncListUrl() {
    if (modIdFromPath()) return;
    var hash = window.location.hash || '';
    if (hash && hash !== '#/') return;
    var query = buildListQuery();
    lastListQuery = query;
    try { history.replaceState({}, '', '/' + query); } catch (e) { /* ignore */ }
  }

  // Depuis une page mod, revient à la liste en gardant les filtres choisis.
  function goToListWithFilters() {
    if (modIdFromPath()) {
      var query = buildListQuery();
      try { history.pushState({}, '', '/' + query); } catch (e) { /* ignore */ }
      route();
    } else {
      renderList(searchInput.value);
      syncListUrl();
    }
  }

  function renderActiveFilters() {
    if (!activeFiltersEl) return;
    var html = '';
    if (currentAuthor) {
      html += '<span class="active-filter-chip"><span>' + escapeHtml(t('author-filter-label')) + ' : ' + escapeHtml(currentAuthor) + '</span>' +
        '<button type="button" class="active-filter-remove" data-remove-filter="author" aria-label="' + escapeHtml(t('filter-remove')) + '">' + icon('x') + '</button></span>';
    }
    activeFiltersEl.innerHTML = html;
    activeFiltersEl.hidden = !html;
  }

  // ========== RENDU DE LA LISTE ==========

  // Carte de mod réutilisée sur la liste et sur le profil d'un auteur.
  function buildModCardHtml(mod, index) {
    var desc = getLocalizedText(mod.description);
    var repoUrl = getModRepo(mod);
    return (
      '<div class="mod-card" role="button" tabindex="0" data-id="' +
      escapeHtml(mod.id) +
      '" style="animation-delay:' +
      Math.min(index * 0.05, 0.4) +
      's">' +
      '<img class="mod-card-image" src="' +
      escapeHtml(mod.image) +
      '" alt="" loading="lazy" onerror="this.style.visibility=\'hidden\'">' +
      '<span class="mod-card-body">' +
      '<span class="mod-card-title-row">' +
      '<span class="mod-card-title">' +
      escapeHtml(mod.name) +
      '</span>' +
      (isNew(mod) ? '<span class="mod-card-new-badge">' + t('new-badge') + '</span>' : '') +
      (isBeta(mod) ? '<button type="button" class="beta-badge" title="' + escapeHtml(t('beta-popup-title')) + '" aria-label="' + escapeHtml(t('beta-popup-title')) + '">' + escapeHtml(t('beta-badge')) + '</button>' : '') +
      (isDownloaded(mod.id) ? '<span class="mod-card-downloaded-badge">' + icon('check') + escapeHtml(t('downloaded-badge')) + '</span>' : '') +
      (isFavorite(mod.id) ? '<span class="mod-card-fav" role="img" title="' + escapeHtml(t('favorites-remove')) + '" aria-label="' + escapeHtml(t('favorites-remove')) + '">' + icon('heart') + '</span>' : '') +
      '</span>' +
      '<button type="button" class="mod-card-author author-link" data-author="' +
      escapeHtml(mod.author) +
      '">' + t('author-label') + ' ' +
      escapeHtml(mod.author) +
      '</button>' +
      '<span class="mod-card-excerpt">' +
      escapeHtml(excerpt(desc, 140)) +
      '</span>' +
      '<span class="mod-card-footer">' +
      buildRatingBadgeHtml(mod.id) +
      '<span class="mod-card-downloads">' +
      downloadIcon() +
      '<span class="dl-count">' +
      formatCount(getDownloadCount(mod)) +
      '</span>' +
      '</span>' +
      (repoUrl ? '<a class="mod-card-repo" href="' + escapeHtml(repoUrl) + '" target="_blank" rel="noopener noreferrer" title="' + escapeHtml(t('repo-button')) + '" aria-label="' + escapeHtml(t('repo-button')) + '">' + icon('link') + '<span>Git</span></a>' : '') +
      '</span>' +
      '</span>' +
      '</div>'
    );
  }

  function renderList(query) {
    var q = (query || '').trim().toLowerCase();

    var filtered = mods.filter(function (mod) {
      var tags = getModTags(mod);
      var matchesQuery = !q ||
        (mod.name || '').toLowerCase().indexOf(q) !== -1 ||
        (mod.author || '').toLowerCase().indexOf(q) !== -1 ||
        getLocalizedText(mod.description).toLowerCase().indexOf(q) !== -1 ||
        tags.some(function (tag) {
          return tag.toLowerCase().indexOf(q) !== -1 || tagLabel(tag).toLowerCase().indexOf(q) !== -1;
        });

      var matchesFilter = currentFilter === 'all' ||
        (currentFilter === 'favorites' ? isFavorite(mod.id) : getModCategories(mod).indexOf(currentFilter) !== -1);
      var matchesAuthor = !currentAuthor ||
        (mod.author || '').toLowerCase() === currentAuthor.toLowerCase();

      return matchesQuery && matchesFilter && matchesAuthor;
    });

    renderActiveFilters();

    if (mods.length === 0 && !loadError) {
      modsListEl.innerHTML =
        '<div class="loading-state"><div class="spinner"></div>' + t('loading-mods') + '</div>';
      modsCountEl.textContent = '';
      return;
    }

    if (loadError) {
      modsListEl.innerHTML =
        '<div class="error-state">' + t('error-load') + '</div>';
      modsCountEl.textContent = '';
      return;
    }

    var countText = filtered.length === 1 ? t('mod-found-singular') : t('mod-found-plural');
    modsCountEl.textContent = filtered.length + ' ' + countText;

    if (filtered.length === 0) {
      var emptyText = (currentFilter === 'favorites' && !q && !currentAuthor)
        ? t('favorites-empty')
        : t('no-results');
      modsListEl.innerHTML =
        '<div class="empty-state">' + emptyText + '</div>';
      return;
    }

    var html = sortMods(filtered)
      .map(function (mod, index) { return buildModCardHtml(mod, index); })
      .join('');

    modsListEl.innerHTML = html;
  }

  // ========== RENDU DU DÉTAIL ==========

  function renderSimilarMods(mod) {
    var container = document.getElementById('mod-similar-section');
    if (!container) return;
    var tags = getModTags(mod);
    var scored = mods.filter(function (m) { return m.id !== mod.id; })
      .map(function (m) {
        var score = 0;
        var sameCategory = getModCategories(m).some(function (cat) { return getModCategories(mod).indexOf(cat) !== -1; });
        if (sameCategory) score += 2;
        if (String(m.author || '').toLowerCase() === String(mod.author || '').toLowerCase()) score += 2;
        getModTags(m).forEach(function (tag) { if (tags.indexOf(tag) !== -1) score += 1; });
        return { mod: m, score: score };
      })
      .filter(function (x) { return x.score > 0; })
      .sort(function (a, b) {
        if (b.score !== a.score) return b.score - a.score;
        var d = getDownloadCount(b.mod) - getDownloadCount(a.mod);
        if (d !== 0) return d;
        return String(a.mod.name).localeCompare(String(b.mod.name), localeTag());
      })
      .slice(0, 2);

    if (!scored.length) {
      container.innerHTML = '';
      return;
    }

    container.innerHTML =
      '<h3 class="mod-similar-title">' + t('similar-title') + '</h3>' +
      '<div class="mod-similar-grid">' +
      scored.map(function (x) {
        var m = x.mod;
        return '<button type="button" class="mod-similar-card" data-similar-id="' + escapeHtml(m.id) + '">' +
          '<img class="mod-similar-image" src="' + escapeHtml(m.image) + '" alt="" loading="lazy" onerror="this.style.visibility=\'hidden\'">' +
          '<span class="mod-similar-name">' + escapeHtml(m.name) + '</span>' +
          '<span class="mod-similar-meta">' + t('author-label') + ' ' + escapeHtml(m.author) + '</span>' +
          '</button>';
      }).join('') +
      '</div>';
  }

  function renderDetail(id) {
    var mod = findMod(id);

    if (!mod) {
      detailContent.innerHTML =
        '<div class="error-state">' + t('mod-not-found') + '</div>';
      return;
    }

    var desc = getLocalizedText(mod.description);
    document.title = mod.name + ' — MultiDB';
    var descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.content = desc ? excerpt(desc, 160) : mod.name;
    var author = escapeHtml(mod.author);
    var name = escapeHtml(mod.name);
    var dlCount = getDownloadCount(mod);
    var ratingHtml = buildRatingBadgeHtml(mod.id);
    var discordHtml = '';

    if (mod.discord) {
      discordHtml =
        '<button type="button" class="btn-discord" id="discord-copy-btn" data-username="' +
        escapeHtml(mod.discord) +
        '">' +
        '<span class="discord-btn-label">' + t('discord-button') + '</span>' +
        '</button>';
    }

    var images = getModImages(mod);
    var hasGallery = images.length > 1;
    galleryImages = hasGallery ? images : [];
    galleryIndex = 0;

    var galleryHtml =
      '<div class="mod-gallery" id="mod-gallery">' +
      '<img class="mod-detail-banner' + (hasGallery ? ' mod-gallery-clickable' : '') + '" id="mod-gallery-main" src="' +
      escapeHtml(images[0] || '') +
      '" alt="' + escapeHtml(t('gallery-image-alt')) + ' ' + name + '"' +
      (hasGallery ? ' role="button" tabindex="0" data-gallery-open="0"' : '') +
      ' onerror="this.style.display=\'none\'">' +
      (hasGallery
        ? '<div class="mod-gallery-thumbs">' + images.map(function (src, i) {
          return '<button type="button" class="mod-gallery-thumb' + (i === 0 ? ' active' : '') +
            '" data-gallery-thumb="' + i + '" aria-label="' + escapeHtml(t('gallery-image-alt')) + ' ' + name + ' (' + (i + 1) + '/' + images.length + ')">' +
            '<img src="' + escapeHtml(src) + '" alt="" loading="lazy"></button>';
        }).join('') + '</div>'
        : '') +
      '</div>';

    var tags = getModTags(mod);
    var tagsHtml = tags.length
      ? '<div class="tag-list mod-detail-tags">' + tags.map(function (tag) { return tagChipHtml(tag, 'tag-chip-lg'); }).join('') + '</div>'
      : '';
    var fav = isFavorite(mod.id);
    var favLabel = fav ? t('favorites-remove') : t('favorites-add');
    var repoUrl = getModRepo(mod);
    var betaBadgeHtml = isBeta(mod)
      ? '<button type="button" class="beta-badge" title="' + escapeHtml(t('beta-popup-title')) + '" aria-label="' + escapeHtml(t('beta-popup-title')) + '">' + escapeHtml(t('beta-badge')) + '</button>'
      : '';
    var repoHtml = repoUrl
      ? '<a class="btn btn-ghost repo-btn" href="' + escapeHtml(repoUrl) + '" target="_blank" rel="noopener noreferrer" title="' + escapeHtml(t('repo-button')) + '">' + iconLabel('link', t('repo-button')) + '</a>'
      : '';

    detailContent.innerHTML =
      galleryHtml +
      '<h1 class="mod-detail-title">' +
      name +
      '</h1>' +
      '<div class="mod-detail-meta">' +
      '<button type="button" class="mod-detail-author author-link" data-author="' + escapeHtml(mod.author) + '">' +
      t('author-label') + ' ' + author +
      '</button>' +
      '<span class="mod-detail-downloads">' +
      downloadIcon() +
      '<span class="dl-count">' +
      formatCount(dlCount) +
      '</span> ' +
      (dlCount === 1 ? t('downloads-label-singular') : t('downloads-label-plural')) +
      '</span>' +
      '<span class="mod-detail-downloaded" id="mod-detail-downloaded"' + (isDownloaded(mod.id) ? '' : ' hidden') + '>' + icon('check') + '<span>' + escapeHtml(t('downloaded-badge')) + '</span></span>' +
      betaBadgeHtml +
      ratingHtml +
      discordHtml +
      '</div>' +
      tagsHtml +
      '<div class="mod-detail-description">' +
      '<h3>' + t('description-title') + '</h3>' +
      '<p>' +
      escapeHtml(desc) +
      '</p>' +
      '</div>' +
      '<div class="mod-detail-actions">' +
      '<a class="btn btn-primary download-btn" href="' +
      escapeHtml(mod.download) +
      '" data-file="' +
      escapeHtml(mod.name) +
      '" data-mod-id="' +
      escapeHtml(mod.id) +
      '">' + t('download-button') + '</a>' +
      '<button type="button" class="btn btn-ghost fav-toggle-btn' + (fav ? ' active' : '') + '" id="fav-toggle-btn" data-fav-id="' + escapeHtml(mod.id) +
      '" aria-pressed="' + (fav ? 'true' : 'false') + '" aria-label="' + escapeHtml(favLabel) + '">' +
      '<span class="fav-icon">' + icon('heart') + '</span> <span class="fav-toggle-label">' + escapeHtml(favLabel) + '</span></button>' +
      '<button type="button" class="btn btn-ghost" id="share-btn" data-share-id="' + escapeHtml(mod.id) + '">' + iconLabel('link', t('share-button')) + '</button>' +
      '<a class="btn btn-ghost" id="mod-tuto-btn" href="/tuto.html?mod=' + encodeURIComponent(mod.id) + '">' + iconLabel('book-open', t('mod-tuto-button')) + '</a>' +
      repoHtml +
      '</div>' +
      '<div id="mod-similar-section" class="mod-similar-section"></div>' +
      '<div id="mod-reviews-section" class="mod-reviews-section"></div>';

    renderSimilarMods(mod);
    renderReviewsSection(mod.id);
  }

  // ========== PROFIL D'UN AUTEUR ==========

  function authorFromHash() {
    var match = (window.location.hash || '').match(/^#\/auteur\/(.+)$/);
    if (!match) return null;
    try { return decodeURIComponent(match[1]); } catch (e) { return match[1]; }
  }

  function modsByAuthor(author) {
    var key = String(author || '').toLowerCase();
    return mods.filter(function (m) {
      return String(m.author || '').toLowerCase() === key;
    });
  }

  function renderAuthorPage(author) {
    if (!authorContent) return;
    var list = modsByAuthor(author);
    if (!list.length) {
      authorContent.innerHTML = '<div class="empty-state">' + escapeHtml(t('author-not-found')) + '</div>';
      document.title = 'MultiDB';
      return;
    }

    // Graphie la plus fréquente du nom (ex. Aurelmattnath / aurelmattnath).
    var names = {};
    list.forEach(function (m) {
      var n = String(m.author || '');
      names[n] = (names[n] || 0) + 1;
    });
    var displayName = Object.keys(names).sort(function (a, b) { return names[b] - names[a]; })[0] || author;

    var totalDownloads = 0;
    var ratingSum = 0;
    var ratingCount = 0;
    list.forEach(function (m) {
      totalDownloads += getDownloadCount(m);
      var stat = modReviewStats[m.id];
      if (stat && stat.count) {
        ratingSum += stat.avg * stat.count;
        ratingCount += stat.count;
      }
    });
    var avgRating = ratingCount ? ratingSum / ratingCount : null;

    var cards = sortMods(list)
      .map(function (mod, index) { return buildModCardHtml(mod, index); })
      .join('');

    authorContent.innerHTML =
      '<div class="author-profile-head">' +
      '<h1 class="author-profile-name">' + escapeHtml(displayName) + '</h1>' +
      '<div class="author-profile-stats">' +
      '<div class="author-stat"><span class="author-stat-value">' + list.length + '</span><span class="author-stat-label">' + escapeHtml(t('author-stat-mods')) + '</span></div>' +
      '<div class="author-stat"><span class="author-stat-value">' + formatCount(totalDownloads) + '</span><span class="author-stat-label">' + escapeHtml(t('author-stat-downloads')) + '</span></div>' +
      '<div class="author-stat"><span class="author-stat-value">' + (avgRating === null ? '—' : icon('star') + ' ' + avgRating.toFixed(1)) + '</span><span class="author-stat-label">' + escapeHtml(t('author-stat-rating')) + (ratingCount ? ' (' + ratingCount + ')' : '') + '</span></div>' +
      '</div>' +
      '</div>' +
      '<h2 class="author-mods-title">' + escapeHtml(t('author-mods-title')) + '</h2>' +
      '<div class="mods-list author-mods-list">' + cards + '</div>';

    var backLabel = document.getElementById('author-back-btn');
    if (backLabel) backLabel.innerHTML = iconLabel('arrow-left', t('back-button'));
    document.title = displayName + ' — MultiDB';
  }

  function navigateToAuthor(author) {
    if (!author) return;
    var search = modIdFromPath() ? lastListQuery : (window.location.search || '');
    var hash = '#/auteur/' + encodeURIComponent(author);
    try { history.pushState({}, '', '/' + search + hash); } catch (e) { window.location.hash = hash; }
    route();
  }

  // ========== ROUTAGE ==========

  function showPage(name) {
    [pageHome, pageDetail, pageAccount, pageProfile, pageAuthor].forEach(function (page) {
      if (page) page.classList.remove('active');
    });
    var target = name === 'detail' ? pageDetail
      : name === 'account' ? pageAccount
        : name === 'profile' ? pageProfile
          : name === 'author' ? pageAuthor
            : pageHome;
    if (target) target.classList.add('active');
  }

  // Lien de mod lisible par les réseaux sociaux : /mod/<id>
  function modIdFromPath() {
    var match = window.location.pathname.match(/^\/mod\/([^/]+)\/?$/);
    if (!match) return null;
    try { return decodeURIComponent(match[1]); } catch (e) { return match[1]; }
  }

  function currentModId() {
    var pathId = modIdFromPath();
    if (pathId) return pathId;
    var hash = window.location.hash || '';
    var match = hash.match(/^#\/mod\/(.+)$/);
    return match ? decodeURIComponent(match[1]) : null;
  }

  function renderModRoute(id) {
    showPage('detail');
    renderDetail(id);
    window.scrollTo(0, 0);
  }

  function navigateToMod(id) {
    var url = '/mod/' + encodeURIComponent(id);
    if (window.location.pathname + window.location.hash !== url) {
      try { history.pushState({}, '', url); } catch (e) { /* ignore */ }
    }
    renderModRoute(id);
  }

  function navigateHome() {
    if (modIdFromPath() || authorFromHash()) {
      // Depuis une page mod, la query de la liste n'est plus dans l'URL ;
      // depuis une page auteur, elle y est encore. On garde l'état le plus récent.
      var query = modIdFromPath() ? lastListQuery : (window.location.search || lastListQuery);
      try { history.pushState({}, '', '/' + query); } catch (e) { /* ignore */ }
      route();
    } else if ((window.location.hash || '') !== '#/') {
      window.location.hash = '#/';
    } else {
      route();
    }
  }

  function route() {
    var hash = window.location.hash || '';
    var pathId = modIdFromPath();

    // Page mod : /mod/<id>
    if (pathId && (!hash || hash === '#/')) {
      if (hash === '#/') {
        try { history.replaceState({}, '', '/'); } catch (e) { /* ignore */ }
      }
      renderModRoute(pathId);
      return;
    }

    // Ancien lien #/mod/<id> : réécrit en /mod/<id> pour être partageable.
    var modMatch = hash.match(/^#\/mod\/(.+)$/);
    if (modMatch) {
      var legacyId = decodeURIComponent(modMatch[1]);
      try { history.replaceState({}, '', '/mod/' + encodeURIComponent(legacyId)); } catch (e) { /* ignore */ }
      renderModRoute(legacyId);
      return;
    }

    // On quitte une page mod : retire /mod/<id> de l'URL.
    if (pathId) {
      try { history.replaceState({}, '', '/' + hash); } catch (e) { /* ignore */ }
    }

    // Hors page mod, l'URL est la source de vérité pour la recherche, les
    // filtres et le tri (liste, auteur, compte, profil) : on la réapplique
    // pour que rechargement et retour/avance navigateur restent cohérents.
    applyListParams(window.location.search);
    lastListQuery = buildListQuery();

    var authorName = authorFromHash();
    if (authorName) {
      showPage('author');
      renderAuthorPage(authorName);
      window.scrollTo(0, 0);
      return;
    }

    if (hash === '#/compte') {
      showPage('account');
      resetAuthForms();
      // Un code 2FA est encore attendu : on garde l'écran de vérification.
      if (mfaBlocked()) {
        var mfaState = Deblock.getMfaState ? Deblock.getMfaState() : { factorId: null };
        showMfaGate(mfaState.factorId || null);
      }
      document.title = t('account-login-title') + ' — MultiDB';
      window.scrollTo(0, 0);
      return;
    }

    if (hash === '#/profil') {
      showPage('profile');
      refreshProfileData();
      document.title = t('profile-title') + ' — MultiDB';
      window.scrollTo(0, 0);
      // La session Supabase peut ne pas être encore restaurée : on attend
      // que le module soit prêt avant de renvoyer vers la connexion.
      if (window.Deblock) {
        Deblock.ready().then(function () {
          var ok = Deblock.isLoggedIn ? Deblock.isLoggedIn() : !!Deblock.getUser();
          if (!ok || mfaBlocked()) window.location.hash = '#/compte';
          else refreshProfileData();
        });
      }
      return;
    }

    showPage('home');
    document.title = t('page-title');
    var homeDescMeta = document.getElementById('page-description');
    if (homeDescMeta) homeDescMeta.content = t('page-description');
    applyListParams(window.location.search);
    renderList(searchInput.value);
    syncListUrl();
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', route);
  window.addEventListener('popstate', route);

  // ========== COMPTE DEBLOCK (SUPABASE AUTH) ==========

  function supabaseUrl() {
    return (window.Deblock && Deblock.getSupabaseUrl)
      ? Deblock.getSupabaseUrl()
      : 'https://rdtvftclctwfqtpkbzlf.supabase.co';
  }

  function getApiHeaders() {
    if (window.Deblock && Deblock.getApiHeaders) return Deblock.getApiHeaders();
    return { 'Content-Type': 'application/json' };
  }

  function applyAccountTranslations() {
    var setText = function (id, key) {
      var el = document.getElementById(id);
      if (el) el.textContent = t(key);
    };
    var setHtml = function (id, key) {
      var el = document.getElementById(id);
      if (el) el.innerHTML = t(key);
    };
    var setPlaceholder = function (id, key) {
      var el = document.getElementById(id);
      if (el) el.placeholder = t(key);
    };

    // Widget d'en-tête
    setText('deblock-btn-label', 'account-login');

    // Page compte
    setText('account-hero-title', 'account-hero-title');
    setText('account-hero-sub', 'account-hero-sub');
    setText('account-login-title', 'account-login-title');
    setText('account-email-label', 'account-email');
    setText('account-password-label', 'account-password');
    setText('deblock-login-submit', 'account-login-btn');
    setText('account-no-account', 'account-no-account');
    setText('deblock-show-signup', 'account-create');
    setText('deblock-show-forgot', 'account-forgot');
    setText('account-signup-title', 'account-signup-title');
    setText('account-pseudo-label', 'account-pseudo');
    setText('account-signup-email-label', 'account-email');
    setText('account-signup-password-label', 'account-password');
    setText('account-confirm-label', 'account-confirm-password');
    setHtml('account-consent', 'account-consent');
    setText('account-info-note-login', 'account-shared-note');
    setText('account-info-note-signup', 'account-shared-note');
    setText('deblock-signup-submit', 'account-signup-btn');
    setText('account-has-account', 'account-has-account');
    setText('deblock-show-login', 'account-login');
    setText('account-forgot-title', 'account-forgot-title');
    setText('account-forgot-email-label', 'account-email');
    setText('deblock-forgot-submit', 'account-send-reset');
    var backLoginEl = document.getElementById('deblock-back-to-login');
    if (backLoginEl) backLoginEl.innerHTML = iconLabel('arrow-left', t('account-back-login'));
    setText('account-loading-text', 'account-loading');
    setPlaceholder('deblock-signup-pseudo', 'account-pseudo-placeholder');

    // Écran 2FA à la connexion
    setText('account-mfa-title', 'mfa-login-title');
    setText('account-mfa-hint', 'mfa-login-hint');
    setText('account-mfa-code-label', 'mfa-code');
    setText('deblock-mfa-submit', 'mfa-verify');
    setText('deblock-mfa-retry', 'mfa-retry');
    setText('deblock-mfa-cancel', 'mfa-logout');

    // Page profil
    setText('profile-title', 'profile-title');
    setText('profile-subtitle', 'profile-subtitle');
    setText('profile-avatar-title', 'profile-avatar');
    setText('profile-avatar-hint', 'profile-avatar-hint');
    setText('profile-avatar-save', 'profile-avatar-save');
    setText('profile-avatar-remove', 'profile-avatar-remove');
    setText('profile-pseudo-title', 'profile-pseudo');
    setText('profile-save-pseudo', 'profile-save');
    setText('profile-email-title', 'profile-email');
    setText('profile-save-email', 'profile-save');
    setText('profile-password-title', 'profile-password');
    setText('profile-save-password', 'profile-save');
    setText('profile-logout-title', 'profile-logout');
    setText('deblock-logout-btn', 'profile-logout-btn');
    setText('profile-delete-title', 'profile-delete-title');
    setText('profile-delete-text', 'profile-delete-text');
    setText('profile-delete-btn', 'profile-delete-btn');
    setText('profile-delete-cancel', 'profile-delete-cancel');
    setText('profile-delete-confirm', 'profile-delete-confirm-btn');
    setPlaceholder('profile-pseudo', 'profile-pseudo-placeholder');
    setPlaceholder('profile-new-password', 'profile-new-password');
    setPlaceholder('profile-confirm-password', 'profile-confirm-password');

    // Carte double authentification (profil)
    setText('profile-mfa-title', 'mfa-title');
    setText('profile-mfa-hint', 'mfa-hint');
    setText('profile-mfa-badge', 'mfa-on');
    setText('mfa-start-btn', 'mfa-start');
    setText('mfa-step1', 'mfa-step1');
    setText('mfa-step2', 'mfa-step2');
    setText('mfa-secret-label', 'mfa-secret-label');
    setText('mfa-setup-code-label', 'mfa-code');
    setText('mfa-setup-submit', 'mfa-confirm');
    setText('mfa-cancel-btn', 'mfa-cancel');
    setText('mfa-disable-hint', 'mfa-disable-hint');
    setText('mfa-disable-code-label', 'mfa-code');
    setText('mfa-disable-btn', 'mfa-disable');
  }

  function resetAuthForms() {
    var loginMode = document.getElementById('deblock-login-mode');
    var signupMode = document.getElementById('deblock-signup-mode');
    var forgotMode = document.getElementById('deblock-forgot-mode');
    var mfaMode = document.getElementById('deblock-mfa-mode');
    var loading = document.getElementById('deblock-auth-loading');
    var err = document.getElementById('deblock-login-error');
    if (loginMode) loginMode.hidden = false;
    if (signupMode) signupMode.hidden = true;
    if (forgotMode) forgotMode.hidden = true;
    if (mfaMode) mfaMode.hidden = true;
    if (loading) loading.hidden = true;
    if (err) err.hidden = true;
    ['deblock-email', 'deblock-password', 'deblock-signup-pseudo', 'deblock-signup-email',
      'deblock-signup-password', 'deblock-signup-confirm', 'deblock-forgot-email', 'deblock-mfa-code'
    ].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.value = '';
    });
    var consent = document.getElementById('deblock-signup-consent');
    if (consent) consent.checked = false;
  }

  function openAccountPage() {
    if ((window.location.hash || '') === '#/compte') {
      resetAuthForms();
    } else {
      window.location.hash = '#/compte';
    }
  }

  function showLoginError(msg, isSuccess) {
    var errEl = document.getElementById('deblock-login-error');
    if (!errEl) return;
    errEl.innerHTML = iconLabel(isSuccess ? 'circle-check' : 'circle-alert', msg);
    errEl.style.color = isSuccess ? 'var(--green)' : '';
    errEl.hidden = false;
  }

  function showAuthLoading(show) {
    var loading = document.getElementById('deblock-auth-loading');
    var loginMode = document.getElementById('deblock-login-mode');
    var signupMode = document.getElementById('deblock-signup-mode');
    var forgotMode = document.getElementById('deblock-forgot-mode');
    var mfaMode = document.getElementById('deblock-mfa-mode');
    if (loading) loading.hidden = !show;
    if (loginMode) loginMode.hidden = show;
    if (signupMode) signupMode.hidden = true;
    if (forgotMode) forgotMode.hidden = true;
    if (mfaMode) mfaMode.hidden = true;
  }

  function updateDeblockUI() {
    var loginBtn = document.getElementById('deblock-login-btn');
    var userInfo = document.getElementById('deblock-user-info');
    var avatarEl = document.getElementById('deblock-avatar');
    var usernameEl = document.getElementById('deblock-username');
    // Tant que le code 2FA n'est pas validé, isLoggedIn() est faux : le site
    // se comporte comme si l'utilisateur n'était pas connecté.
    var loggedIn = window.Deblock
      ? (typeof Deblock.isLoggedIn === 'function' ? Deblock.isLoggedIn() : !!Deblock.getUser())
      : false;
    var user = loggedIn && window.Deblock ? Deblock.getUser() : null;

    if (user) {
      if (loginBtn) loginBtn.style.display = 'none';
      if (userInfo) {
        userInfo.removeAttribute('hidden');
        userInfo.style.display = 'flex';
      }
      if (avatarEl) {
        setImageSrcSafely(avatarEl, Deblock.getAvatarUrl());
        avatarEl.alt = Deblock.getDisplayName();
      }
      if (usernameEl) usernameEl.textContent = Deblock.getDisplayName();
    } else {
      if (loginBtn) loginBtn.style.display = '';
      if (avatarEl) setImageSrcSafely(avatarEl, '');
      if (userInfo) {
        userInfo.setAttribute('hidden', '');
        userInfo.style.display = 'none';
      }
    }

    // Rafraîchit le formulaire d'avis / la page profil selon la route courante.
    var hash = window.location.hash || '';
    var routeModId = currentModId();
    if (routeModId) renderReviewsSection(routeModId);
    if (hash === '#/profil') {
      if (user) refreshProfileData();
      else window.location.hash = '#/compte';
    }
  }

  // ========== DOUBLE AUTHENTIFICATION (TOTP) ==========

  /* L'état de blocage vient de deblock-auth.js (source de vérité unique) :
     Deblock.isMfaPending(). L'interface ne fait que l'afficher. */
  var mfaPendingFactor = null;

  function mfaApi() { return window.DeblockMFA || null; }

  /* true quand une session existe mais que le code 2FA n'est pas validé */
  function mfaBlocked() {
    return !!(window.Deblock && typeof Deblock.isMfaPending === 'function' && Deblock.isMfaPending());
  }

  function mfaErrorText(err) {
    var msg = String((err && err.code) || '') + ' ' + String((err && err.message) || '');
    if (/invalid_totp|mfa_verification_failed|invalid totp|invalid code|mfa challenge/i.test(msg)) return t('mfa-bad-code');
    return t('mfa-error');
  }

  function showMfaError(msg) {
    var errEl = document.getElementById('deblock-login-error');
    if (!errEl) return;
    errEl.textContent = msg;
    errEl.hidden = false;
  }

  /* Affiche l'écran 2FA et masque les autres modes de la page compte. */
  function showMfaGate(factorId) {
    mfaPendingFactor = factorId || null;
    ['deblock-login-mode', 'deblock-signup-mode', 'deblock-forgot-mode', 'deblock-auth-loading'
    ].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.hidden = true;
    });
    var mfaMode = document.getElementById('deblock-mfa-mode');
    if (mfaMode) mfaMode.hidden = false;
    var err = document.getElementById('deblock-login-error');
    if (err) err.hidden = true;
    var codeEl = document.getElementById('deblock-mfa-code');
    if (codeEl) {
      codeEl.value = '';
      if (mfaPendingFactor) setTimeout(function () { try { codeEl.focus(); } catch (e) {} }, 60);
    }
    // Fail-closed sans facteur identifié : on explique et on propose de réessayer.
    if (!mfaPendingFactor) showMfaError(t('mfa-error'));
  }

  function closeMfaGate() {
    mfaPendingFactor = null;
    var mfaMode = document.getElementById('deblock-mfa-mode');
    if (mfaMode) mfaMode.hidden = true;
    var err = document.getElementById('deblock-login-error');
    if (err) err.hidden = true;
  }

  /* Affiche l'écran de code si l'authentification est en attente de 2FA.
     Renvoie true quand l'écran de vérification est affiché. */
  function syncMfaGate() {
    if (!mfaBlocked()) { closeMfaGate(); return false; }
    var state = (window.Deblock && Deblock.getMfaState) ? Deblock.getMfaState() : { factorId: null };
    if ((window.location.hash || '') !== '#/compte') {
      // route() affichera l'écran de vérification.
      window.location.hash = '#/compte';
    } else {
      showPage('account');
      document.title = t('account-login-title') + ' — MultiDB';
      showMfaGate(state.factorId || null);
    }
    return true;
  }

  /* Recalcule l'état 2FA puis applique l'interface.
     Renvoie true si l'écran de code est affiché. */
  function gateMfa() {
    if (!window.Deblock || typeof Deblock.refreshMfaState !== 'function') return Promise.resolve(false);
    return Deblock.refreshMfaState().then(function () {
      return syncMfaGate();
    }).catch(function () {
      // Fail-closed : en cas de doute, on demande le code.
      if (mfaBlocked()) { syncMfaGate(); return true; }
      return false;
    });
  }

  var deblockAuthInitialized = false;

  function initDeblockAuth() {
    if (deblockAuthInitialized || !window.Deblock) return;
    deblockAuthInitialized = true;

    Deblock.ready().then(function () {
      updateDeblockUI();
      initProfilePage();
      refreshProfileData();
      // Arrivée depuis un autre site Deblock avec les jetons dans l'URL, refresh
      // de page, session restaurée : même contrôle, l'écran de code s'affiche
      // tant que l'état 2FA est en attente.
      return gateMfa();
    });

    Deblock.onAuthStateChanged(function () {
      updateDeblockUI();
      // Un refresh de jeton ou un autre onglet peut changer l'état 2FA.
      syncMfaGate();
    });

    if (typeof Deblock.onMfaStateChanged === 'function') {
      Deblock.onMfaStateChanged(function () {
        updateDeblockUI();
        syncMfaGate();
      });
    }

    // ── Navigation / basculement de mode ──
    document.addEventListener('click', function (e) {
      if (e.target.closest('#deblock-login-btn')) {
        e.preventDefault();
        if (Deblock.getUser()) return;
        openAccountPage();
      }

      if (e.target.closest('#deblock-logout-btn')) {
        Deblock.logout().then(function () {
          closeMfaGate();
          window.location.hash = '#/';
        }).catch(console.error);
      }

      if (e.target.closest('#deblock-mfa-cancel')) {
        e.preventDefault();
        // Pas de code, pas de session : on ferme la session en attente.
        mfaPendingFactor = null;
        Deblock.logout().then(function () {
          closeMfaGate();
          resetAuthForms();
        }).catch(function () {
          closeMfaGate();
          resetAuthForms();
        });
      }

      if (e.target.closest('#deblock-mfa-retry')) {
        e.preventDefault();
        // L'état a pu échouer (réseau) : on le recalcule et on réaffiche.
        gateMfa();
      }

      if (e.target.closest('#deblock-show-signup')) {
        e.preventDefault();
        document.getElementById('deblock-login-mode').hidden = true;
        document.getElementById('deblock-signup-mode').hidden = false;
        document.getElementById('deblock-login-error').hidden = true;
        ['deblock-signup-pseudo', 'deblock-signup-email', 'deblock-signup-password', 'deblock-signup-confirm'].forEach(function (id) {
          var el = document.getElementById(id);
          if (el) el.value = '';
        });
      }

      if (e.target.closest('#deblock-show-login')) {
        e.preventDefault();
        document.getElementById('deblock-signup-mode').hidden = true;
        document.getElementById('deblock-login-mode').hidden = false;
        document.getElementById('deblock-login-error').hidden = true;
      }

      if (e.target.closest('#deblock-show-forgot')) {
        e.preventDefault();
        document.getElementById('deblock-login-mode').hidden = true;
        document.getElementById('deblock-forgot-mode').hidden = false;
        document.getElementById('deblock-login-error').hidden = true;
        document.getElementById('deblock-forgot-email').value = '';
      }

      if (e.target.closest('#deblock-back-to-login')) {
        e.preventDefault();
        document.getElementById('deblock-forgot-mode').hidden = true;
        document.getElementById('deblock-login-mode').hidden = false;
        document.getElementById('deblock-login-error').hidden = true;
      }

      if (e.target.closest('#deblock-password-toggle')) {
        e.preventDefault();
        var pwInput = document.getElementById('deblock-password');
        var toggle = e.target.closest('#deblock-password-toggle');
        if (!pwInput || !toggle) return;
        if (pwInput.type === 'password') {
          pwInput.type = 'text';
          toggle.innerHTML = icon('eye-off');
        } else {
          pwInput.type = 'password';
          toggle.innerHTML = icon('eye');
        }
      }
    });

    // ── Connexion ──
    var loginSubmit = document.getElementById('deblock-login-submit');
    if (loginSubmit) loginSubmit.addEventListener('click', async function () {
      var email = (document.getElementById('deblock-email').value || '').trim();
      var password = document.getElementById('deblock-password').value;
      if (!email || !password) { showLoginError(t('account-err-fill')); return; }
      showAuthLoading(true);
      try {
        await Deblock.login(email, password);
        // Compte avec 2FA : le code est demandé avant d'ouvrir la session.
        var needsCode = await gateMfa();
        if (needsCode) return;
        showAuthLoading(false);
        window.location.hash = '#/';
      } catch (err) {
        showAuthLoading(false);
        showLoginError(err.message || t('account-err-login'));
      }
    });

    // ── Code 2FA à la connexion ──
    var mfaSubmit = document.getElementById('deblock-mfa-submit');
    if (mfaSubmit) mfaSubmit.addEventListener('click', async function () {
      var codeEl = document.getElementById('deblock-mfa-code');
      var code = String(codeEl ? codeEl.value : '').replace(/\s+/g, '');
      var api = mfaApi();
      if (!/^\d{6}$/.test(code)) { showMfaError(t('mfa-need-code')); return; }
      if (!mfaPendingFactor && window.Deblock && Deblock.getMfaState) {
        // L'écran a pu être affiché avant que l'état ne soit complet.
        mfaPendingFactor = Deblock.getMfaState().factorId || null;
      }
      if (!api || !mfaPendingFactor) { showMfaError(t('mfa-error')); return; }
      mfaSubmit.disabled = true;
      try {
        await api.verify(mfaPendingFactor, code);
        if (codeEl) codeEl.value = '';
        closeMfaGate();
        window.location.hash = '#/';
      } catch (err) {
        showMfaError(mfaErrorText(err));
      } finally {
        mfaSubmit.disabled = false;
      }
    });

    var mfaCodeEl = document.getElementById('deblock-mfa-code');
    if (mfaCodeEl) mfaCodeEl.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') document.getElementById('deblock-mfa-submit').click();
    });

    // ── Actions bloquées tant que le code n'est pas validé ──
    if (typeof Deblock.onMfaStateChanged === 'function') {
      Deblock.onMfaStateChanged(function () {
        // Réaffiche les avis (formulaire ou invite) selon le nouvel état.
        var routeModId = currentModId();
        if (routeModId) renderReviewsSection(routeModId);
      });
    }

    // ── Inscription ──
    var signupSubmit = document.getElementById('deblock-signup-submit');
    if (signupSubmit) signupSubmit.addEventListener('click', async function () {
      var pseudo = (document.getElementById('deblock-signup-pseudo').value || '').trim();
      var email = (document.getElementById('deblock-signup-email').value || '').trim();
      var password = document.getElementById('deblock-signup-password').value;
      var confirm = document.getElementById('deblock-signup-confirm').value;
      if (!email || !password) { showLoginError(t('account-err-fill')); return; }
      if (password.length < 6) { showLoginError(t('account-err-password-short')); return; }
      if (password !== confirm) { showLoginError(t('account-err-password-match')); return; }
      var consent = document.getElementById('deblock-signup-consent');
      if (consent && !consent.checked) { showLoginError(t('account-err-consent')); return; }
      showAuthLoading(true);
      try {
        await Deblock.signUp(email, password, pseudo || null);
        showAuthLoading(false);
        showLoginError(t('account-signup-success'), true);
      } catch (err) {
        showAuthLoading(false);
        showLoginError(err.message || t('account-err-signup'));
      }
    });

    // ── Mot de passe oublié ──
    var forgotSubmit = document.getElementById('deblock-forgot-submit');
    if (forgotSubmit) forgotSubmit.addEventListener('click', async function () {
      var email = (document.getElementById('deblock-forgot-email').value || '').trim();
      if (!email) { showLoginError(t('account-err-email')); return; }
      showAuthLoading(true);
      try {
        await Deblock.sendMagicLink(email);
        showAuthLoading(false);
        resetAuthForms();
        window.location.hash = '#/';
      } catch (err) {
        showAuthLoading(false);
        showLoginError(err.message || t('account-err-send'));
      }
    });

    // ── Touche Entrée ──
    var pwEl = document.getElementById('deblock-password');
    if (pwEl) pwEl.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') document.getElementById('deblock-login-submit').click();
    });
    var confirmEl = document.getElementById('deblock-signup-confirm');
    if (confirmEl) confirmEl.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') document.getElementById('deblock-signup-submit').click();
    });
    var forgotEl = document.getElementById('deblock-forgot-email');
    if (forgotEl) forgotEl.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') document.getElementById('deblock-forgot-submit').click();
    });
  }

  // ========== PAGE PROFIL ==========

  var profilePageInitialized = false;

  /* Affecte l'URL d'une <img> sans déclencher de boucle de chargement.
     Réaffecter `src` relance TOUJOURS le chargement, même avec la même valeur ;
     et une valeur vide se résout vers l'URL de la page (document HTML), donc le
     navigateur émet « error » à chaque fois. Si le gestionnaire d'erreur
     réaffecte `src`, on entre dans une boucle infinie à ~10 000 itérations par
     seconde (CPU à 100 %, RAM qui explose, page qui ne finit jamais de charger).
     Ici : on détache le gestionnaire avant toute affectation, on n'écrit jamais
     une valeur vide et on ne réaffecte pas une URL déjà en place. */
  function setImageSrcSafely(img, url) {
    if (!img) return;
    img.onerror = null;
    if (url) {
      img.onerror = function () {
        // Image cassée : on retire la source, sans relancer de chargement.
        img.onerror = null;
        img.removeAttribute('src');
      };
      if (img.getAttribute('src') !== url) img.src = url;
    } else if (img.hasAttribute('src')) {
      img.removeAttribute('src');
    }
  }

  function refreshProfileData() {
    if (!window.Deblock) return;
    var user = Deblock.getUser();
    if (!user) return;
    var pseudoInput = document.getElementById('profile-pseudo');
    var emailInput = document.getElementById('profile-email');
    if (pseudoInput) pseudoInput.value = Deblock.getDisplayName() || '';
    if (emailInput) emailInput.value = user.email || '';
    setImageSrcSafely(document.getElementById('profile-avatar-preview'), Deblock.getAvatarUrl());
    var newPwdInput = document.getElementById('profile-new-password');
    var confirmPwdInput = document.getElementById('profile-confirm-password');
    if (newPwdInput) newPwdInput.value = '';
    if (confirmPwdInput) confirmPwdInput.value = '';
    var deleteBtn = document.getElementById('profile-delete-btn');
    var deleteCancel = document.getElementById('profile-delete-cancel');
    var deleteConfirm = document.getElementById('profile-delete-confirm');
    if (deleteBtn) deleteBtn.hidden = false;
    if (deleteCancel) deleteCancel.hidden = true;
    if (deleteConfirm) deleteConfirm.hidden = true;
    var msgEl = document.getElementById('profile-status-msg');
    if (msgEl) msgEl.hidden = true;
    paintMfa();
  }

  /* ── Carte « Double authentification » du profil ── */
  var mfaActiveFactor = null; /* facteur vérifié du compte */
  var mfaSetupFactor = null;  /* facteur en cours d'activation */

  function setMfaState(state) {
    var els = document.querySelectorAll('#profile-mfa [data-mfa-state]');
    for (var i = 0; i < els.length; i++) {
      els[i].hidden = els[i].getAttribute('data-mfa-state') !== state;
    }
    var badge = document.getElementById('profile-mfa-badge');
    if (badge) badge.hidden = state !== 'on';
  }

  function setMfaMsg(kind, text) {
    ['mfa-msg-error', 'mfa-msg-ok'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) { el.hidden = true; el.textContent = ''; }
    });
    var detail = document.getElementById('mfa-detail');
    if (detail) { detail.hidden = true; detail.textContent = ''; }
    if (!text) return;
    var el = document.getElementById(kind === 'ok' ? 'mfa-msg-ok' : 'mfa-msg-error');
    if (el) { el.textContent = text; el.hidden = false; }
  }

  function mfaDetail(text) {
    var el = document.getElementById('mfa-detail');
    if (!el) return;
    el.textContent = text || '';
    el.hidden = !text;
  }

  function paintMfa() {
    var api = mfaApi();
    if (!api || !document.getElementById('profile-mfa')) return;
    if (!window.Deblock || !Deblock.getUser()) return;
    api.list().then(function (factors) {
      mfaActiveFactor = factors.verified.length ? factors.verified[0].id : null;
      if (mfaSetupFactor) return;
      setMfaState(mfaActiveFactor ? 'on' : 'off');
      var since = document.getElementById('mfa-since');
      if (!since) return;
      if (!mfaActiveFactor) { since.textContent = ''; return; }
      var raw = factors.verified[0].created_at || factors.verified[0].updated_at || '';
      var date = raw ? new Date(raw) : null;
      since.textContent = date && !isNaN(date.getTime())
        ? t('mfa-since') + date.toLocaleDateString(langCode() === 'en' ? 'en-GB' : 'fr-FR')
        : '';
    }).catch(function () { /* pas de liste : on laisse la carte telle quelle */ });
  }

  function initProfilePage() {
    if (profilePageInitialized) return;
    profilePageInitialized = true;

    var profilePage = document.getElementById('page-profile');
    if (!profilePage) return;

    var msgEl = document.getElementById('profile-status-msg');

    function showProfileMsg(msg, isSuccess) {
      if (!msgEl) return;
      msgEl.innerHTML = iconLabel(isSuccess ? 'circle-check' : 'circle-alert', msg);
      msgEl.hidden = false;
      msgEl.style.color = isSuccess ? 'var(--green)' : '#f87171';
      setTimeout(function () { msgEl.hidden = true; }, 4000);
    }

    /* Une action du profil demande une session : en attente de 2FA, on refuse
       et on renvoie vers l'écran de code. */
    function blockedByMfa() {
      if (!mfaBlocked()) return false;
      showProfileMsg(t('mfa-action-blocked'), false);
      syncMfaGate();
      return true;
    }

    /* ── Avatar ── */
    (function initAvatarSection() {
      var previewEl = document.getElementById('profile-avatar-preview');
      var inputEl = document.getElementById('profile-avatar-input');
      var saveBtn = document.getElementById('profile-avatar-save');
      var removeBtn = document.getElementById('profile-avatar-remove');
      var progressWrap = document.getElementById('profile-avatar-progress');
      var progressBar = progressWrap && progressWrap.querySelector('.profile-avatar-progress-bar');

      var MAX_BYTES = 2 * 1024 * 1024;
      var pendingFile = null;

      function setProgress(pct) {
        if (!progressWrap || !progressBar) return;
        progressWrap.hidden = pct === 0;
        progressBar.style.width = pct + '%';
      }

      function loadCurrentAvatar() {
        if (!previewEl) return;
        setImageSrcSafely(previewEl, Deblock.getAvatarUrl());
      }
      loadCurrentAvatar();

      if (inputEl) {
        inputEl.addEventListener('change', function () {
          var file = inputEl.files && inputEl.files[0];
          if (!file) return;
          if (file.size > MAX_BYTES) {
            showProfileMsg(t('profile-avatar-too-big'), false);
            inputEl.value = '';
            return;
          }
          pendingFile = file;
          if (saveBtn) saveBtn.disabled = false;
          var reader = new FileReader();
          reader.onload = function (e) { setImageSrcSafely(previewEl, e.target.result); };
          reader.readAsDataURL(file);
        });
      }

      if (saveBtn) {
        saveBtn.addEventListener('click', async function () {
          if (!pendingFile) return;
          if (blockedByMfa()) { saveBtn.disabled = !pendingFile; return; }
          saveBtn.disabled = true;
          setProgress(10);
          try {
            var avatarUrl = await uploadAvatarWithFallback(pendingFile);
            setProgress(90);
            await Deblock.updateProfile({ avatar_url: avatarUrl });
            setProgress(100);
            pendingFile = null;
            if (inputEl) inputEl.value = '';
            updateDeblockUI();
            showProfileMsg(t('profile-avatar-saved'), true);
          } catch (err) {
            showProfileMsg(err.message || 'Erreur lors de l\'upload.', false);
          } finally {
            setTimeout(function () { setProgress(0); if (progressWrap) progressWrap.hidden = true; }, 1200);
            saveBtn.disabled = !pendingFile;
          }
        });
      }

      if (removeBtn) {
        removeBtn.addEventListener('click', async function () {
          if (blockedByMfa()) return;
          try {
            await Deblock.updateProfile({ avatar_url: '' });
            setImageSrcSafely(previewEl, '');
            pendingFile = null;
            if (inputEl) inputEl.value = '';
            if (saveBtn) saveBtn.disabled = true;
            updateDeblockUI();
            showProfileMsg(t('profile-avatar-removed'), true);
          } catch (err) {
            showProfileMsg(err.message || 'Erreur.', false);
          }
        });
      }

      async function uploadAvatarWithFallback(file) {
        try {
          var url = await uploadToSupabase(file);
          if (url) return url;
        } catch (e) {
          console.warn('[Avatar] Supabase Storage échoué, bascule sur CatBox :', e.message);
        }
        return await uploadToCatBox(file);
      }

      async function uploadToSupabase(file) {
        var client = Deblock.getClient();
        if (!client) throw new Error('Client Supabase non disponible');
        var user = Deblock.getUser();
        if (!user) throw new Error('Non authentifié');

        var ext = file.name.split('.').pop() || 'jpg';
        var path = 'avatars/' + user.id + '.' + ext;

        var res = await client.storage.from('avatars').upload(path, file, { upsert: true, contentType: file.type });
        if (res.error) throw new Error(res.error.message);

        var pub = client.storage.from('avatars').getPublicUrl(path);
        if (!pub.data || !pub.data.publicUrl) throw new Error('URL publique introuvable');
        return pub.data.publicUrl + '?t=' + Date.now();
      }

      async function uploadToCatBox(file) {
        // CatBox bloque le CORS direct depuis le navigateur, on passe par des proxies.
        try {
          var f1 = new FormData();
          f1.append('reqtype', 'fileupload');
          f1.append('fileToUpload', file);
          var r1 = await fetch('https://corsproxy.io/?url=https://catbox.moe/user/api.php', { method: 'POST', body: f1 });
          if (r1.ok) { var u1 = (await r1.text()).trim(); if (u1.indexOf('https://') === 0) return u1; }
        } catch (e) { /* ignore */ }

        try {
          var f2 = new FormData();
          f2.append('reqtype', 'fileupload');
          f2.append('fileToUpload', file);
          var r2 = await fetch('https://crossorigin.me/https://catbox.moe/user/api.php', { method: 'POST', body: f2 });
          if (r2.ok) { var u2 = (await r2.text()).trim(); if (u2.indexOf('https://') === 0) return u2; }
        } catch (e) { /* ignore */ }

        throw new Error('Upload impossible (CORS). Active le bucket Supabase Storage "avatars" pour résoudre ce problème.');
      }
    })();

    /* ── Pseudo ── */
    var savePseudo = document.getElementById('profile-save-pseudo');
    if (savePseudo) savePseudo.addEventListener('click', async function () {
      if (blockedByMfa()) return;
      var pseudoInput = document.getElementById('profile-pseudo');
      var newPseudo = pseudoInput ? pseudoInput.value.trim() : '';
      if (!newPseudo) { showProfileMsg(t('profile-pseudo-empty'), false); return; }
      try {
        await Deblock.updateProfile({ display_name: newPseudo });
        updateDeblockUI();
        showProfileMsg(t('profile-pseudo-changed'), true);
      } catch (err) {
        showProfileMsg(t('profile-error') + (err.message || ''), false);
      }
    });

    /* ── Email ── */
    var saveEmail = document.getElementById('profile-save-email');
    if (saveEmail) saveEmail.addEventListener('click', async function () {
      if (blockedByMfa()) return;
      var emailInput = document.getElementById('profile-email');
      var newEmail = emailInput ? emailInput.value.trim() : '';
      if (!newEmail) { showProfileMsg(t('profile-email-empty'), false); return; }
      try {
        await Deblock.updateEmail(newEmail);
        showProfileMsg(t('profile-email-changed'), true);
      } catch (err) {
        showProfileMsg(t('profile-error') + (err.message || ''), false);
      }
    });

    /* ── Mot de passe ── */
    var savePassword = document.getElementById('profile-save-password');
    if (savePassword) savePassword.addEventListener('click', async function () {
      if (blockedByMfa()) return;
      var newPwdInput = document.getElementById('profile-new-password');
      var confirmPwdInput = document.getElementById('profile-confirm-password');
      var pwd = newPwdInput ? newPwdInput.value : '';
      var confirm = confirmPwdInput ? confirmPwdInput.value : '';
      if (!pwd || pwd.length < 6) { showProfileMsg(t('account-err-password-short'), false); return; }
      if (pwd !== confirm) { showProfileMsg(t('account-err-password-match'), false); return; }
      try {
        await Deblock.updatePassword(pwd);
        if (newPwdInput) newPwdInput.value = '';
        if (confirmPwdInput) confirmPwdInput.value = '';
        showProfileMsg(t('profile-password-changed'), true);
      } catch (err) {
        showProfileMsg(t('profile-error') + (err.message || ''), false);
      }
    });

    if (document.getElementById('profile-confirm-password')) {
      document.getElementById('profile-confirm-password').addEventListener('keydown', function (e) {
        if (e.key === 'Enter') document.getElementById('profile-save-password').click();
      });
    }

    /* ── Suppression de compte ── */
    var deleteBtn = document.getElementById('profile-delete-btn');
    var deleteCancel = document.getElementById('profile-delete-cancel');
    var deleteConfirm = document.getElementById('profile-delete-confirm');

    if (deleteBtn) deleteBtn.addEventListener('click', function () {
      deleteBtn.hidden = true;
      if (deleteCancel) deleteCancel.hidden = false;
      if (deleteConfirm) deleteConfirm.hidden = false;
    });

    if (deleteCancel) deleteCancel.addEventListener('click', function () {
      deleteCancel.hidden = true;
      if (deleteConfirm) deleteConfirm.hidden = true;
      if (deleteBtn) deleteBtn.hidden = false;
    });

    if (deleteConfirm) deleteConfirm.addEventListener('click', async function () {
      if (blockedByMfa()) return;
      try {
        await Deblock.deleteAccount();
        showProfileMsg(t('profile-deleted'), true);
        setTimeout(function () {
          window.location.hash = '#/';
          updateDeblockUI();
        }, 1500);
      } catch (err) {
        showProfileMsg(t('profile-error') + (err.message || ''), false);
        if (deleteCancel) deleteCancel.hidden = true;
        if (deleteConfirm) deleteConfirm.hidden = true;
        if (deleteBtn) deleteBtn.hidden = false;
      }
    });

    /* ── Double authentification ── */
    function readMfaCode(inputId) {
      var el = document.getElementById(inputId);
      return String(el ? el.value : '').replace(/\s+/g, '');
    }

    var mfaStartBtn = document.getElementById('mfa-start-btn');
    if (mfaStartBtn) mfaStartBtn.addEventListener('click', function () {
      var api = mfaApi();
      if (!api) { setMfaMsg('err', t('mfa-error')); return; }
      setMfaMsg('', '');
      mfaStartBtn.disabled = true;
      api.list()
        .then(function (factors) {
          /* Supprime les facteurs à moitié créés lors d'un essai précédent */
          return Promise.all(factors.unverified.map(function (f) {
            return api.unenroll(f.id).catch(function () { return null; });
          }));
        })
        .then(function () { return api.enroll(); })
        .then(function (res) {
          mfaSetupFactor = res.factorId;
          var qr = document.getElementById('mfa-qr');
          if (qr) {
            qr.textContent = '';
            if (res.qr) {
              var img = document.createElement('img');
              img.alt = 'QR code';
              img.src = res.qr;
              qr.appendChild(img);
            }
          }
          var secret = document.getElementById('mfa-secret');
          if (secret) secret.textContent = res.secret || '—';
          setMfaState('setup');
          var input = document.getElementById('mfa-setup-code');
          if (input) { input.value = ''; input.focus(); }
        })
        .catch(function (err) {
          setMfaMsg('err', t('mfa-setup-failed'));
          mfaDetail(err && (err.message || String(err)));
        })
        .then(function () { mfaStartBtn.disabled = false; });
    });

    var mfaCancelBtn = document.getElementById('mfa-cancel-btn');
    if (mfaCancelBtn) mfaCancelBtn.addEventListener('click', function () {
      var api = mfaApi();
      var id = mfaSetupFactor;
      mfaSetupFactor = null;
      setMfaMsg('', '');
      if (api && id) api.unenroll(id).catch(function () { return null; });
      var input = document.getElementById('mfa-setup-code');
      if (input) input.value = '';
      setMfaState(mfaActiveFactor ? 'on' : 'off');
    });

    var mfaSetupSubmit = document.getElementById('mfa-setup-submit');
    if (mfaSetupSubmit) mfaSetupSubmit.addEventListener('click', async function () {
      var code = readMfaCode('mfa-setup-code');
      var api = mfaApi();
      if (!/^\d{6}$/.test(code)) { setMfaMsg('err', t('mfa-need-code')); return; }
      if (!api || !mfaSetupFactor) { setMfaMsg('err', t('mfa-error')); return; }
      mfaSetupSubmit.disabled = true;
      try {
        await api.verify(mfaSetupFactor, code);
        mfaActiveFactor = mfaSetupFactor;
        mfaSetupFactor = null;
        var input = document.getElementById('mfa-setup-code');
        if (input) input.value = '';
        setMfaState('on');
        setMfaMsg('ok', t('mfa-active'));
        paintMfa();
      } catch (err) {
        setMfaMsg('err', mfaErrorText(err));
        mfaDetail(err && (err.message || String(err)));
      } finally {
        mfaSetupSubmit.disabled = false;
      }
    });

    var mfaDisableBtn = document.getElementById('mfa-disable-btn');
    if (mfaDisableBtn) mfaDisableBtn.addEventListener('click', async function () {
      var code = readMfaCode('mfa-disable-code');
      var api = mfaApi();
      if (!/^\d{6}$/.test(code)) { setMfaMsg('err', t('mfa-need-code')); return; }
      if (!api || !mfaActiveFactor) { setMfaMsg('err', t('mfa-error')); return; }
      mfaDisableBtn.disabled = true;
      try {
        // Un code valide fait monter la session en aal2, requis pour désactiver.
        await api.verify(mfaActiveFactor, code);
        await api.unenroll(mfaActiveFactor);
        mfaActiveFactor = null;
        var input = document.getElementById('mfa-disable-code');
        if (input) input.value = '';
        setMfaState('off');
        setMfaMsg('ok', t('mfa-disabled'));
      } catch (err) {
        setMfaMsg('err', mfaErrorText(err));
        mfaDetail(err && (err.message || String(err)));
      } finally {
        mfaDisableBtn.disabled = false;
      }
    });

    ['mfa-setup-code', 'mfa-disable-code'].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter') return;
        var btn = document.getElementById(id === 'mfa-setup-code' ? 'mfa-setup-submit' : 'mfa-disable-btn');
        if (btn) btn.click();
      });
    });
  }

  // ========== SYSTÈME D'AVIS (table mod_reviews) ==========

  function hasRecentlyReviewed(modId) {
    if (window.Deblock && (Deblock.isLoggedIn ? Deblock.isLoggedIn() : Deblock.getUser())) return false;
    try {
      var data = JSON.parse(localStorage.getItem('multidb_reviewed') || '{}');
      var last = data[modId];
      return !!(last && (Date.now() - last) < 3600000);
    } catch (e) { return false; }
  }

  function markReviewed(modId) {
    if (window.Deblock && (Deblock.isLoggedIn ? Deblock.isLoggedIn() : Deblock.getUser())) return;
    try {
      var data = JSON.parse(localStorage.getItem('multidb_reviewed') || '{}');
      data[modId] = Date.now();
      localStorage.setItem('multidb_reviewed', JSON.stringify(data));
    } catch (e) { /* ignore */ }
  }

  function fetchModReviews(modId) {
    var url = supabaseUrl() + '/rest/v1/mod_reviews?mod_id=eq.' +
      encodeURIComponent(modId) + '&order=created_at.desc&limit=50';
    return fetch(url, { headers: getApiHeaders() }).then(function (res) {
      if (!res.ok) throw new Error('Erreur chargement avis (' + res.status + ')');
      return res.json();
    });
  }

  function submitModReview(modId, pseudo, rating, text) {
    // Défense en profondeur : sans code 2FA validé, aucune écriture signée.
    if (mfaBlocked()) {
      var mfaErr = new Error('mfa_required');
      mfaErr.code = 'mfa_required';
      return Promise.reject(mfaErr);
    }
    var currentUser = window.Deblock ? Deblock.getUser() : null;
    var payload = {
      mod_id: modId,
      pseudo: (pseudo || 'Anonyme').slice(0, 32).trim() || 'Anonyme',
      rating: rating,
      text: (text || '').slice(0, 280).trim(),
    };
    if (currentUser) {
      payload.user_id = currentUser.id;
      payload.pseudo = (Deblock.getDisplayName() || 'Anonyme').slice(0, 32);
    }
    return fetch(supabaseUrl() + '/rest/v1/mod_reviews', {
      method: 'POST',
      headers: Object.assign({}, getApiHeaders(), { 'Prefer': 'return=minimal' }),
      body: JSON.stringify(payload),
    }).then(function (res) {
      if (res.ok) return;
      return res.json().catch(function () { return {}; }).then(function (err) {
        if (err && err.code === '23505') throw new Error('already_reviewed');
        throw new Error((err && err.message) || 'Erreur soumission');
      });
    });
  }

  function buildStarsHtml(rating, total) {
    total = total || 5;
    var html = '';
    for (var i = 1; i <= total; i++) {
      html += '<span class="review-star' + (i <= rating ? ' filled' : '') + '">' + icon('star') + '</span>';
    }
    return html;
  }

  function buildAvgHtml(reviews) {
    if (!reviews.length) return '<span class="reviews-no-badge">' + t('reviews-no-badge') + '</span>';
    var avg = (reviews.reduce(function (s, r) { return s + r.rating; }, 0) / reviews.length).toFixed(1);
    return '<span class="reviews-avg-badge">' + icon('star') + ' ' + avg + ' <span class="reviews-count">(' + reviews.length + ' ' + t('reviews-count-suffix') + ')</span></span>';
  }

  function buildReviewCardsHtml(reviews) {
    if (!reviews.length) return '<p class="reviews-empty">' + t('reviews-no-reviews') + '</p>';
    var locale = localeTag();
    return reviews.map(function (r) {
      var dateLabel = r.date || (r.created_at ? new Date(r.created_at).toLocaleDateString(locale) : '');
      return '<div class="review-card"><div class="review-header"><span class="review-stars">' +
        buildStarsHtml(r.rating) +
        '</span><span class="review-pseudo">' + escapeHtml(r.pseudo || 'Anonyme') +
        '</span><span class="review-date">' + escapeHtml(dateLabel) + '</span></div>' +
        (r.text ? '<p class="review-text">' + escapeHtml(r.text) + '</p>' : '') + '</div>';
    }).join('');
  }

  function bindStarPicker(picker) {
    if (!picker) return;
    var stars = picker.querySelectorAll('.star-pick');
    function refresh(selected, hovered) {
      stars.forEach(function (s) {
        var v = parseInt(s.dataset.val, 10);
        s.classList.toggle('active', hovered ? v <= hovered : v <= selected);
      });
    }
    stars.forEach(function (star) {
      star.addEventListener('mouseenter', function () { refresh(parseInt(picker.dataset.selected || 0, 10), parseInt(star.dataset.val, 10)); });
      star.addEventListener('mouseleave', function () { refresh(parseInt(picker.dataset.selected || 0, 10), 0); });
      star.addEventListener('click', function () {
        picker.dataset.selected = star.dataset.val;
        refresh(parseInt(star.dataset.val, 10), 0);
      });
    });
  }

  function renderReviewsSection(modId) {
    var section = document.getElementById('mod-reviews-section');
    if (!section) return;
    var loggedIn = window.Deblock ? (Deblock.isLoggedIn ? Deblock.isLoggedIn() : !!Deblock.getUser()) : false;
    var currentUser = loggedIn && window.Deblock ? Deblock.getUser() : null;
    var alreadyReviewed = hasRecentlyReviewed(modId);
    var formHtml;

    if (mfaBlocked()) {
      // Session en attente de code : pas de formulaire d'avis, un chemin vers l'écran 2FA.
      formHtml = '<div class="review-deblock-prompt"><span>' + t('mfa-action-blocked') + '</span>' +
        '<button type="button" class="btn-deblock-inline" id="review-mfa-btn">' + t('mfa-enter-code') + '</button></div>';
    } else if (!currentUser) {
      formHtml = '<div class="review-deblock-prompt"><svg width="18" height="18" viewBox="0 0 24 24" fill="#22c55e"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg><span>' + t('reviews-connect-prompt') + '</span><button type="button" class="btn-deblock-inline" id="review-deblock-login-btn">' + t('reviews-login-btn') + '</button></div>';
    } else if (alreadyReviewed) {
      formHtml = '<p class="review-already-done">' + icon('circle-check') + '<span>' + t('reviews-already-done') + '</span></p>';
    } else {
      var starsHtml = '';
      for (var i = 1; i <= 5; i++) starsHtml += '<span class="star-pick" data-val="' + i + '">' + icon('star') + '</span>';
      formHtml = '<div class="review-form" id="review-form-wrap"><p class="review-form-title">' +
        t('reviews-form-title-pre') + '<strong style="color:var(--green-muted)">' + escapeHtml(Deblock.getDisplayName()) + '</strong></p>' +
        '<div class="review-form-fields"><div class="review-form-row"><div class="review-star-picker" data-selected="0">' +
        '<span class="review-star-picker-label">' + t('reviews-rating-label') + '</span>' + starsHtml + '</div></div>' +
        '<textarea class="review-input review-text-input" placeholder="' + escapeHtml(t('reviews-placeholder')) + '" maxlength="280" rows="2"></textarea>' +
        '<div class="review-form-footer"><span class="review-char-count" id="review-char-count">0 / 280</span>' +
        '<button type="button" class="btn btn-primary review-submit-btn">' + t('review-submit-btn') + '</button></div></div></div>';
    }

    section.innerHTML = '<div class="reviews-header"><h3 class="reviews-title">' + t('reviews-title') + '</h3>' +
      '<div class="reviews-header-right"><span class="reviews-avg-wrap"><span class="reviews-no-badge">' + t('reviews-loading') + '</span></span>' +
      '<select class="reviews-sort-select" id="reviews-sort-select" aria-label="' + escapeHtml(t('reviews-title')) + '">' +
      '<option value="recent">' + t('reviews-sort-recent') + '</option>' +
      '<option value="desc">' + t('reviews-sort-desc') + '</option>' +
      '<option value="asc">' + t('reviews-sort-asc') + '</option></select></div></div>' +
      '<div class="reviews-list" id="reviews-list-inner"><div class="reviews-spinner"><div class="spinner"></div></div></div>' + formHtml;

    var reviewLoginBtn = section.querySelector('#review-deblock-login-btn');
    if (reviewLoginBtn) reviewLoginBtn.addEventListener('click', function () { openAccountPage(); });

    var reviewMfaBtn = section.querySelector('#review-mfa-btn');
    if (reviewMfaBtn) reviewMfaBtn.addEventListener('click', function () {
      if (!syncMfaGate()) openAccountPage();
    });

    bindStarPicker(section.querySelector('.review-star-picker'));

    var textarea = section.querySelector('.review-text-input');
    var charCount = section.querySelector('#review-char-count');
    if (textarea && charCount) {
      textarea.addEventListener('input', function () { charCount.textContent = textarea.value.length + ' / 280'; });
    }

    var submitBtn = section.querySelector('.review-submit-btn');
    var picker = section.querySelector('.review-star-picker');
    if (submitBtn) {
      submitBtn.addEventListener('click', function () {
        var rating = picker ? parseInt(picker.dataset.selected || 0, 10) : 0;
        if (!rating) {
          if (picker) {
            picker.classList.add('shake');
            setTimeout(function () { picker.classList.remove('shake'); }, 450);
          }
          return;
        }
        var pseudo = currentUser ? Deblock.getDisplayName() : '';
        var text = textarea ? textarea.value.trim() : '';
        submitBtn.disabled = true;
        submitBtn.textContent = '…';
        submitModReview(modId, pseudo, rating, text)
          .then(function () {
            markReviewed(modId);
            var form = document.getElementById('review-form-wrap');
            if (form) form.innerHTML = '<p class="review-success-msg">' + icon('circle-check') + '<span>' + t('reviews-success') + '</span></p>';
            return fetchModReviews(modId);
          })
          .then(function (reviews) { refreshReviewsList(reviews, section); loadReviewStats(); })
          .catch(function (err) {
            console.error(err);
            submitBtn.disabled = false;
            submitBtn.textContent = t('review-submit-btn');
            var mfaNeeded = err && err.code === 'mfa_required';
            var msg = err.message === 'already_reviewed'
              ? t('reviews-already-left')
              : mfaNeeded ? t('mfa-action-blocked')
                : t('reviews-error') + escapeHtml(err.message || '');
            submitBtn.insertAdjacentHTML('afterend', '<p class="review-error-msg">' + icon('circle-alert') + '<span>' + msg + '</span></p>');
            // Session en attente de code : on amène l'utilisateur à l'écran 2FA.
            if (mfaNeeded) syncMfaGate();
          });
      });
    }

    fetchModReviews(modId).then(function (reviews) {
      refreshReviewsList(reviews, section);
      var sortSelect = section.querySelector('#reviews-sort-select');
      if (sortSelect) sortSelect.addEventListener('change', function () { refreshReviewsList(reviews, section); });
    }).catch(function () {
      var list = document.getElementById('reviews-list-inner');
      if (list) list.innerHTML = '<p class="reviews-empty">' + t('reviews-load-error') + '</p>';
    });
  }

  function sortReviews(reviews, mode) {
    var sorted = reviews.slice();
    if (mode === 'desc') sorted.sort(function (a, b) { return b.rating - a.rating; });
    else if (mode === 'asc') sorted.sort(function (a, b) { return a.rating - b.rating; });
    return sorted;
  }

  function refreshReviewsList(reviews, section) {
    var sortSelect = section.querySelector('#reviews-sort-select');
    var mode = sortSelect ? sortSelect.value : 'recent';
    var sorted = sortReviews(reviews, mode);
    var list = document.getElementById('reviews-list-inner');
    if (list) list.innerHTML = buildReviewCardsHtml(sorted);
    var avgWrap = section.querySelector('.reviews-avg-wrap');
    if (avgWrap) avgWrap.innerHTML = buildAvgHtml(reviews);
  }

  function buildRatingBadgeHtml(modId) {
    var stat = modReviewStats[modId];
    if (!stat || !stat.count) return '';
    return '<span class="mod-card-rating">' + icon('star') + ' ' + stat.avg.toFixed(1) +
      ' <span class="rating-count">(' + stat.count + ')</span></span>';
  }

  function loadReviewStats() {
    fetch(supabaseUrl() + '/rest/v1/mod_reviews?select=mod_id,rating&limit=10000', { headers: getApiHeaders() })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (rows) {
        if (!Array.isArray(rows)) return;
        var acc = {};
        rows.forEach(function (r) {
          if (!r || typeof r.mod_id !== 'string' || typeof r.rating !== 'number') return;
          if (!acc[r.mod_id]) acc[r.mod_id] = { sum: 0, count: 0 };
          acc[r.mod_id].sum += r.rating;
          acc[r.mod_id].count += 1;
        });
        Object.keys(acc).forEach(function (k) { acc[k].avg = acc[k].sum / acc[k].count; });
        modReviewStats = acc;
        refreshCounters();
      })
      .catch(function () {
        // Table mod_reviews absente ou inaccessible : on n'affiche simplement aucune note.
      });
  }

  // ========== ÉVÉNEMENTS ==========

  modsListEl.addEventListener('click', function (e) {
    var betaBtn = e.target.closest('.beta-badge');
    if (betaBtn) { e.stopPropagation(); openBetaModal(); return; }

    var repoLink = e.target.closest('.mod-card-repo');
    if (repoLink) { e.stopPropagation(); return; }

    var authorBtn = e.target.closest('.author-link');
    if (authorBtn) { e.stopPropagation(); navigateToAuthor(authorBtn.getAttribute('data-author')); return; }

    var card = e.target.closest('.mod-card');
    if (!card) return;
    var id = card.getAttribute('data-id');
    if (id) navigateToMod(id);
  });

  modsListEl.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var card = e.target.closest('.mod-card');
    if (!card || e.target !== card) return;
    e.preventDefault();
    var id = card.getAttribute('data-id');
    if (id) navigateToMod(id);
  });

  if (activeFiltersEl) {
    activeFiltersEl.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-remove-filter]');
      if (!btn) return;
      if (btn.getAttribute('data-remove-filter') === 'author') currentAuthor = '';
      renderList(searchInput.value);
      syncListUrl();
    });
  }

  backBtn.addEventListener('click', function () {
    navigateHome();
  });

  var authorBackBtn = document.getElementById('author-back-btn');
  if (authorBackBtn) authorBackBtn.addEventListener('click', navigateHome);

  if (authorContent) {
    authorContent.addEventListener('click', function (e) {
      var betaBtn = e.target.closest('.beta-badge');
      if (betaBtn) { e.stopPropagation(); openBetaModal(); return; }
      var repoLink = e.target.closest('.mod-card-repo');
      if (repoLink) { e.stopPropagation(); return; }
      var authorBtn = e.target.closest('.author-link');
      if (authorBtn) { e.stopPropagation(); navigateToAuthor(authorBtn.getAttribute('data-author')); return; }
      var card = e.target.closest('.mod-card');
      if (!card) return;
      var id = card.getAttribute('data-id');
      if (id) navigateToMod(id);
    });
    authorContent.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var card = e.target.closest('.mod-card');
      if (!card || e.target !== card) return;
      e.preventDefault();
      var id = card.getAttribute('data-id');
      if (id) navigateToMod(id);
    });
  }

  detailContent.addEventListener('click', function (e) {
    var btn = e.target.closest('.btn-discord');
    if (!btn) return;

    var username = btn.getAttribute('data-username');
    if (!username) return;

    copyToClipboard(username).then(function () {
      var label = btn.querySelector('.discord-btn-label');
      if (!label) return;

      clearTimeout(btn._copyTimer);
      btn.classList.add('copied');
      label.textContent = t('discord-copied');

      btn._copyTimer = setTimeout(function () {
        btn.classList.remove('copied');
        label.textContent = t('discord-button');
      }, 1800);
    });
  });

  // ========== SUIVI DES TÉLÉCHARGEMENTS AVEC GOATCOUNTER ==========
  detailContent.addEventListener('click', function (e) {
    var downloadBtn = e.target.closest('.download-btn');
    if (!downloadBtn) return;

    var fileName = downloadBtn.getAttribute('data-file');
    if (!fileName) return;

    // Mémorise que ce mod a déjà été téléchargé sur cet appareil.
    markDownloaded(downloadBtn.getAttribute('data-mod-id') || currentModId());

    // Envoyer un événement à GoatCounter
    if (typeof goatcounter !== 'undefined') {
      goatcounter.count({
        path: `Téléchargement: ${fileName}`,
        title: `Téléchargement - ${fileName}`,
        event: true,
      });
    }

    // Rediriger après un court délai pour laisser le temps à GoatCounter d'enregistrer l'événement
    var fileUrl = downloadBtn.getAttribute('href');
    setTimeout(function () {
      window.location.href = fileUrl;
    }, 200);
  });

  // ========== FAVORIS, PARTAGE, GALERIE (PAGE DÉTAIL) ==========

  var shareOverlay = document.getElementById('share-overlay');
  var galleryOverlay = document.getElementById('gallery-overlay');

  function modShareUrl(id) {
    return window.location.origin + '/mod/' + encodeURIComponent(id);
  }

  function renderQrCode(text) {
    var canvas = document.getElementById('share-qr');
    var fallback = document.getElementById('share-qr-fallback');
    if (!canvas) return;
    var ctx = canvas.getContext ? canvas.getContext('2d') : null;
    if (!ctx || typeof window.qrcode !== 'function') {
      canvas.hidden = true;
      if (fallback) { fallback.hidden = false; fallback.textContent = t('share-qr-unavailable'); }
      return;
    }
    var qr;
    try {
      qr = window.qrcode(0, 'M');
      qr.addData(text);
      qr.make();
    } catch (e) {
      canvas.hidden = true;
      if (fallback) { fallback.hidden = false; fallback.textContent = t('share-qr-unavailable'); }
      return;
    }
    canvas.hidden = false;
    if (fallback) fallback.hidden = true;
    var count = qr.getModuleCount();
    var quiet = 2;
    var cell = Math.max(1, Math.floor(canvas.width / (count + quiet * 2)));
    var offset = Math.floor((canvas.width - cell * count) / 2);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#000000';
    for (var r = 0; r < count; r++) {
      for (var c = 0; c < count; c++) {
        if (qr.isDark(r, c)) ctx.fillRect(offset + c * cell, offset + r * cell, cell, cell);
      }
    }
  }

  function openShareModal(id) {
    var mod = findMod(id);
    if (!mod || !shareOverlay) return;
    var url = modShareUrl(id);
    var title = document.getElementById('share-title');
    var modName = document.getElementById('share-mod-name');
    if (title) title.textContent = t('share-title');
    if (modName) modName.textContent = mod.name;
    var input = document.getElementById('share-link-input');
    if (input) input.value = url;
    var copyBtn = document.getElementById('share-copy-btn');
    if (copyBtn) copyBtn.textContent = t('share-copy');
    var qrCanvas = document.getElementById('share-qr');
    if (qrCanvas) qrCanvas.setAttribute('aria-label', t('share-qr-label'));
    renderQrCode(url);
    var nativeBtn = document.getElementById('share-native-btn');
    if (nativeBtn) {
      if (navigator.share) {
        nativeBtn.hidden = false;
        nativeBtn.textContent = t('share-native');
        nativeBtn.onclick = function () {
          navigator.share({ title: mod.name + ' — MultiDB', text: mod.name + ' — MultiDB', url: url }).catch(function () { /* annulé */ });
        };
      } else {
        nativeBtn.hidden = true;
      }
    }
    shareOverlay.classList.add('active');
  }

  function closeShareModal() {
    if (shareOverlay) shareOverlay.classList.remove('active');
  }

  if (shareOverlay) {
    shareOverlay.addEventListener('click', function (e) {
      if (e.target === shareOverlay) closeShareModal();
    });
  }
  var shareCloseBtn = document.getElementById('share-close');
  if (shareCloseBtn) shareCloseBtn.addEventListener('click', closeShareModal);
  var shareCopyBtn = document.getElementById('share-copy-btn');
  if (shareCopyBtn) {
    shareCopyBtn.addEventListener('click', function () {
      var input = document.getElementById('share-link-input');
      var url = input ? input.value : '';
      if (!url) return;
      copyToClipboard(url).then(function () {
        shareCopyBtn.textContent = t('share-copied');
        setTimeout(function () { shareCopyBtn.textContent = t('share-copy'); }, 1800);
      }).catch(function () {
        if (input) { input.focus(); input.select(); }
      });
    });
  }

  // ── Galerie d'images (affichée seulement si le mod a plusieurs images) ──

  function updateGalleryLightbox() {
    var img = document.getElementById('gallery-lightbox-img');
    var counter = document.getElementById('gallery-counter');
    if (!galleryImages.length) return;
    galleryIndex = (galleryIndex + galleryImages.length) % galleryImages.length;
    if (img) { img.src = galleryImages[galleryIndex]; img.alt = t('gallery-image-alt'); }
    if (counter) counter.textContent = (galleryIndex + 1) + ' / ' + galleryImages.length;
  }

  function openGallery(index) {
    if (!galleryOverlay || galleryImages.length < 2) return;
    galleryIndex = index || 0;
    updateGalleryLightbox();
    galleryOverlay.classList.add('active');
    var prev = document.getElementById('gallery-prev');
    var next = document.getElementById('gallery-next');
    if (prev) prev.setAttribute('aria-label', t('gallery-prev'));
    if (next) next.setAttribute('aria-label', t('gallery-next'));
  }

  function closeGallery() {
    if (galleryOverlay) galleryOverlay.classList.remove('active');
  }

  if (galleryOverlay) {
    galleryOverlay.addEventListener('click', function (e) {
      if (e.target === galleryOverlay) closeGallery();
    });
  }
  var galleryCloseBtn = document.getElementById('gallery-close');
  if (galleryCloseBtn) galleryCloseBtn.addEventListener('click', closeGallery);
  var galleryPrevBtn = document.getElementById('gallery-prev');
  if (galleryPrevBtn) galleryPrevBtn.addEventListener('click', function () { galleryIndex -= 1; updateGalleryLightbox(); });
  var galleryNextBtn = document.getElementById('gallery-next');
  if (galleryNextBtn) galleryNextBtn.addEventListener('click', function () { galleryIndex += 1; updateGalleryLightbox(); });

  function setGalleryImage(index) {
    var main = document.getElementById('mod-gallery-main');
    if (!main || !galleryImages.length) return;
    galleryIndex = (index + galleryImages.length) % galleryImages.length;
    main.src = galleryImages[galleryIndex];
    detailContent.querySelectorAll('.mod-gallery-thumb').forEach(function (thumb) {
      thumb.classList.toggle('active', parseInt(thumb.getAttribute('data-gallery-thumb'), 10) === galleryIndex);
    });
  }

  detailContent.addEventListener('click', function (e) {
    var betaBtn = e.target.closest('.beta-badge');
    if (betaBtn) { openBetaModal(); return; }

    var favBtn = e.target.closest('.fav-toggle-btn');
    if (favBtn) { toggleFavorite(favBtn.getAttribute('data-fav-id')); return; }

    var shareBtn = e.target.closest('#share-btn');
    if (shareBtn) { openShareModal(shareBtn.getAttribute('data-share-id')); return; }

    var authorBtn = e.target.closest('.author-link');
    if (authorBtn) { navigateToAuthor(authorBtn.getAttribute('data-author')); return; }

    var thumb = e.target.closest('.mod-gallery-thumb');
    if (thumb) { setGalleryImage(parseInt(thumb.getAttribute('data-gallery-thumb'), 10) || 0); return; }

    var mainImg = e.target.closest('#mod-gallery-main');
    if (mainImg && galleryImages.length > 1) { openGallery(galleryIndex); return; }

    var similar = e.target.closest('.mod-similar-card');
    if (similar) {
      var similarId = similar.getAttribute('data-similar-id');
      if (similarId) navigateToMod(similarId);
    }
  });

  detailContent.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var mainImg = e.target.closest ? e.target.closest('#mod-gallery-main') : null;
    if (mainImg && galleryImages.length > 1) { e.preventDefault(); openGallery(galleryIndex); }
  });

  var searchTimer = null;
  searchInput.addEventListener('input', function () {
    clearTimeout(searchTimer);
    var value = searchInput.value;
    searchTimer = setTimeout(function () {
      renderList(value);
      syncListUrl();
    }, 80);
  });

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var category = btn.getAttribute('data-category');
      currentFilter = category;
      setFilterButtonsActive();
      renderList(searchInput.value);
      syncListUrl();
    });
  });

  var sortSelectEl = document.getElementById('sort-select');
  if (sortSelectEl) {
    sortSelectEl.addEventListener('change', function () {
      currentSort = sortSelectEl.value;
      renderList(searchInput.value);
      syncListUrl();
    });
  }

  // ========== THÈMES (Sombre, Clair, Material 3 Expressive) ==========

  var THEME_KEY = 'multidb-theme';
  var themeButtons = document.querySelectorAll('[data-theme-choice]');

  function currentTheme() {
    var theme = document.documentElement.getAttribute('data-theme');
    return theme === 'light' || theme === 'material' ? theme : 'dark';
  }

  function syncThemeButtons() {
    var current = currentTheme();
    var group = document.getElementById('theme-switcher');
    if (group) group.setAttribute('aria-label', t('theme-label'));
    themeButtons.forEach(function (btn) {
      var choice = btn.getAttribute('data-theme-choice');
      var on = choice === current;
      var label = t(choice === 'light' ? 'theme-light' : choice === 'material' ? 'theme-material' : 'theme-dark');
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.setAttribute('aria-label', label);
      btn.title = label;
    });
  }

  function applyTheme(theme) {
    if (theme !== 'light' && theme !== 'material') theme = 'dark';
    if (theme === 'dark') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* stockage indisponible */ }
    syncThemeButtons();
  }

  themeButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyTheme(btn.getAttribute('data-theme-choice'));
    });
  });
  syncThemeButtons();

  // ========== MODALE "POSTER UN MOD" ==========

  var postModBtn = document.getElementById('post-mod-btn');
  var postModOverlay = document.getElementById('post-mod-overlay');
  var postModClose = document.getElementById('post-mod-close');

  function openPostModModal() {
    postModOverlay.classList.add('active');
  }

  function closePostModModal() {
    postModOverlay.classList.remove('active');
  }

  postModBtn.addEventListener('click', openPostModModal);
  postModClose.addEventListener('click', closePostModModal);
  postModOverlay.addEventListener('click', function (e) {
    if (e.target === postModOverlay) closePostModModal();
  });

  // ========== MODALE "MOD EN BETA" ==========

  var betaOverlay = document.getElementById('beta-overlay');
  var betaClose = document.getElementById('beta-close');

  function openBetaModal() {
    if (betaOverlay) betaOverlay.classList.add('active');
  }

  function closeBetaModal() {
    if (betaOverlay) betaOverlay.classList.remove('active');
  }

  if (betaOverlay) {
    betaOverlay.addEventListener('click', function (e) {
      if (e.target === betaOverlay) closeBetaModal();
    });
  }
  if (betaClose) betaClose.addEventListener('click', closeBetaModal);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closePostModModal();
      closeShareModal();
      closeGallery();
      closeBetaModal();
    } else if (galleryOverlay && galleryOverlay.classList.contains('active')) {
      if (e.key === 'ArrowLeft') { galleryIndex -= 1; updateGalleryLightbox(); }
      else if (e.key === 'ArrowRight') { galleryIndex += 1; updateGalleryLightbox(); }
    }
  });

  // ========== CHARGEMENT DES DONNÉES ==========

  var CDN_CATALOG_BASE = 'https://multidb-cdn.pages.dev/';
  var FALLBACK_CDN_LANG = 'fr';
  var catalogLang = null;
  var catalogRequest = 0;

  function catalogLangCode() {
    return String((window.i18n && window.i18n.lang) || 'fr').toLowerCase();
  }

  // Un fichier par langue sur le CDN : mods_fr.json, mods_en.json,
  // mods_es-mx.json, mods_pt-br.json, etc.
  function catalogUrl(lang) {
    return CDN_CATALOG_BASE + 'mods_' + encodeURIComponent(lang) + '.json';
  }

  function fetchCatalogJson(url) {
    return fetch(url, { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.text();
      })
      .then(function (text) {
        return JSON.parse(text);
      })
      .then(function (data) {
        if (!Array.isArray(data)) throw new Error('Format invalide');
        return data;
      });
  }

  // Le catalogue vient du CDN dans la langue du site. Si le fichier de la
  // langue manque (ou renvoie autre chose que du JSON, ex. page HTML), on
  // essaie le français du CDN.
  function loadCatalog(lang) {
    var code = String(lang || catalogLangCode()).toLowerCase();
    var seq = ++catalogRequest;
    catalogLang = code;
    return fetchCatalogJson(catalogUrl(code))
      .catch(function (err) {
        if (code === FALLBACK_CDN_LANG) throw err;
        console.warn('[MultiDB] Catalogue « ' + code + ' » indisponible sur le CDN, essai en français :', err && err.message ? err.message : err);
        return fetchCatalogJson(catalogUrl(FALLBACK_CDN_LANG));
      })
      .then(function (data) {
        if (seq !== catalogRequest) return null; // une autre langue a été demandée entre-temps
        return Array.isArray(data) ? data : [];
      });
  }

  function applyCatalog(data) {
    if (!data) return;
    mods = data;
    whenI18nReady().then(function () {
      renderList(searchInput.value);
      route();
    });
  }

  // Recharge le catalogue quand la langue du site change.
  function syncCatalogWithLang() {
    var code = catalogLangCode();
    if (code === catalogLang) return;
    loadCatalog(code)
      .then(applyCatalog)
      .catch(function () {
        loadError = true;
        whenI18nReady().then(function () { renderList(''); });
      });
  }

  loadCatalog(catalogLangCode())
    .then(applyCatalog)
    .catch(function () {
      loadError = true;
      whenI18nReady().then(function () { renderList(''); });
    });

  // ========== CHARGEMENT DU COMPTEUR DE TÉLÉCHARGEMENTS ==========

  function refreshCounters() {
    if (mods.length === 0) return;
    renderList(searchInput.value);
    var routeModId = currentModId();
    if (routeModId) renderDetail(routeModId);
    var authorName = authorFromHash();
    if (authorName) renderAuthorPage(authorName);
  }

  function loadDownloadCounts() {
    fetch('https://multidb-download-counter.creatif-france.workers.dev/stats/hits?start=2026-07-01')
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (stats) {
        if (!Array.isArray(stats)) return;
        stats.forEach(function (entry) {
          if (!entry || typeof entry.name !== 'string' || typeof entry.count !== 'number') return;
          var clean = entry.name;
          if (clean.indexOf('Téléchargement: ') === 0) {
            clean = clean.slice('Téléchargement: '.length);
          }
          if (!clean) return;
          downloadCounts[clean] = entry.count;
        });
        refreshCounters();
      })
      .catch(function () {
        // En cas d'échec, chaque élément reste affiché à 0 téléchargement.
      });
  }

  loadDownloadCounts();

  // ========== CHARGEMENT DES NOTES MOYENNES ==========

  loadReviewStats();

  // ========== INITIALISATION DU COMPTE DEBLOCK ==========

  initDeblockAuth();

  // ========== INITIALISATION ==========

  // Attend que les traductions de la langue courante soient chargées.
  function whenI18nReady() {
    return (window.i18n && window.i18n.ready) ? window.i18n.ready : Promise.resolve();
  }

  // Réapplique tous les textes (statiques + générés) après un changement de langue.
  function refreshTranslations() {
    updateUILanguage();
    if (mods.length > 0) {
      renderList(searchInput.value);
      var routeModId = currentModId();
      if (routeModId) renderDetail(routeModId);
      var authorName = authorFromHash();
      if (authorName) renderAuthorPage(authorName);
    }
    syncCatalogWithLang();
  }

  document.addEventListener('langchange', refreshTranslations);
  whenI18nReady().then(refreshTranslations);

  // ========== HALO QUI SUIT LE CURSEUR (DÉCORATIF) ==========

  var halo = document.getElementById('cursor-halo');
  if (halo && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    window.addEventListener('mousemove', function (e) {
      document.body.classList.add('cursor-active');
      halo.style.transform =
        'translate(' + (e.clientX - 50) + 'px, ' + (e.clientY - 50) + 'px)';
    });
  }

  // ========== SURVEY POPUP ==========
  var surveyOverlay = document.getElementById('survey-overlay');
  var surveyCloseBtn = document.getElementById('survey-close');
  var surveySkipBtn = document.getElementById('survey-skip');
  var surveyLinkBtn = document.getElementById('survey-link');

  function showSurveyPopup() {
    if (!surveyOverlay) return;
    if (localStorage.getItem('multidb-survey-dismissed')) return;
    surveyOverlay.classList.add('active');
  }

  function closeSurvey() {
    if (surveyOverlay) surveyOverlay.classList.remove('active');
  }

  function dismissSurvey() {
    closeSurvey();
    localStorage.setItem('multidb-survey-dismissed', 'true');
  }

  if (surveyCloseBtn) surveyCloseBtn.addEventListener('click', dismissSurvey);
  if (surveySkipBtn) surveySkipBtn.addEventListener('click', dismissSurvey);
  if (surveyOverlay) surveyOverlay.addEventListener('click', function (e) {
    if (e.target === surveyOverlay) dismissSurvey();
  });
  if (surveyLinkBtn) surveyLinkBtn.addEventListener('click', dismissSurvey);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') dismissSurvey();
  });

  setTimeout(showSurveyPopup, 1500);

  // ========== OMBRE ET MODE COMPACT DU HEADER (via i18n.js) ==========
  var siteHeader = document.querySelector('.site-header');
})();
