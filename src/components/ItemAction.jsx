function ItemAction({ id, onDelete }) {
  return (
    <button className="delete-btn" onClick={() => onDelete(id)}>
      Delete
    </button>
  );
}

export default ItemAction;
