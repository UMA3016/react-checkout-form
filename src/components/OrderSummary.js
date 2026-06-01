import React from "react";

function OrderSummary({ handleOrder }) {
  return (
    <div className="summary">
      <h2>Order Summary</h2>

      <div className="row">
        <span>Product Price</span>
        <span>₹1999</span>
      </div>

      <div className="row">
        <span>Shipping</span>
        <span>₹99</span>
      </div>

      <hr />

      <div className="row total">
        <strong>Total</strong>
        <strong>₹2098</strong>
      </div>

      <button onClick={handleOrder}>
        Place Order
      </button>
    </div>
  );
}

export default OrderSummary;