import React, { useState } from 'react';
import Dashboard from '../components/Dashboard';
import Footer from '../components/Footer';
import '../css/JoinNow.css';

const JoinNow = () => {
  const [data, setData] = useState({
    name: "",
    number: "",
    alternateNumber: "",
    address: "",
    email: "",
    aadharNumber: "",
    city: "",
    state: "",
    country: ""
  });

  const joinDetail = async () => {
    const {
      name,
      number,
      address,
      email,
      aadharNumber,
      city,
      state,
      country
    } = data;

    // 🔴 Validation (alternateNumber excluded)
    if (
      !name ||
      !number ||
      !address ||
      !email ||
      !aadharNumber ||
      !city ||
      !state ||
      !country
    ) {
      alert("Please fill all required fields");
      return;
    }

    if (number.length !== 10) {
      alert("Phone number must be 10 digits");
      return;
    }

    if (aadharNumber.length !== 12) {
      alert("Aadhar number must be 12 digits");
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/joinDetail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        alert("Form submitted successfully");
        setData({
          name: "",
          number: "",
          alternateNumber: "",
          address: "",
          email: "",
          aadharNumber: "",
          city: "",
          state: "",
          country: ""
        });
      } else {
        alert("Server error");
      }
    } catch (error) {
      alert("Network error");
    }
  };

  return (
    <>
      <Dashboard />

      <img src="/public/frontimg3.png" className="img" alt="Banner" />

      <div className="JoinNow">
        <h2>Join Now - Caring Hands</h2>
        <br />

        <input placeholder="Name (As Per Aadhar)"
          value={data.name}
          onChange={(e) => setData({ ...data, name: e.target.value })}
        />
        <br />

        <input placeholder="Phone Number"
          value={data.number}
          onChange={(e) => setData({ ...data, number: e.target.value })}
        />
        <br />

        <input placeholder="Alternate Phone Number"
          value={data.alternateNumber}
          onChange={(e) => setData({ ...data, alternateNumber: e.target.value })}
        />
        <br />

        <input placeholder="Address"
          value={data.address}
          onChange={(e) => setData({ ...data, address: e.target.value })}
        />
        <br />

        <input placeholder="Email Id"
          value={data.email}
          onChange={(e) => setData({ ...data, email: e.target.value })}
        />
        <br />

        <input placeholder="Aadhar Number"
          value={data.aadharNumber}
          onChange={(e) => setData({ ...data, aadharNumber: e.target.value })}
        />
        <br />

        <input placeholder="City"
          value={data.city}
          onChange={(e) => setData({ ...data, city: e.target.value })}
        />
        <br />

        <input placeholder="State"
          value={data.state}
          onChange={(e) => setData({ ...data, state: e.target.value })}
        />
        <br />

        <input placeholder="Country"
          value={data.country}
          onChange={(e) => setData({ ...data, country: e.target.value })}
        />
        <br />

        <button className="submitBtn" type="button" onClick={joinDetail}>
          Submit
        </button>
      </div>

      <Footer />
    </>
  );
};

export default JoinNow;