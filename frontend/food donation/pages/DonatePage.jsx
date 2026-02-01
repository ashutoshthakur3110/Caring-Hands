import React, { useState } from 'react';
import Dashboard from '../components/Dashboard';
import FrontImg from '../components/FrontImg';
import Footer from '../components/Footer';
import "../css/donatePage.css";

const DonatePage = () => {
  const [data, setData] = useState({
    name: "",
    number: "",
    alternateNumber: "",
    address: "",
    email: "",
    items: "",
    quantity: ""
  });

  const submitDetail = async () => {

    // ✅ VALIDATION (alternateNumber optional)
    if (
      !data.name ||
      !data.number ||
      !data.address ||
      !data.email ||
      !data.items ||
      !data.quantity
    ) {
      alert("Please fill all required fields");
      return;
    }

    if (data.number.length !== 10) {
      alert("Phone number must be 10 digits");
      return;
    }

    if (isNaN(data.quantity) || Number(data.quantity) <= 0) {
      alert("Quantity must be a valid number");
      return;
    }

    const response = await fetch("http://localhost:8080/donationDetail", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    if (response.ok) {
      alert("data send");
    } else {
      alert("error");
    }
  };

  return (
    <div>
      <Dashboard />
      <img src="/public/frontimg3.png" className="img" alt="Banner" />

      <form>
        <h2>Caring Hands - Food Donation Form</h2>
        <br />
        <input onChange={(e) => setData((p) => ({ ...p, name: e.target.value }))} placeholder="Full Name" />
        <br />
        <input onChange={(e) => setData((p) => ({ ...p, number: e.target.value }))} placeholder="Phone Number" />
        <br />
        <input onChange={(e) => setData((p) => ({ ...p, alternateNumber: e.target.value }))} placeholder="Alternate Phone Number" />
        <br />
        <input onChange={(e) => setData((p) => ({ ...p, address: e.target.value }))} placeholder="Address" />
        <br />
        <input onChange={(e) => setData((p) => ({ ...p, email: e.target.value }))} placeholder="Email Id" />
        <br />
        <input onChange={(e) => setData((p) => ({ ...p, items: e.target.value }))} placeholder="Items" />
        <br />
        <input onChange={(e) => setData((p) => ({ ...p, quantity: e.target.value }))} placeholder="Quantity" />
        <br />

        <button onClick={submitDetail} className="submitBtn" type="button">
          Submit
        </button>
      </form>

      <Footer />
    </div>
  );
};

export default DonatePage;