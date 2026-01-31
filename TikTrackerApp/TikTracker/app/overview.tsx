import React from 'react';
import { View, Text, StyleSheet, FlatList, Image } from 'react-native';

const followers = ['alice', 'bob', 'carla'];
const following = ['bob', 'carla', 'danny'];

const notFollowingBack = following.filter(user => !followers.includes(user));
const unfollowers = followers.filter(user => !following.includes(user));

export default function OverviewScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image
          source={{ uri: 'https://i.pravatar.cc/100' }} // fejkprofilbild
          style={styles.avatar}
        />
        <Text style={styles.username}>@dinprofil</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>❌ Inte följer tillbaka</Text>
        <FlatList
          data={notFollowingBack}
          keyExtractor={(item) => item}
          renderItem={({ item }) => <Text style={styles.listItem}>{item}</Text>}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📉 Avföljare</Text>
        <FlatList
          data={unfollowers}
          keyExtractor={(item) => item}
          renderItem={({ item }) => <Text style={styles.listItem}>{item}</Text>}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafafa',
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10,
  },
  username: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#111',
  },
  listItem: {
    fontSize: 15,
    paddingVertical: 4,
    color: '#444',
  },
});
