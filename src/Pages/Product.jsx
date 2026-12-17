
import { useNavigate, useParams } from 'react-router-dom';
import { useState } from 'react';
import products from '../data/products';
import Item from '../Components/Item/Item';
import { useShop } from '../Context/ShopContext';
import './product.css';

const Product = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const product = products.find(
    (item) => item.id === Number(productId)
  );

  const [selectedSize, setSelectedSize] = useState('');
  const { addToCart, user } = useShop();

  if (!product) {
    return <h2>Product not found</h2>;
  }

  const relatedProducts = products
    .filter(
      (item) =>
        item.category === product.category &&
        item.id !== product.id
    )
    .slice(0, 3);

  const handleAddToCart = () => {
    if (!user) {
      alert('Please login first to add items to your cart.');
      navigate('/login');
      return;
    }

    if (!selectedSize) {
      alert('Please select a size');
      return;
    }

    addToCart(product, selectedSize);
    alert('Product added to cart!');
  };

  return (
    <div className="product-display">

      <div className="product-main">

        <div className="product-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-details">

          <h1>{product.name}</h1>

          <h2>₹{product.price}</h2>

          <p>
            Discover premium fashion designed
            for comfort and everyday style.
          </p>

          <h3>Select Size</h3>

          <div className="product-sizes">
            {['S', 'M', 'L', 'XL', 'XXL'].map((size) => (
              <button
                key={size}
                className={
                  selectedSize === size ? 'selected' : ''
                }
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="add-cart-btn"
            onClick={handleAddToCart}
          >
            {user ? 'ADD TO CART' : 'LOGIN TO ADD TO CART'}
          </button>

          <div className="product-info">
            <p>100% Original Product.</p>
            <p>Easy returns and exchanges.</p>
            <p>Cash on delivery available.</p>
          </div>

        </div>
      </div>

      <section className="related-products">
        <h2>RELATED PRODUCTS</h2>

        <div className="related-grid">
          {relatedProducts.map((item) => (
            <Item key={item.id} product={item} />
          ))}
        </div>
      </section>

    </div>
  );
};

export default Product;