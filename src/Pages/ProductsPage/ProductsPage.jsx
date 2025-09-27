// ProductPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './ProductsPage.css';

const products = [
  {
    id: 1,
    name: 'Cotton Shirts',
    image: 'Loom2.jpg',
    link: '/products/cotton-fabric',
  },
  {
    id: 2,
    name: 'Boxer Shorts',
    image: 'Loom2.jpg',
    link: '/products/polyester-blend',
  },
  {
    id: 3,
    name: 'Pyjamas',
    image: 'Loom2.jpg',
    link: '/products/linen-fabric',
  },
  {
    id: 4,
    name: 'Night Wear Pants',
    image: 'Loom2.jpg',
    link: '/products/denim-fabric',
  },
  {
    id: 5,
    name: 'Bath Towels',
    image: 'Loom2.jpg',
    link: '/products/silk-fabric',
  },
  {
    id: 6,
    name: 'Kitchen Towels',
    image: 'Loom2.jpg',
    link: '/products/wool-blend',
  },
   {
    id: 7,
    name: 'Hand Towels',
    image: 'Loom2.jpg',
    link: '/products/wool-blend',
  },
   {
    id: 8,
    name: 'Aprons',
    image: 'Loom2.jpg',
    link: '/products/wool-blend',
  },
   {
    id: 9,
    name: 'Gloves and Mittens',
    image: 'Loom2.jpg',
    link: '/products/wool-blend',
  },
   {
    id: 10,
    name: 'Beach Towels',
    image: 'Loom2.jpg',
    link: '/products/wool-blend',
  },
   {
    id: 11,
    name: 'Bed Spreads with Pillow Covers',
    image: 'Loom2.jpg',
    link: '/products/wool-blend',
  },
   {
    id: 12,
    name: 'Mats and Rugs',
    image: 'Loom2.jpg',
    link: '/products/wool-blend',
  },
   {
    id: 13,
    name: 'Runner Mats',
    image: 'Loom2.jpg',
    link: '/products/wool-blend',
  },
   {
    id: 14,
    name: 'Cushions and Cushion Covers',
    image: 'Loom2.jpg',
    link: '/products/wool-blend',
  },

];
function ProductPage() {
  return (
    <div className="product-page-container">
      <h1 className="gallery-heading">Our Products</h1>

      <div className="product-gallery">
        {products.map((product) => (
          <Link to={product.link} className="product-item" key={product.id}>
            <img src={product.image} alt={product.name} />
            <div className="overlay-text">{product.name}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default ProductPage;