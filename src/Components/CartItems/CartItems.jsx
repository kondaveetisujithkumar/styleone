
import { useShop } from '../../Context/ShopContext';
import { Link } from 'react-router-dom';
import './CartItems.css';

const CartItems = () => {
  const { cartItems, removeFromCart, user } = useShop();

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price,
    0
  );

  const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, '');

  const orderLines = cartItems.map(
    (item, index) => `${index + 1}. ${item.name} (Size: ${item.size}) - ₹${item.price}`
  );

  const customerLine = user
    ? `\nCustomer: ${user.user_metadata?.full_name || user.email}`
    : '';

  const message = [
    'Hello STYLEONE! I would like to place an order:',
    '',
    ...orderLines,
    '',
    `Total: ₹${totalAmount}`,
    customerLine
  ]
    .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
    .join('\n')
    .trim();

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  if (cartItems.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your cart is empty</h2>
        <Link to="/">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="cart-items">

      <div className="cart-heading">
        <span>PRODUCT</span>
        <span>PRICE</span>
        <span>SIZE</span>
        <span>REMOVE</span>
      </div>

      {cartItems.map((item) => (
        <div className="cart-row" key={item.cartId}>

          <div className="cart-product">
            <img src={item.image} alt={item.name} />
            <span>{item.name}</span>
          </div>

          <span>₹{item.price}</span>
          <span>{item.size}</span>

          <button onClick={() => removeFromCart(item.cartId)}>
            Remove
          </button>

        </div>
      ))}

      <div className="cart-total">
        <h2>Cart Total</h2>
        <p>Total: <strong>₹{totalAmount}</strong></p>

        {user ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="checkout-btn"
          >
            CHECKOUT VIA WHATSAPP
          </a>
        ) : (
          <Link to="/login" className="checkout-btn">
            LOGIN TO CHECKOUT
          </Link>
        )}
      </div>

    </div>
  );
};

export default CartItems;
