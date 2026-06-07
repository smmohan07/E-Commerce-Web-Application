import React from 'react';

const Cart = ({ cart, onUpdateQuantity, onCheckout }) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return (
    <div style={{ border: '1px solid #ddd', padding: 16, borderRadius: 8 }}>
      <h2>Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item._id} style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong>{item.name}</strong>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
              <div>
                <button onClick={() => onUpdateQuantity(item._id, item.quantity - 1)}>-</button>
                <span style={{ margin: '0 8px' }}>{item.quantity}</span>
                <button onClick={() => onUpdateQuantity(item._id, item.quantity + 1)}>+</button>
              </div>
            </div>
          ))}
          <div style={{ marginTop: 16 }}>
            <p>Total: ${total.toFixed(2)}</p>
            <button onClick={onCheckout}>Place Order</button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
