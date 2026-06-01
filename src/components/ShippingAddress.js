import React from "react";

function ShippingAddress({ shipping, setShipping, errors }) {
  const handleChange = (e) => {
    setShipping({
      ...shipping,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="card">
      <h2>Shipping Address</h2>

      <input
        type="text"
        name="name"
        placeholder="Full Name"
        value={shipping.name}
        onChange={handleChange}
      />
      <span>{errors.name}</span>

      <input
        type="text"
        name="phone"
        placeholder="Phone Number"
        value={shipping.phone}
        onChange={handleChange}
      />
      <span>{errors.phone}</span>

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={shipping.email}
        onChange={handleChange}
      />
      <span>{errors.email}</span>

      <textarea
        name="address"
        placeholder="Address"
        value={shipping.address}
        onChange={handleChange}
      />

      <input
        type="text"
        name="city"
        placeholder="City"
        value={shipping.city}
        onChange={handleChange}
      />

      <input
        type="text"
        name="pincode"
        placeholder="Pincode"
        value={shipping.pincode}
        onChange={handleChange}
      />
      <span>{errors.pincode}</span>
    </div>
  );
}

export default ShippingAddress;