import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Button,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

export default function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [userId, setUserId] = useState('');

  const [serverResponse, setServerResponse] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    fetchPosts();
  }, []);

  async function fetchPosts() {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(`Błąd odpowiedzi serwera: ${response.status}`);
      }

      const data = await response.json();
      setPosts(data);
    } catch (err) {
      setError('Nie udało się pobrać danych z serwera.');
    } finally {
      setLoading(false);
    }
  }

  async function createPost() {
    if (!title.trim() || !body.trim() || !userId.trim()) {
      Alert.alert('Błąd formularza', 'Uzupełnij pola: title, body oraz userId.');
      return;
    }

    try {
      setSending(true);
      setError('');
      setSuccessMessage('');
      setServerResponse(null);

      const newPost = {
        title: title.trim(),
        body: body.trim(),
        userId: Number(userId),
      };

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newPost),
      });

      if (!response.ok) {
        throw new Error(`Błąd odpowiedzi serwera: ${response.status}`);
      }

      const data = await response.json();

      setServerResponse(data);
      setSuccessMessage('Post został poprawnie wysłany na serwer.');
      setPosts((currentPosts) => [data, ...currentPosts]);
      
      setTitle('');
      setBody('');
      setUserId('');
    } catch (err) {
      setError('Nie udało się wysłać danych na serwer.');
    } finally {
      setSending(false);
    }
  }

  function renderPost({ item }) {
    return (
      <View style={styles.postCard}>
        <Text style={styles.postId}>ID: {item.id}</Text>
        <Text style={styles.postTitle}>{item.title}</Text>
        <Text style={styles.postBody}>{item.body}</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <Text style={styles.mainTitle}>Mobilne aplikacje sieciowe</Text>
        <Text style={styles.subtitle}>GET i POST z REST API</Text>

        <View style={styles.formContainer}>
          <Text style={styles.sectionTitle}>Dodaj nowy post</Text>

          <TextInput
            style={styles.input}
            placeholder="title"
            value={title}
            onChangeText={setTitle}
          />

          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="body"
            value={body}
            onChangeText={setBody}
            multiline
          />

          <TextInput
            style={styles.input}
            placeholder="userId"
            value={userId}
            onChangeText={setUserId}
            keyboardType="numeric"
          />

          <Button
            title={sending ? 'Wysyłanie...' : 'Wyślij'}
            onPress={createPost}
            disabled={sending}
          />

          {successMessage ? (
            <Text style={styles.successText}>{successMessage}</Text>
          ) : null}

          {serverResponse ? (
            <View style={styles.responseBox}>
              <Text style={styles.responseTitle}>Odpowiedź serwera:</Text>
              <Text>ID: {serverResponse.id}</Text>
              <Text>Title: {serverResponse.title}</Text>
              <Text>Body: {serverResponse.body}</Text>
              <Text>UserId: {serverResponse.userId}</Text>
            </View>
          ) : null}
        </View>

        <View style={styles.listHeader}>
          <Text style={styles.sectionTitle}>Lista postów z API</Text>
          <Button title="Odśwież" onPress={fetchPosts} />
        </View>

        {loading ? (
          <View style={styles.centerBox}>
            <ActivityIndicator size="large" />
            <Text style={styles.loadingText}>Ładowanie danych...</Text>
          </View>
        ) : error ? (
          <View style={styles.centerBox}>
            <Text style={styles.errorText}>{error}</Text>
            <Button title="Spróbuj ponownie" onPress={fetchPosts} />
          </View>
        ) : (
          <FlatList
            data={posts}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderPost}
            contentContainerStyle={styles.listContent}
          />
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#eef2f5',
  },
  container: {
    flex: 1,
    padding: 16,
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10,
  },
  subtitle: {
    fontSize: 15,
    textAlign: 'center',
    color: '#555',
    marginBottom: 16,
  },
  formContainer: {
    backgroundColor: '#ffffff',
    padding: 14,
    borderRadius: 12,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#d6dce1',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#f7f9fb',
    borderWidth: 1,
    borderColor: '#cbd3da',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  textArea: {
    minHeight: 70,
    textAlignVertical: 'top',
  },
  successText: {
    color: '#0a7a2f',
    marginTop: 10,
    fontWeight: 'bold',
  },
  responseBox: {
    marginTop: 10,
    padding: 10,
    backgroundColor: '#eef7ff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#b8d8f5',
  },
  responseTitle: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  listHeader: {
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#d6dce1',
  },
  listContent: {
    paddingBottom: 30,
  },
  postCard: {
    backgroundColor: '#ffffff',
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#d6dce1',
  },
  postId: {
    fontWeight: 'bold',
    color: '#555',
    marginBottom: 4,
  },
  postTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  postBody: {
    color: '#333',
    lineHeight: 20,
  },
  centerBox: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#d6dce1',
  },
  loadingText: {
    marginTop: 10,
  },
  errorText: {
    color: '#b00020',
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
});