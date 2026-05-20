import { useState } from "react";
import ItemForm from "./ItemForm";
import InventoryDisplay from "./InventoryDisplay";

function SpacecraftBuilder() {
  const [inventory, setInventory] = useState([]);

  // Callback to add an item to inventory (passed to ItemForm)
  const addItem = (item) => {
    const newItem = {
      id: crypto.randomUUID(),
      ...item,
    };
    setInventory((prev) => [...prev, newItem]);
  };

  // Callback to delete an item by ID (passed down to InventoryDisplay -> ItemAction)
  const deleteItem = (id) => {
    setInventory((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="spacecraft-builder">
      <h1>Spacecraft Builder</h1>
      <h2>Add an Item to the Inventory</h2>
      <ItemForm onAddItem={addItem} />
      <h2>Inventory</h2>
      <InventoryDisplay inventory={inventory} onDeleteItem={deleteItem} />
    </div>
  );
}

export default SpacecraftBuilder;
