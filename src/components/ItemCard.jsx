function ItemCard({ name, quantity, purpose }) {
  return (
    <div className="item-card">
      <h3>{name}</h3>
      <p>
        <strong>Quantity:</strong> {quantity}
      </p>
      <p>
        <strong>Purpose:</strong> {purpose}
      </p>
    </div>
  );
}

export default ItemCard;
