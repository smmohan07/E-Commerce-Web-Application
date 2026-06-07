import React from 'react';

const ProductList = ({ products, onAddToCart }) => (
  <div>
    <h2>Products</h2>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: 16 }}>
      {products.map((product) => (
        <div key={product._id} style={{ border: '1px solid #ccc', borderRadius: 8, padding: 16 }}>
          <img src={product.image || 'https://via.placeholder.com/220'} alt={product.name} style={{ width: '100%', height: 140, objectFit: 'cover', marginBottom: 12 }} />
          <h3>{product.name}</h3>
          <p>{product.description}</p>
          <p><strong>${product.price.toFixed(2)}</strong></p>
          <p>Stock: {product.countInStock}</p>
          <button onClick={() => onAddToCart(product)} disabled={product.countInStock === 0}>Add to cart</button>
        </div>
      ))}
    </div>
  </div>
);

export default ProductList;
