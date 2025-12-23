import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, decrementQuantity, incrementQuantity } from '../../reduxStore/slice/cartSlice';
import { FaStar, FaArrowLeft, FaMinus, FaPlus } from 'react-icons/fa';
import './styles.css';
import type { Product } from '../../types';
import type { RootState } from '../../reduxStore/store';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector(
    (state: RootState) => state.cart.cart
  );

  const cartItem = cartItems.find(
    (item) => item.id === Number(id)
  );


  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!response.ok) {
          throw new Error('Product not found');
        }
        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

const handleAddToCart = () => {
    if (!product) return;
    const cartItem = {
        ...product,
        id: product.id, 
        price: Number(product.price) 
    };
    dispatch(addToCart(cartItem));
};


  if (loading) {
    return <div className="loading">Loading product details...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  if (!product) {
    return <div className="not-found">Product not found</div>;
  }

  return (
    <div className="product-detail">
      <button onClick={() => navigate(-1)} className="back-button">
        <FaArrowLeft /> Back to Products
      </button>

      <div className="product-container">
        <div className="product-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="product-info">
          <h1 className="product-title">{product.title}</h1>
          <div className="product-category">{product.category}</div>

          <div className="product-rating">
            <span className="rating-stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <FaStar
                  key={i}
                  className={i < Math.round(product.rating.rate) ? 'filled' : ''}
                />
              ))}
            </span>
            <span className="rating-count">({product.rating.count} reviews)</span>
          </div>

          <p className="product-description">{product.description}</p>

          <div className="product-price">${product.price.toFixed(2)}</div>

          {!cartItem ? (
            <button
              onClick={handleAddToCart}
              className="add-to-cart-button"
            >
              Add to Cart
            </button>
          ) : (
            <div className="quantity-controls">
              <button
                onClick={() =>
                  dispatch(decrementQuantity(cartItem.id))
                }
                className="quantity-button"
              >
                <FaMinus />
              </button>

              <span className="quantity">{cartItem.count}</span>

              <button
                onClick={() =>
                  dispatch(incrementQuantity(cartItem.id))
                }
                className="quantity-button"
              >
                <FaPlus />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default ProductDetail;