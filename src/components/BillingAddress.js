import React from "react";

function BillingAddress({
  billing,
  setBilling,
  sameAddress,
  setSameAddress,
}) {
  const handleChange = (e) => {
    setBilling({
      ...billing,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="card">
      <h2>Billing Address</h2>

      <label>
        <input
          type="checkbox"
          checked={sameAddress}
          onChange={() =>
            setSameAddress(!sameAddress)
          }
        />
        Same as Shipping Address
      </label>

      {!sameAddress && (
        <>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={billing.name}
            onChange={handleChange}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={billing.phone}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={billing.email}
            onChange={handleChange}
          />

          <textarea
            name="address"
            placeholder="Address"
            value={billing.address}
            onChange={handleChange}
          />

          <input
            type="text"
            name="city"
            placeholder="City"
            value={billing.city}
            onChange={handleChange}
          />

          <input
            type="text"
            name="pincode"
            placeholder="Pincode"
            value={billing.pincode}
            onChange={handleChange}
          />
        </>
      )}
    </div>
  );
}

export default BillingAddress;