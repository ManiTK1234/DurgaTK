import { useState } from "react";

function CoffeeDropdown() {
  const coffeeData = {
    Nescafe: [
      { name: "Classic", price: 250 },
      { name: "Gold", price: 450 },
    ],
    Bru: [
      { name: "Instant", price: 220 },
      { name: "Green Label", price: 180 },
    ],
    Starbucks: [
      { name: "House Blend", price: 600 },
      { name: "Pike Place", price: 650 },
    ],
  };

  const [brand, setBrand] = useState("");
  const [product, setProduct] = useState("");
  const [price, setPrice] = useState("");

  const handleBrandChange = (e) => {
    setBrand(e.target.value);
    setProduct("");
    setPrice("");
  };

  const handleProductChange = (e) => {
    const selectedProduct = e.target.value;
    setProduct(selectedProduct);
    const productData = coffeeData[brand].find(
      (item) => item.name === selectedProduct
    );
    setPrice(productData.price);
  };

  return (
    <div className="container">
      {/* LEFT SIDE */}
      <div className="left">
        <h3 style={{color:"wheat"}}>Select Coffee ☕</h3>

        <select value={brand} onChange={handleBrandChange}>
          <option value="">Select Brand</option>
          {Object.keys(coffeeData).map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>

        <select
          value={product}
          onChange={handleProductChange}
          disabled={!brand}
        >
          <option value="">Select Product</option>
          {brand &&
            coffeeData[brand].map((item) => (
              <option key={item.name} value={item.name}>
                {item.name}
              </option>
            ))}
        </select>
      </div>

      {/* RIGHT SIDE */}
      <div className="right">
        <h3>Result 📋</h3>

        {brand && <p><b>Brand:</b> {brand}</p>}
        {product && <p><b>Product:</b> {product}</p>}
        {price && <p><b>Price:</b> ₹{price}</p>}
      </div>
      
    </div>
  );
}

export default CoffeeDropdown;
