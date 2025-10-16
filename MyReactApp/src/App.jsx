import React, { useState } from "react";
import "./App.css";

function App() {
  const [show, setShow] = useState(false);
  const [product, setProduct] = useState(null);

  const products = [
    { name: "Laptop", price: "₹50,000", desc: "High-performance laptop" },
    { name: "Headphones", price: "₹2,000", desc: "Wireless over-ear headphones" },
  ];

  return (
    <div>
      <h2>KL University Store</h2>
      {products.map((p, i) => (
        <div key={i} onClick={() => { setProduct(p); setShow(true); }}>
          <b>{p.name}</b> - {p.price}
        </div>
      ))}

      {show && (
        <div className="popup">
          <p><b>{product.name}</b></p>
          <p>{product.price}</p>
          <p>{product.desc}</p>
          <button onClick={() => setShow(false)}>Close</button>
        </div>
      )}
    </div>
  );
}

export default App;
