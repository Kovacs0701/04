import { useState } from 'react';
import './App.css';

function App() {
  // Példa adatok
  const [items] = useState([
    'Pagani',
    'Lamborghini',
    'Ferrari',
    'Nissan',
    'Ford',
    'Subaru',
    'Volvo',
  ]);

  
  const [search, setSearch] = useState('');

 
  const filteredItems = items.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="App">
      <h1>Lista szűrése keresés alapján</h1>

      
      <input
        type="text"
        placeholder="Keresés..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      
      <ul>
        {filteredItems.length > 0 ? (
          filteredItems.map((item, index) => <li key={index}>{item}</li>)
        ) : (
          <li>Nincs találat</li>
        )}
      </ul>
    </div>
  );
}

export default App;
