import React from 'react';

const OrderHistory = ({ orders }) => (
  <div style={{ marginTop: 32 }}>
    <h2>Orders</h2>
    {orders.length === 0 ? (
      <p>No orders yet.</p>
    ) : (
      <div style={{ display: 'grid', gap: 16 }}>
        {orders.map((order) => (
          <div key={order._id} style={{ border: '1px solid #ccc', borderRadius: 8, padding: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div>
                <p><strong>Order ID:</strong> {order._id}</p>
                <p><strong>Status:</strong> {order.status}</p>
                <p><strong>Total:</strong> ${order.totalPrice.toFixed(2)}</p>
              </div>
              <div>
                <p><strong>User:</strong> {order.user?.name || 'N/A'}</p>
                <p><strong>Email:</strong> {order.user?.email || 'N/A'}</p>
              </div>
            </div>
            <div>
              <h4>Items</h4>
              <ul>
                {order.orderItems.map((item) => (
                  <li key={item.product}>{item.name} x {item.quantity}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);

export default OrderHistory;
