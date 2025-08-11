import React, { useState, useEffect } from 'react';

const App = () => {
  const [searchproduct, setSearchProduct] = useState('');
  const [isLoading, setIsloading] = useState(true);
  const [error, setError] = useState(null);
  const [products, setProducts] = useState([]);

  const handleInput = (e) => {
    setSearchProduct(e.target.value);
  };

  useEffect(() => {
    const fetchdata = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products');
        if (!response.ok) throw new Error("Failed To Fetch Data....");
        const data = await response.json();
        setProducts(data); // ✅ FIXED
        setIsloading(false);
      } catch (e) {
        setError(e.message);
        setIsloading(false);
      }
    };
    fetchdata();
  }, []);

  const filteredProducts = products.filter((item) =>
    item.title.toLowerCase().includes(searchproduct.toLowerCase())
  );

  if (isLoading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <div className="container">
      <h1 className="header">Welcome To My Mini Store</h1>
      <div className="inputbar">
        <div className="input">
          <input
            placeholder="search products..."
            value={searchproduct}
            onChange={handleInput}
          />
        </div>
      </div>

      <div className="ul">
        <ul className="myul">
          { filteredProducts.length > 0 ? (
            filteredProducts.map((product, index) => (
            <li key={index}>
              <img src={product.image} alt={product.title} width="100" />
              <p><strong>Product Name:{product.title}</strong></p>
              <p><strong>Product Price: R{product.price}</strong></p>
              <p><strong>Product Category: {product.category}</strong></p>
              <p className='des'>Product Description: {product.description}</p>
            </li>
          ))
          ):(
            <p className='not-found'>Product not found<strong></strong></p>
          )}
        </ul>
      </div>
    </div>
  );
};

export default App;
