import { useState } from "react";
import Logo from "./components/Logo";
import Form from "./components/Form";
import PackingList from "./components/PackingList";
import Stats from "./components/Stats";

// const initialItems = [
//   { id: 1, description: "Passports", quantity: 2, packed: false },
//   { id: 2, description: "Socks", quantity: 12, packed: false },
// ];

const App = () => {
  const [items, setNewItems] = useState([]);

  function handleStateChange(item) {
    setNewItems((items) => [...items, item]);
  }

  function handleItemDelete(id) {
    setNewItems((items) => items.filter((item) => item.id !== id));
  }

  function handleToggleItem(id) {
    setNewItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  }
  function handleReset() {
    if (items.length === 0) return;

    const userConfirm = window.confirm("Are you sure you want to reset?");
    if (userConfirm) setNewItems([]);
    else return;
  }
  return (
    <div className="app">
      <Logo />
      <Form onStateChange={handleStateChange} onReset={handleReset} />
      <PackingList
        items={items}
        onItemDelete={handleItemDelete}
        onToggleItem={handleToggleItem}
      />
      <Stats items={items} />
    </div>
  );
};

export default App;
