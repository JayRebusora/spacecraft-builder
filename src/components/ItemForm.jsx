import { useState } from "react";

const INITIAL_FORM = {
  name: "",
  quantity: "",
  purpose: "",
  agreeToTerms: false,
};

function ItemForm({ onAddItem }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear the error for this field once the user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: false }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = true;
    if (!formData.quantity || Number(formData.quantity) <= 0)
      newErrors.quantity = true;
    if (!formData.purpose.trim()) newErrors.purpose = true;
    if (!formData.agreeToTerms) newErrors.agreeToTerms = true;
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Submit and reset
    onAddItem({
      name: formData.name,
      quantity: Number(formData.quantity),
      purpose: formData.purpose,
    });
    setFormData(INITIAL_FORM);
    setErrors({});
  };

  return (
    <form className="item-form" onSubmit={handleSubmit} noValidate>
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        className={errors.name ? "error" : ""}
      />
      <input
        type="number"
        name="quantity"
        placeholder="Quantity"
        value={formData.quantity}
        onChange={handleChange}
        className={errors.quantity ? "error" : ""}
      />
      <textarea
        name="purpose"
        placeholder="Purpose"
        value={formData.purpose}
        onChange={handleChange}
        rows="3"
        className={errors.purpose ? "error" : ""}
      />
      <label className={`checkbox-label ${errors.agreeToTerms ? "error" : ""}`}>
        <input
          type="checkbox"
          name="agreeToTerms"
          checked={formData.agreeToTerms}
          onChange={handleChange}
        />
        Agree to Terms
      </label>
      <button type="submit" className="submit-btn">
        Add
      </button>
    </form>
  );
}

export default ItemForm;
