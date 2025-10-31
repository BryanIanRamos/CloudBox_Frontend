const API_URL = "http://127.0.0.1:8000/api/products/1";
const TOKEN = "16|3En5uQThCkJVooneydEz0D2vJWSjR4nX3YZpESDbbe6fa14a";

import React, { useState } from "react";

const Fetch = () => {
  const [products, setProducts] = useState([]);

  // console.log(products);

  const handleProducts = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(API_URL, {
        method: "GET",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${TOKEN}`,
        },
      });

      if (!response.ok) {
        const data = await response.json();
        // console.log("Error:", response.statusText);
        console.log("Error:", data.error);
        return;
      }

      const data = await response.json();

      setProducts(data.products.data);
      console.log(data);
      console.log("products: ", products);
    } catch (error) {
      // console.log(data);
      console.log("Fetch error:", error);
    }
  };

  return (
    <div>
      <form onSubmit={handleProducts}>
        <label>Fetch Data</label>
        <ul>
          {products && products.length > 0 ? (
            products.map((product, index) => (
              <li key={index}>{product.name}</li>
            ))
          ) : (
            <li>No Products</li>
          )}
        </ul>
        <button type="submit">Render Data</button>
      </form>
    </div>
  );
};

export default Fetch;
