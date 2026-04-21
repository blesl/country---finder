import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, KeyboardAvoidingView, Platform,
  FlatList
} from 'react-native';

export default function App() {
  // Single state object for both inputs
  const [form, setForm] = useState({ country: '', region: '' });

  // Loading, error, and results state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [results, setResults] = useState([]);

  // Shared handleChange function
  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  // Form validation + API fetch
  const handleSubmit = async () => {
    setError(null);

    // Inline validation
    if (!form.country.trim()) {
      setError('Please enter a country name');
      return;
    }
    if (!form.region.trim()) {
      setError('Please enter a region code');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`https://restcountries.com/v3.1/name/${form.country}`);
      const data = await res.json();
      setResults(data);
    } catch (e) {
      setError('Failed to load data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Clear form and results
  const handleClear = () => {
    setForm({ country: '', region: '' });
    setResults([]);
    setError(null);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Text style={styles.title}>Country Finder</Text>

      {/* Controlled Input 1 */}
      <TextInput
        style={styles.input}
        placeholder="Enter country name"
        value={form.country}
        onChangeText={(val) => handleChange('country', val)}
      />

      {/* Controlled Input 2 */}
      <TextInput
        style={styles.input}
        placeholder="Enter region code"
        value={form.region}
        onChangeText={(val) => handleChange('region', val)}
      />

      {/* Inline error message */}
      {error && <Text style={styles.errorText}>{error}</Text>}

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={styles.submitBtn}
          onPress={handleSubmit}
          disabled={loading}
        >
          <Text style={styles.btnText}>Search</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.clearBtn} onPress={handleClear}>
          <Text style={styles.btnText}>Clear</Text>
        </TouchableOpacity>
      </View>

      {/* Loading state */}
      {loading && <Text style={styles.loadingText}>Searching...</Text>}

      {/* API Results List */}
      <FlatList
        data={results}
        keyExtractor={(item, idx) => idx.toString()}
        style={{ marginTop: 10 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.name?.common}</Text>
            <Text style={styles.cardInfo}>Region: {item.region}</Text>
            <Text style={styles.cardInfo}>Population: {item.population}</Text>
          </View>
        )}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
    marginBottom: 12,
  },
  errorText: {
    color: 'red',
    marginBottom: 8,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
  },
  submitBtn: {
    flex: 1,
    backgroundColor: '#248aff',
    padding: 10,
    borderRadius: 6,
    alignItems: 'center',
  },
  clearBtn: {
    flex: 1,
    backgroundColor: '#999',
    padding: 10,
    borderRadius: 6,
    alignItems: 'center',
  },
  btnText: {
    color: 'white',
  },
  loadingText: {
    textAlign: 'center',
    marginVertical: 10,
  },
  card: {
    borderWidth: 1,
    borderColor: '#eee',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  cardInfo: {
    marginTop: 4,
    color: '#555',
  }
});