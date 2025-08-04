import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, Image, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Blog</Text>
      <Text style={styles.subHeader}>by Mohit Choubey</Text>
      <Text style={styles.date}>August 1, 2025</Text>
      <ScrollView style={styles.posts}>
        <View style={styles.post}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80' }}
            style={styles.postImage}
          />
          <Text style={styles.postTitle}>Welcome to My Blog</Text>
          <Text style={styles.postContent}>
            This is my first post! I'm excited to start sharing my thoughts and experiences here.
          </Text>
          <Button
            title="Read More"
            onPress={() => Alert.alert('Read More', 'You clicked Read More!')}
          />
        </View>
        <View style={styles.post}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80' }}
            style={styles.postImage}
          />
          <Text style={styles.postTitle}>React Native Tips</Text>
          <Text style={styles.postContent}>
            Today I'll share some tips for building apps with React Native. Stay tuned!
          </Text>
          <Button
            title="Read More"
            onPress={() => Alert.alert('Read More', 'You clicked Read More!')}
          />
        </View>
        {/* New Nature Post */}
        <View style={styles.post}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80' }}
            style={styles.postImage}
          />
          <Text style={styles.postTitle}>The Beauty of Nature</Text>
          <Text style={styles.postContent}>
            Nature is full of wonders. From lush forests to serene lakes, exploring the outdoors brings peace and inspiration.
          </Text>
          <Button
            title="Read More"
            onPress={() => Alert.alert('Read More', 'Discover more about nature!')}
          />
        </View>
      </ScrollView>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e1dfd5ff',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 50,
  },
  header: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subHeader: {
    fontSize: 18,
    color: '#555',
    marginBottom: 2,
  },
  date: {
    fontSize: 14,
    color: '#888',
    marginBottom: 16,
  },
  posts: {
    width: '95%',
  },
  post: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  postImage: {
    width: '100%',
    height: 180,
    borderRadius: 8,
    marginBottom: 12,
  },
  postTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  postContent: {
    fontSize: 16,
    color: '#333',
    marginBottom: 12,
  },
});
