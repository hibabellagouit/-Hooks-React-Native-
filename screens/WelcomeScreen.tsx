import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';

const logo = require('@/assets/images/images.jpg');

const WelcomeScreen: React.FC = () => {
  const colorScheme = useColorScheme();

  const effectiveIsLight = colorScheme === 'light';

  const palette = effectiveIsLight
    ? { background: '#F8FAFC', text: '#0F172A', accent: '#6366F1' }
    : { background: '#020617', text: '#F1F5F9', accent: '#6366F1' };

  return (
    <ScrollView style={[styles.container, { backgroundColor: palette.background }]}>
      {/* Header */}
      <View style={styles.headerWrapper}>
        <Image source={logo} style={styles.image} />
        <Text style={[styles.headerText, { color: palette.text }]}>
          TechNova App 🚀
        </Text>
      </View>

      {/* Description */}
      <Text style={[styles.regularText, { color: palette.text }]}>
        Bienvenue dans TechNova App, votre plateforme digitale moderne.

Explorez des fonctionnalités intelligentes, gérez vos projets, suivez vos données et améliorez votre productivité au quotidien.
      </Text>

      {/* Accent bar */}
      <View style={[styles.accentBar, { backgroundColor: palette.accent }]} />

      {/* Info */}
      <Text style={[styles.infoText, { color: palette.text }]}>
        📱 Thème automatique activé : {effectiveIsLight ? 'Clair' : 'Sombre'}
      </Text>

      <Text style={[styles.footerText, { color: palette.text }]}>
        Propulsé par React Native & TypeScript
      </Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 10,
  },
  headerText: {
    fontSize: 28,
    fontWeight: '700',
    paddingLeft: 12,
  },
  regularText: {
    fontSize: 18,
    paddingHorizontal: 24,
    marginVertical: 12,
    textAlign: 'center',
    lineHeight: 26,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 18,
  },
  accentBar: {
    height: 6,
    marginHorizontal: 40,
    borderRadius: 10,
    marginVertical: 20,
  },
  infoText: {
    fontSize: 14,
    textAlign: 'center',
    opacity: 0.8,
  },
  footerText: {
    marginTop: 30,
    fontSize: 13,
    textAlign: 'center',
    opacity: 0.6,
    marginBottom: 40,
  },
});

export default WelcomeScreen;
