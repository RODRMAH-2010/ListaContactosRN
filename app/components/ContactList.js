import React, { useState } from 'react';
import { View, Text, FlatList, Button, StyleSheet, TextInput } from 'react-native';
import ContactItem from './ContactItem';

// Datos iniciales para el estado
const initialContacts = [
  { id: '1', name: 'Ana Rodríguez', phone: '555-1234' },
];

const ContactList = () => {
  const [contacts, setContacts] = useState(initialContacts);
  
  // 1. NUEVOS ESTADOS para guardar el texto que el usuario escribe
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');

  const addContactHandler = () => {
    // 2. VALIDACIÓN: Evita agregar contactos vacíos
    if (newName.trim() === '' || newPhone.trim() === '') {
      alert("Por favor, ingresa un nombre y un teléfono.");
      return;
    }
    
    const newContact = {
      id: Date.now().toString(),
      // 3. Usa los datos introducidos por el usuario
      name: newName, 
      phone: newPhone,
    };

    setContacts(prevContacts => [...prevContacts, newContact]);

    // 4. Limpia los inputs después de agregar
    setNewName('');
    setNewPhone('');
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Lista de Contactos (Con Inputs)</Text>
      
      {/* SECCIÓN DE INPUTS */}
      <View style={styles.inputContainer}>
        {/* Input para el Nombre */}
        <TextInput
          placeholder="Nombre del Contacto"
          value={newName}
          onChangeText={setNewName} // Actualiza el estado 'newName'
          style={styles.input}
        />
        {/* Input para el Teléfono */}
        <TextInput
          placeholder="Número de Teléfono"
          value={newPhone}
          onChangeText={setNewPhone} // Actualiza el estado 'newPhone'
          style={styles.input}
          keyboardType="phone-pad"
        />
        
        <Button 
          title="Agregar Contacto" 
          onPress={addContactHandler}
          color="#007AFF" 
        />
      </View>
      
      <View style={styles.listContainer}>
        <FlatList
          data={contacts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ContactItem 
              name={item.name} 
              phone={item.phone} 
            />
          )}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 10,
    backgroundColor: '#f9f9f9',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    color: '#333',
  },
  inputContainer: { // Estilos para el formulario
    marginBottom: 20,
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  input: {
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
  listContainer: {
    flex: 1,
    marginTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#ccc'
  },
});

export default ContactList;