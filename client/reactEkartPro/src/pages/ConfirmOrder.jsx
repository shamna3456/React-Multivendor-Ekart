import React, { useEffect, useState } from 'react';
import { getCart, PlaceOrder } from '../api/fetchApi';
import Header from './Header';
import Footer from './Footer';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

function ConfirmOrder() {
  const header = {
    "Authorization": `token ${sessionStorage.getItem("token")}`,
    "Content-Type": "application/json"
  };
const nav=useNavigate()
  const [cart, setCart] = useState([]);

  useEffect(() => {
    getCart(header).then((res) => {
      setCart(res.data);
    });
  }, []);

  const formSubmit = () => {
    const today = new Date();
    today.setDate(today.getDate() + 5);
    const formatted = today.toISOString().split('T')[0];

    const data = {
      delivery_date: formatted,
    };

    PlaceOrder(data, header)
      .then((res) => {
        toast.success(" Order placed successfully!",{position:"top-center",type:"success"});
        setCart([]); // Clear cart from UI
        nav('/home')
      })
      .catch((err) => {
        toast.error("❌ Failed to place order.",{position:"top-center"});
        console.error(err);
      });
  };

  return (
    <div>
      <Header />
      <div className="text-center mt-5">
        <h3>Confirm your order for:</h3>

        {/* Show all products in cart */}
        <ul className="list-unstyled">
          {cart.map((item, index) => (
            <li key={index}>
              <strong>{item.product.product_name}</strong> 
            </li>
          ))}
        </ul>

        <button className="btn btn-success mt-3" onClick={formSubmit}>
          ✅ Place Order
        </button>
      </div>
      <Footer />
    </div>
  );
}

export default ConfirmOrder;
