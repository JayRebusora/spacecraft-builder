import ItemCard from "./ItemCard";
import ItemAction from "./ItemAction";

function InventoryDisplay({ inventory, onDeleteItem }) {
  if (inventory.length === 0) {
    return <p className="empty-message">No items in the inventory yet.</p>;
  }

  return (
    <div className="inventory-display">
      {inventory.map((item) => (
        <div key={item.id} className="inventory-item">
          <ItemCard
            name={item.name}
            quantity={item.quantity}
            purpose={item.purpose}
          />
          <ItemAction id={item.id} onDelete={onDeleteItem} />
        </div>
      ))}
    </div>
  );
}

export default InventoryDisplay;
