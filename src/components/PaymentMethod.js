import React from "react";

function PaymentMethod({
  paymentMethod,
  setPaymentMethod,
  payment,
  setPayment,
  errors,
}) {
  const handleChange = (e) => {
    setPayment({
      ...payment,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="card">
      <h2>Payment Method</h2>

      <select
        value={paymentMethod}
        onChange={(e) =>
          setPaymentMethod(e.target.value)
        }
      >
        <option value="UPI">UPI</option>
        <option value="Credit Card">
          Credit Card
        </option>
        <option value="Debit Card">
          Debit Card
        </option>
        <option value="Wallet">Wallet</option>
      </select>

      {(paymentMethod === "Credit Card" ||
        paymentMethod === "Debit Card") && (
        <>
          <input
            type="text"
            name="cardNumber"
            placeholder="Card Number"
            value={payment.cardNumber}
            onChange={handleChange}
          />
          <span>{errors.cardNumber}</span>

          <input
            type="text"
            name="cvv"
            placeholder="CVV"
            value={payment.cvv}
            onChange={handleChange}
          />
          <span>{errors.cvv}</span>

          <input
            type="month"
            name="expiry"
            value={payment.expiry}
            onChange={handleChange}
          />
        </>
      )}

      {paymentMethod === "UPI" && (
        <>
          <input
            type="text"
            name="upiId"
            placeholder="Enter UPI ID"
            value={payment.upiId}
            onChange={handleChange}
          />
          <span>{errors.upiId}</span>
        </>
      )}
    </div>
  );
}

export default PaymentMethod;