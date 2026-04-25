import { useState } from 'react';
import PropertyForm from './components/PropertyForm';
import PropertyItem from './components/PropertyItem';

function App() {
  const [properties, setProperties] = useState([
    { id: 1, title: 'Пентхаус', price: 500000 },
    { id: 2, title: 'Дом у озера', price: 750000 }
  ]);

  // 1. CREATE
  const addProperty = (data) => {
    setProperties([...properties, { id: Date.now(), ...data }]);
  };

  // 2. DELETE
  const deleteProperty = (id) => {
    setProperties(properties.filter(p => p.id !== id));
  };

  // 3. UPDATE (Новая логика!)
  const updateProperty = (id, updatedData) => {
    setProperties(properties.map(p => 
      p.id === id ? { ...p, ...updatedData } : p
    ));
  };

  return (
    <div style={{ maxWidth: '500px', margin: '50px auto', fontFamily: 'Arial' }}>
      <h2>Real Estate CRUD 🏠</h2>
      
      <PropertyForm onAdd={addProperty} />

      <div style={{ marginTop: '20px' }}>
        {properties.map(p => (
          <PropertyItem 
            key={p.id} 
            property={p} 
            onDelete={deleteProperty} 
            onUpdate={updateProperty} 
          />
        ))}
      </div>
    </div>
  );
}

export default App;