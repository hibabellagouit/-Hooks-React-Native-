# 📱 Hooks React Native – Thème clair / sombre avec useColorScheme

## Aperçu

Ce projet met en place un écran d’accueil **React Native** qui s’adapte automatiquement au thème système (**clair / sombre**) grâce au hook `useColorScheme`.

L’interface applique dynamiquement :

* 🎨 Une couleur de fond
* 📝 Une couleur de texte
* 🟠 Une couleur d’accent

Le thème se met à jour instantanément lorsque le thème de l’appareil change. L’application fonctionne **hors connexion** et utilise uniquement des assets locaux.

---

## 🎯 Objectifs d’apprentissage

À la fin de ce lab, vous serez capable de :

* ✅ Importer et utiliser le hook `useColorScheme`.
* ✅ Comprendre les valeurs possibles : `light`, `dark`, `null`.
* ✅ Construire un mini système de thème (**palette**) sans dépendances externes.
* ✅ Appliquer des styles conditionnels proprement.
* ✅ Tester le changement de thème sur Android et iOS.

---

## 🧰 Prérequis

* Node.js et npm (ou yarn)
* Un environnement React Native fonctionnel (Expo recommandé)
* Un émulateur Android ou un simulateur iOS
* Connaissances de base :

  * `ScrollView`
  * `View`
  * `Text`
  * `Image`
  * `StyleSheet`

---

## 🧠 Notions clés

### 🔹 Hook

Une fonction qui permet d’accéder aux fonctionnalités React dans un composant fonctionnel.

### 🔹 useColorScheme

Permet de détecter automatiquement le thème système de l’appareil.

Valeurs possibles :

* `light`
* `dark`
* `null` (non détecté)

### 🔹 Styles conditionnels

Utilisation d’un tableau de styles :

```
style={[styleFixe, styleVariable]}
```

### 🔹 Contraste

Assurer une bonne lisibilité :

* Texte foncé sur fond clair
* Texte clair sur fond foncé

---

## 🏗️ Architecture du projet

### 🎯 Objectif principal

Créer un écran `WelcomeScreen` qui :

* Détecte le thème système.
* Applique automatiquement les bonnes couleurs.
* Fonctionne hors ligne avec un logo local.

### 📦 Palette de couleurs

| Mode   | Fond    | Texte   | Accent  |
| ------ | ------- | ------- | ------- |
| Clair  | #EDEFEE | #333333 | #EE9972 |
| Sombre | #333333 | #EDEFEE | #EE9972 |

---

## 🧩 Fonctionnement dans le code

### 1️⃣ Détection du thème

```ts
const colorScheme = useColorScheme();
const effectiveIsLight = colorScheme === 'light';
```

---

### 2️⃣ Création de la palette

```ts
const palette = effectiveIsLight
  ? { background: '#EDEFEE', text: '#333333', accent: '#EE9972' }
  : { background: '#333333', text: '#EDEFEE', accent: '#EE9972' };
```

---

### 3️⃣ Application des styles dynamiques

```ts
<ScrollView style={[styles.container, { backgroundColor: palette.background }]}>

<Text style={[styles.headerText, { color: palette.text }]}>

<View style={[styles.accentBar, { backgroundColor: palette.accent }]} />
```

---

### 4️⃣ Asset local

Le logo est chargé depuis les assets locaux pour garantir un fonctionnement hors ligne :

```ts
const logo = require('@/assets/images/icon.png');
```

---

## ▶️ Lancer le projet

```bash
npm install
npx expo start
```

Ouvrez ensuite :

* 📱 Un émulateur Android
* 🍎 Un simulateur iOS

Changez le thème système pour voir l’interface s’adapter automatiquement.

---






<img width="1366" height="728" alt="localhost_8081 - Google Chrome 09_01_2026 17_36_04" src="https://github.com/user-attachments/assets/44615e9b-3ee1-47c7-9a88-1779323f3994" />


 
---

