// CÓDIGO PARA index.tsx (o index.js)

import React from 'react';
import { View } from 'react-native';

// IMPORTANTE: Ajusta esta ruta si es diferente
// Desde index.tsx (dentro de app/), buscamos components/
import ContactList from '../components/ContactList'; 

const HomeScreen = () => {
  return (
    // Renderizamos tu componente de lista aquí
    <ContactList />
  );
};

export default HomeScreen;