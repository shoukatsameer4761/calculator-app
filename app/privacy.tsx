import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { PageHeader, Screen } from '@/components/Screen';
import { useAppStore } from '@/store/AppStore';
import { makeTheme } from '@/theme/theme';

const sections = [
  { title: 'Information stored on your device', body: 'Calyndo stores up to 100 recent calculation expressions, results and timestamps, along with your theme, bird buddy, haptic feedback and result precision preferences. This information stays in local app storage.' },
  { title: 'Information collected or shared', body: 'Calyndo does not require an account or send personal information, calculation history or preferences to the developer. The app has no advertising, analytics or social tracking services. Calculations and conversions run on your device.' },
  { title: 'Retention and deletion', body: 'Clear saved calculations from the History screen. Uninstalling Calyndo or clearing its app storage normally removes locally saved data. Android device backup settings may affect whether app data is included in a backup.' },
  { title: 'Children', body: 'Calyndo is a general-purpose utility and does not knowingly collect personal information from children.' },
  { title: 'Security', body: 'Calyndo keeps history and preferences in local app storage and does not transmit them to the developer. Keep your device secure and use its available screen-lock and backup controls.' },
  { title: 'Changes and contact', body: 'If the app’s data practices change, this policy will be updated. Before release, publish the matching web policy and add the legal developer name and a monitored privacy email to both policies.' },
  { title: 'Privacy contact', body: 'Developer: Childs Fun Games. Privacy email: privacy@childsfungames.com.' },
];

export default function PrivacyScreen() {
  const { settings } = useAppStore();
  const theme = makeTheme(settings.theme);
  return <Screen scroll>
    <PageHeader title="Privacy policy" subtitle="Calyndo · Last updated December 18, 2026" />
    <Text style={[styles.intro, { color: theme.colors.text }]}>Your calculations are yours. Calyndo is designed to work offline and keep its history and preferences on your device.</Text>
    {sections.map((section) => <View key={section.title} style={styles.section}>
      <Text style={[styles.heading, { color: theme.colors.text }]}>{section.title}</Text>
      <Text style={[styles.body, { color: theme.colors.muted }]}>{section.body}</Text>
    </View>)}
  </Screen>;
}

const styles = StyleSheet.create({
  intro: { fontSize: 15, lineHeight: 23, marginBottom: 24 },
  section: { marginBottom: 21 },
  heading: { fontSize: 16, fontWeight: '700', marginBottom: 7 },
  body: { fontSize: 14, lineHeight: 21 },
});
