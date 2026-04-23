import { useEffect, useState } from 'react';
import { getItems } from './api.js';
import ItemForm from './ItemForm.jsx';
import ItemList from './ItemList.jsx';
function App() {
  const [items, setItems] = useState([]);
  const fetchItems = async () => {
    const res = await getItems();
    setItems(res.data);
  };
  useEffect(() => {
    fetchItems();
  }, []);
  return (
  <div style={{ maxWidth: '700px', margin: '2rem auto', fontFamily: 'sans-serif' }}>
    <h1>Item Manager</h1>
    <ItemForm onItemAdded={fetchItems} />
    <ItemList items={items} onRefresh={fetchItems} />
 </div>
 );
}

export default App;
