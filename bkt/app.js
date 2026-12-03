import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import { Card } from 'react-native-paper';

export default function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState('Chưa lưu nội dung');

  const handleSave = () => {
    const val = text.trim();
    if (val !== '') setResult(`Nội dung đã lưu: ${val}`);
  };

  const handleClear = () => {
    setText('');
    setResult('Chưa lưu nội dung');
  };

  return (
    <View style={s.container}>
      <Text style={s.header}>Ghi nhớ nhanh</Text>
      <Card style={s.card}>
        <TextInput style={s.input} placeholder="Nhập nội dung..." value={text} onChangeText={setText} />
        <View style={s.row}>
          <TouchableOpacity style={[s.btn, s.save]} onPress={handleSave}>
            <Text style={s.txt}>Lưu</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[s.btn, s.clear]} onPress={handleClear}>
            <Text style={s.txt}>Xóa</Text>
          </TouchableOpacity>
        </View>
        <View style={s.box}>
          <Text style={s.label}>Kết quả:</Text>
          <Text style={s.val}>{result}</Text>
        </View>
      </Card>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', backgroundColor: '#ecf0f1', padding: 16 },
  header: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 15 },
  card: { padding: 16, borderRadius: 8 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 10, fontSize: 16, marginBottom: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 10, marginBottom: 16 },
  btn: { flex: 1, padding: 12, borderRadius: 6, alignItems: 'center' },
  save: { backgroundColor: '#2ecc71' },
  clear: { backgroundColor: '#e74c3c' },
  txt: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  box: { backgroundColor: '#f9f9f9', padding: 12, borderRadius: 6, borderWidth: 1, borderColor: '#eee' },
  label: { fontSize: 12, color: '#666', marginBottom: 4 },
  val: { fontSize: 16, color: '#333' },
});