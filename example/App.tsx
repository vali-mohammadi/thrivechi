import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, Button } from 'react-native';
import { Thrivechi } from '../src';

export default function App() {
  const [value, setValue] = useState(72);

  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.container}>
        <Text style={styles.title}>Thrivechi</Text>
        <Text style={styles.subtitle}>The anti-tamagotchi that thrives on self-care</Text>

        <View style={styles.demo}>
          <Thrivechi value={value} size={160} showValue animated />
        </View>

        <View style={styles.controls}>
          <Button title="-10" onPress={() => setValue(Math.max(0, value - 10))} />
          <Text style={styles.value}>{value}%</Text>
          <Button title="+10" onPress={() => setValue(Math.min(100, value + 10))} />
        </View>

        <Text style={styles.hint}>
          Higher value = happier character, greener, bigger smile. The more you nurture, the more it thrives.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 32, textAlign: 'center' },
  demo: { marginVertical: 24 },
  controls: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 24 },
  value: { fontSize: 18, fontWeight: '600', minWidth: 60, textAlign: 'center' },
  hint: { fontSize: 13, color: '#555', textAlign: 'center', maxWidth: 280 },
});
