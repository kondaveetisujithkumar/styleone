
import { Link } from 'react-router-dom';
import './Item.css';

const Item = ({ product }) => {
  return (
    <div className="item">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.name} />
      </Link>

      <p>{product.name}</p>

      <div className="item-price">
        ₹{product.price}
      </div>
    </div>
  );
};

export default Item;
