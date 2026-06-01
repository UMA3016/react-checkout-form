import React, { useState } from "react";
import "./App.css";

import ShippingAddress from "./components/ShippingAddress";
import BillingAddress from "./components/BillingAddress";
import PaymentMethod from "./components/PaymentMethod";
import OrderSummary from "./components/OrderSummary";

function App() {
  const [sameAddress, setSameAddress] = useState(true);

  const [shipping, setShipping] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    pincode: "",
  });

  const [billing, setBilling] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    pincode: "",
  });

  const [paymentMethod, setPaymentMethod] =
    useState("UPI");

  const [payment, setPayment] = useState({
    cardNumber: "",
    cvv: "",
    expiry: "",
    upiId: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};

    if (shipping.name.trim().length < 3) {
      newErrors.name =
        "Name must be at least 3 characters";
    }

    if (!/^[6-9]\d{9}$/.test(shipping.phone)) {
      newErrors.phone =
        "Enter valid 10 digit phone";
    }

    if (!/\S+@\S+\.\S+/.test(shipping.email)) {
      newErrors.email =
        "Enter valid email";
    }

    if (!/^\d{6}$/.test(shipping.pincode)) {
      newErrors.pincode =
        "Pincode must be 6 digits";
    }

    if (
      paymentMethod === "Credit Card" ||
      paymentMethod === "Debit Card"
    ) {
      if (
        !/^\d{16}$/.test(payment.cardNumber)
      ) {
        newErrors.cardNumber =
          "Card number must be 16 digits";
      }

      if (!/^\d{3}$/.test(payment.cvv)) {
        newErrors.cvv =
          "CVV must be 3 digits";
      }

      if (!payment.expiry) {
        newErrors.expiry =
          "Expiry date required";
      }
    }

    if (paymentMethod === "UPI") {
      if (
        !/^[a-zA-Z0-9._-]+@[a-zA-Z]+$/.test(
          payment.upiId
        )
      ) {
        newErrors.upiId =
          "Enter valid UPI ID";
      }
    }

    setErrors(newErrors);

    return (
      Object.keys(newErrors).length === 0
    );
  };

  const handleOrder = () => {
    if (validate()) {
      alert("Order Placed Successfully!");

      console.log({
        shipping,
        billing,
        paymentMethod,
        payment,
      });
    }
  };

  return (
    <div className="container">
      <h1>E-Commerce Checkout Form</h1>

      <div className="checkout">
        <div className="left">

          <ShippingAddress
            shipping={shipping}
            setShipping={setShipping}
            errors={errors}
          />

          <BillingAddress
            billing={billing}
            setBilling={setBilling}
            sameAddress={sameAddress}
            setSameAddress={
              setSameAddress
            }
          />

          <PaymentMethod
            paymentMethod={
              paymentMethod
            }
            setPaymentMethod={
              setPaymentMethod
            }
            payment={payment}
            setPayment={setPayment}
            errors={errors}
          />
        </div>

        <div className="right">
          <OrderSummary
            handleOrder={handleOrder}
          />
        </div>
      </div>
    </div>
  );
}

export default App;