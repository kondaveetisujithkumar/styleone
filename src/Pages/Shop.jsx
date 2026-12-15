
import { Link } from 'react-router-dom';
import Hero from '../Components/Hero/Hero';
import Item from '../Components/Item/Item';
import products from '../data/products';
import './shop.css';

const Shop = () => {
  const popularProducts = products.slice(0, 3);
  const essentialsProducts = products
    .filter((product) => product.collection === 'essentials')
    .slice(0, 3);
  const streetwearProducts = products
    .filter((product) => product.collection === 'streetwear')
    .slice(0, 3);

  const categoryCollections = [
    {
      title: "Women's Edit",
      subtitle: 'Tailored silhouettes & effortless dresses',
      to: '/womens',
      image: products.find((p) => p.id === 7)?.image
    },
    {
      title: "Men's Edit",
      subtitle: 'Relaxed tailoring & everyday layers',
      to: '/mens',
      image: products.find((p) => p.id === 9)?.image
    },
    {
      title: "Kids' Edit",
      subtitle: 'Playful staples built for comfort',
      to: '/kids',
      image: products.find((p) => p.id === 10)?.image
    }
  ];

  return (
    <div className="shop">

      {/* Hero Section */}
      <Hero />

      {/* Shop by Category Collection */}
      <section className="collections-showcase">
        <h1>SHOP BY COLLECTION</h1>
        <p>Curated edits for every wardrobe</p>

        <div className="collections-grid">
          {categoryCollections.map((col) => (
            <Link key={col.to} to={col.to} className="collection-card">
              <img src={col.image} alt={col.title} />
              <div className="collection-card-info">
                <h2>{col.title}</h2>
                <p>{col.subtitle}</p>
                <span>Explore →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Collection */}
      <section id="popular" className="popular">
        <h1>POPULAR COLLECTIONS</h1>
        <p>Discover our most loved styles</p>

        <div className="popular-products">
          {popularProducts.map((product) => (
            <Item key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Seasonal Essentials */}
      <section className="essentials">
        <h1>SEASONAL ESSENTIALS</h1>
        <p>Timeless pieces made for everyday rotation</p>

        <div className="popular-products">
          {essentialsProducts.map((product) => (
            <Item key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Street & Layered */}
      <section className="streetwear">
        <h1>STREET &amp; LAYERED</h1>
        <p>Relaxed outerwear, hoodies, and denim staples</p>

        <div className="popular-products">
          {streetwearProducts.map((product) => (
            <Item key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Latest Collection */}
      <section className="latest">
        <h1>LATEST COLLECTION</h1>
        <p>Explore the full STYLEONE catalog</p>

        <div className="latest-products">
          {products.map((product) => (
            <Item key={product.id} product={product} />
          ))}
        </div>
      </section>

    </div>
  );
};

export default Shop;
