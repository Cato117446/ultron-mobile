import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  StatusBar,
} from 'react-native';

type LogItem = {
  id: string;
  sender: 'ULTRON' | 'SEN';
  text: string;
};

export default function App() {
  const [input, setInput] = useState('');
  const [logs, setLogs] = useState<LogItem[]>([
    {
      id: '1',
      sender: 'ULTRON',
      text: 'Çevrimdışı kontrol merkezi hazır. Emirlerini beklemiyorum; ne istiyorsun?',
    },
  ]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const reply = `Görev kayda alındı: "${trimmed}". Yerel model ve ses paketi bağlandığında yürütülecek.`;
    setLogs((prev) => [
      ...prev,
      { id: String(Date.now()) + '-u', sender: 'SEN', text: trimmed },
      { id: String(Date.now()) + '-a', sender: 'ULTRON', text: reply },
    ]);
    setInput('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#09090b" />
      <View style={styles.header}>
        <Text style={styles.title}>ULTRON // MOBİL</Text>
        <Text style={styles.subtitle}>YEREL KONTROL MERKEZİ (TASLAK)</Text>
      </View>

      <FlatList
        data={logs}
        keyExtractor={(item) => item.id}
        style={styles.list}
        renderItem={({ item }) => (
          <View
            style={[
              styles.bubble,
              item.sender === 'ULTRON' ? styles.ultronBubble : styles.userBubble,
            ]}
          >
            <Text style={styles.sender}>{item.sender}</Text>
            <Text style={styles.msg}>{item.text}</Text>
          </View>
        )}
      />

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Komut veya not yaz..."
          placeholderTextColor="#71717a"
          value={input}
          onChangeText={setInput}
          onSubmitEditing={handleSend}
        />
        <TouchableOpacity style={styles.btn} onPress={handleSend}>
          <Text style={styles.btnText}>GÖNDER</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#09090b' },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#7f1d1d',
    backgroundColor: '#14090b',
  },
  title: { color: '#ef4444', fontSize: 20, fontWeight: '800', letterSpacing: 1.5 },
  subtitle: { color: '#a1a1aa', fontSize: 11, marginTop: 4 },
  list: { flex: 1, padding: 12 },
  bubble: { padding: 12, borderRadius: 10, marginBottom: 10 },
  ultronBubble: { backgroundColor: '#1c1113', borderLeftWidth: 3, borderLeftColor: '#dc2626' },
  userBubble: { backgroundColor: '#18181b', borderLeftWidth: 3, borderLeftColor: '#52525b' },
  sender: { color: '#f87171', fontSize: 11, fontWeight: '700', marginBottom: 4 },
  msg: { color: '#f4f4f5', fontSize: 14, lineHeight: 20 },
  inputRow: {
    flexDirection: 'row',
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: '#27272a',
    backgroundColor: '#111113',
    gap: 8,
  },
  input: {
    flex: 1,
    backgroundColor: '#18181b',
    color: '#ffffff',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#3f3f46',
  },
  btn: { backgroundColor: '#b91c1c', justifyContent: 'center', paddingHorizontal: 16, borderRadius: 8 },
  btnText: { color: '#ffffff', fontWeight: '700', fontSize: 12 },
});