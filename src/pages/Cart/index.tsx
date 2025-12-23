import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { removeFromCart, incrementQuantity, emptyCart, decrementQuantity } from '../../reduxStore/slice/cartSlice';
import type { RootState } from '../../reduxStore/store';
import './styles.css';

const Cart = () => {
  const dispatch = useDispatch();
  const { cart, total } = useSelector(
    (state: RootState) => state.cart
  );

  const handleIncrement = (id: number) => {
    dispatch(incrementQuantity(id));
  };

  const handleDecrement = (id: number) => {
    dispatch(decrementQuantity(id));
  };

  const handleRemoveItem = (id: number) => {
    dispatch(removeFromCart(id));
  };

  const handleEmptyCart = () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      dispatch(emptyCart());
    }
  };

  if (!cart || cart.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your cart is empty</h2>
        <Link to="/" className="continue-shopping">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h2>Your Shopping Cart</h2>
      <div className="cart-items">
        {cart.map((item) => {
          return (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.title} />
              <div className="item-details">
                <h3>{item.title}</h3>
                <p>${item.price.toFixed(2)}</p>
                <div className="quantity-controls">
                  <button
                    onClick={() => handleDecrement(item.id)}
                  >
                    -
                  </button>
                  <span>{item.count}</span>
                  <button
                    onClick={() => handleIncrement(item.id)}
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={() => handleRemoveItem(item.id)}
                  className="remove-btn"
                >
                  Remove
                </button>
              </div>
            </div>
          );
        })}
      </div>
      <div className="cart-summary">
        <h3>Order Summary</h3>
        <div className="total">
          <span>Subtotal</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <div className="total">
          <span>Shipping</span>
          <span>Free</span>
        </div>
        <div className="total">
          <span>Total </span>
          <span>${total.toFixed(2)}</span>
        </div>
        <button className="clear-cart" onClick={handleEmptyCart}>
          Clear Cart
        </button>
        <Link to="/" className="continue-shopping">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};


export default Cart;