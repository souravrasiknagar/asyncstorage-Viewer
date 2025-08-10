// src/screens/debug/AsyncStorageViewer.tsx
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  TextInput,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AsyncStorageViewer = () => {
  const [storageData, setStorageData] = useState<
    { key: string; value: string }[]
  >([]);
  const [newKey, setNewKey] = useState('');
  const [newValue, setNewValue] = useState('');

  const loadStorage = async () => {
    try {
      const keys = await AsyncStorage.getAllKeys();
      const result = await AsyncStorage.multiGet(keys);
      setStorageData(
        result.map(([key, value]) => ({ key, value: value || '' })),
      );
    } catch (error) {
      console.error('Error loading storage:', error);
    }
  };

  const clearKey = async (key: string) => {
    await AsyncStorage.removeItem(key);
    Alert.alert('Deleted', `Key "${key}" removed`);
    loadStorage();
  };

  const clearAll = async () => {
    await AsyncStorage.clear();
    Alert.alert('Cleared', 'All AsyncStorage data removed');
    loadStorage();
  };

  const saveKeyValue = async () => {
    if (!newKey.trim()) {
      Alert.alert('Error', 'Key cannot be empty');
      return;
    }
    try {
      await AsyncStorage.setItem(newKey, newValue);
      Alert.alert('Saved', `Key "${newKey}" saved`);
      setNewKey('');
      setNewValue('');
      loadStorage();
    } catch (error) {
      console.error('Error saving key-value:', error);
    }
  };

  useEffect(() => {
    loadStorage();
  }, []);

  return (
    <View style={styles.container}>
      {/* Add new key-value section */}
      <View style={styles.addContainer}>
        <TextInput
          style={styles.input}
          placeholder="Key"
          value={newKey}
          onChangeText={setNewKey}
          placeholderTextColor={'#888'}
        />
        <TextInput
          style={styles.input}
          placeholder="Value"
          value={newValue}
          onChangeText={setNewValue}
          placeholderTextColor={'#888'}
        />
        <TouchableOpacity style={styles.saveBtn} onPress={saveKeyValue}>
          <Text style={styles.saveText}>Save / Update</Text>
        </TouchableOpacity>
      </View>

      {/* Clear All Button */}
      <TouchableOpacity style={styles.clearAllBtn} onPress={clearAll}>
        <Text style={styles.clearText}>Clear All</Text>
      </TouchableOpacity>

      {/* Storage Data */}
      <ScrollView>
        {storageData.length === 0 ? (
          <Text style={styles.emptyText}>No AsyncStorage data found</Text>
        ) : (
          storageData.map(({ key, value }) => (
            <View key={key} style={styles.item}>
              <Text style={styles.key}>{key}</Text>
              <Text style={styles.value}>{value}</Text>
              <TouchableOpacity onPress={() => clearKey(key)}>
                <Text style={styles.delete}>❌</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
};

export default AsyncStorageViewer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#000',
    // alignItems: 'center',
    // justifyContent: 'center',
  },
  addContainer: { marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 6,
    marginBottom: 8,
    color: '#fff',
    backgroundColor: '#222',
  },
  saveBtn: {
    backgroundColor: 'green',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveText: { color: '#fff', fontWeight: 'bold' },
  clearAllBtn: {
    backgroundColor: 'red',
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
  },
  clearText: { color: '#fff', fontWeight: 'bold', textAlign: 'center' },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  key: { fontWeight: 'bold', flex: 1, color: '#fff' },
  value: { flex: 2, color: '#fff' },
  delete: { color: 'red', fontSize: 18 },
  emptyText: { textAlign: 'center', marginTop: 50, color: '#888' },
});
