import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Recibe 'name' y 'phone' como propiedades (props)
const ContactItem = ({ name, phone }) => {
  return (
    <View style={styles.itemContainer}>
      <Text style={styles.nameText}>{name}</Text>
      <Text style={styles.phoneText}>{phone}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  itemContainer: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    backgroundColor: '#fff',
  },
  nameText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  phoneText: {
    fontSize: 14,
    color: '#555',
  },
});

export default ContactItem;