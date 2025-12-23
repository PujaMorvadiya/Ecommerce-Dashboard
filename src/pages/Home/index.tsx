import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import './styles.css';
import type { Product } from '../../types';
import Header from '../../components/Header';
import { addToCart, decrementQuantity, incrementQuantity } from '../../reduxStore/slice/cartSlice';
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';
import { FaMinus, FaPlus } from 'react-icons/fa';
import type { RootState } from '../../reduxStore/rootReducer';

const Home = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.cart);

  const searchTerm = searchParams.get('q') || '';
  const categoryFilter = searchParams.get('category') || 'all';
  const priceFilter = searchParams.get('price') || 'all';

  const handleAddToCart = (product: Product) => {
    dispatch(addToCart({
      ...product,
      id: product.id,
      price: Number(product.price)
    }));
    toast.success(`${product.title} added to cart!`);
  };

  const handleIncrement = (productId: number) => {
    dispatch(incrementQuantity(productId));
  };

  const handleDecrement = (productId: number) => {
    dispatch(decrementQuantity(productId));
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = categoryFilter === 'all' ||
      product.category === categoryFilter;

    const matchesPrice = priceFilter === 'all' ||
      (priceFilter === 'under50' && product.price < 50) ||
      (priceFilter === '50to100' && product.price >= 50 && product.price <= 100) ||
      (priceFilter === 'over100' && product.price > 100);

    return matchesSearch && matchesCategory && matchesPrice;
  });

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://fakestoreapi.com/products');
        if (!response.ok) throw new Error('Failed to fetch products');
        const data = await response.json();
        setProducts(data);

        const uniqueCategories = [...new Set(data.map((p: Product) => p.category))] as string[];
        setCategories(uniqueCategories);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);


  const handleSearch = (search: string) => {
    setSearchParams(prev => {
      const params = new URLSearchParams(prev);
      if (search) {
        params.set('q', search);
      } else {
        params.delete('q');
      }
      return params;
    });
  };

  const handleCategoryChange = (category: string) => {
    setSearchParams(prev => {
      const params = new URLSearchParams(prev);
      if (category === 'all') {
        params.delete('category');
      } else {
        params.set('category', category);
      }
      return params;
    });
  };

  const handlePriceChange = (price: string) => {
    setSearchParams(prev => {
      const params = new URLSearchParams(prev);
      if (price === 'all') {
        params.delete('price');
      } else {
        params.set('price', price);
      }
      return params;
    });
  };

  if (loading) return <div className="loading">Loading products...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="home-container">
      <Header
        onSearch={handleSearch}
        onCategoryChange={handleCategoryChange}
        onPriceChange={handlePriceChange}
        searchTerm={searchTerm}
        categoryFilter={categoryFilter}
        priceFilter={priceFilter}
        categories={categories}
      />

      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => {
            const cartItem = cartItems.find(item => item.id === product.id);

            return (
              <div key={product.id} className="product-card">
                <Link to={`/product/${product.id}`} className="product-link">
                  <div className="product-image">
                    <img src={product.image} alt={product.title} />
                  </div>
                  <div className="product-info">
                    <h3>{product.title}</h3>
                    <p className="category">{product.category}</p>
                    <p className="price">${product.price.toFixed(2)}</p>
                    <div className="rating">
                      <span>★ {product.rating.rate}</span>
                      <span>({product.rating.count} reviews)</span>
                    </div>
                  </div>
                </Link>

                {cartItem ? (
                  <div className="quantity-controls">
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        handleDecrement(cartItem.id);
                      }}
                      className="quantity-button"
                    >
                      <FaMinus />
                    </button>
                    <span className="quantity">{cartItem.count}</span>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        handleIncrement(cartItem.id);
                      }}
                      className="quantity-button"
                    >
                      <FaPlus />
                    </button>
                  </div>
                ) : (
                  <button
                    className="add-to-cart"
                    onClick={(e) => {
                      e.preventDefault();
                      handleAddToCart(product);
                    }}
                  >
                    Add to Cart
                  </button>
                )}
              </div>
            );
          })
        ) : (
          <div className="no-results">No products found.</div>
        )}
      </div>
    </div>
  );
};

export default Home;