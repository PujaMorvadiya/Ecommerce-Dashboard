import { useState } from 'react';
import { Link } from 'react-router-dom';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import { useSelector } from 'react-redux';
import type { RootState } from '../../reduxStore/store';
import './styles.css';
import type { HeaderProps } from '../../types';

const Header = ({
  onSearch,
  onCategoryChange,
  onPriceChange,
  searchTerm,
  categoryFilter,
  priceFilter,
  categories,
}: HeaderProps) => {
  const [showFilters, setShowFilters] = useState(false);
  const { totalItems } = useSelector(
    (state: RootState) => state.cart
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const search = formData.get('search') as string;
    onSearch(search);
  };

  return (
    <header className="app-header">
      <div className="header-container">
        <Link to="/" className="logo">E-Commerce</Link>

        <div className="search-container">
          <form onSubmit={handleSearch} className="search-form">
            <div className="search-group">
              <div>
                <input
                  type="text"
                  name="search"
                  placeholder="Search products..."
                  defaultValue={searchTerm}
                  className="search-input"
                />
                <button type="submit" className="search-button">
                  <SearchIcon />
                </button>
              </div>
              <button
                type="button"
                className="filter-toggle"
                onClick={() => setShowFilters(!showFilters)}
              >
                <FilterAltIcon />
              </button>
            </div>

            {showFilters && (
              <div className="filter-dropdown">
                <div className="filter-group">
                  <label htmlFor="category">Category:</label>
                  <select
                    id="category"
                    value={categoryFilter}
                    onChange={(e) => onCategoryChange(e.target.value)}
                  >
                    <option value="all">All Categories</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="filter-group">
                  <label htmlFor="price">Price Range:</label>
                  <select
                    id="price"
                    value={priceFilter}
                    onChange={(e) => onPriceChange(e.target.value)}
                  >
                    <option value="all">All Prices</option>
                    <option value="under50">Under $50</option>
                    <option value="50to100">$50 - $100</option>
                    <option value="over100">Over $100</option>
                  </select>
                </div>
              </div>
            )}
          </form>
        </div>

        <div className="header-actions">
          <Link to="/cart" className="cart-icon">
            <ShoppingCartIcon />
            {totalItems > 0 && (
              <span className="cart-count">{totalItems}</span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;