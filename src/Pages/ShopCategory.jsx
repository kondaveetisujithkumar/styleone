
import products from '../data/products';
import Item from '../Components/Item/Item';
import './ShopCategory.css';

const ShopCategory = ({ category }) => {

  const filteredProducts = products.filter(
    (product) => product.category === category
  );

  return (
    <div className="shop-category">

      <div className="shop-category-header">
        <h1>{category} Collection</h1>
        <p>Explore our latest fashion collection</p>
      </div>

      <div className="shop-category-products">
        {filteredProducts.map((product) => (
          <Item
            key={product.id}
            product={product}
          />
        ))}
      </div>

    </div>
  );
};

export default ShopCategory;
