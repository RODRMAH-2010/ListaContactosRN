/// components/ProfileCard.tsx
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

type ProfileCardProps = {
  name: string;
  email: string;
  avatar: string;
};

export const ProfileCard: React.FC<ProfileCardProps> = ({ name, email, avatar }) => {
  return (
    <View style={styles.card}>
      <Image source={{ uri: avatar }} style={styles.avatar} />
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.email}>{email}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  avatar: { width: 120, height: 120, borderRadius: 60, marginBottom: 15 },
  name: { fontSize: 20, fontWeight: '600' },
  email: { fontSize: 16, color: 'gray' },
});
