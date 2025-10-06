// App.js (ubicado en dorian/app/)

import React from 'react';

// RUTA FINAL CORRECTA: 
// Empieza en el directorio actual (la carpeta 'app') y va directamente a 'components'
import ContactList from './components/ContactList'; 

const App = () => {
  return <ContactList />;
};

export default App;