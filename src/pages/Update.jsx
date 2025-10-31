import React, { useState } from "react";

const Update = () => {
  const API_URL = "http://127.0.0.1:8000/api/products/3";
  const TOKEN = "17|EhyMLhXSQafpp847EdTjU91HlqlWbaeRuhWfnqAfc05bacb4";

  const [name, setName] = useState();
  const [description, setDescription] = useState();
  const [price, setPrice] = useState();

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(API_URL, {
        method: "PUT",
        headers: {
          "Content-Type": "Application/json",
          Access: "Application/json",
          Authorization: `Bearer ${TOKEN}`,
        },
        body: JSON.stringify({ name, description, price }),
      });

      if (!response.ok) {
        console.log("Error: ", response.statusText);
      }

      const data = await response.json();
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <form onSubmit={handleUpdate}>
        <div>
          <label>Product Name: </label>
          <input
            type="text"
            name="name"
            placeholder="Name"
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Description: </label>
          <input
            type="text"
            name="Description"
            placeholder="Description"
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Price: </label>
          <input
            type="text"
            name="price"
            placeholder="Price"
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </div>
        <br />
        <button type="submit">Update</button>
      </form>
    </div>
  );
};

export default Update;
