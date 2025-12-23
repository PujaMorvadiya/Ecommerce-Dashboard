

export interface State {
  cart: CartItem[];
  total: number;
  totalItems: number;
}

export type Product = {
  title: string;
  price: number;
  description: string;
  id?: number;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
};

export interface Data {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rate: number;
  count: number;
  user_id: number
  isDeleted: number;
}

export interface CartItem {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rate: number;
  count: number;
  user_id: number
  isDeleted: number;
}

export interface HeaderProps {
  onSearch: (search: string) => void;
  onCategoryChange: (category: string) => void;
  onPriceChange: (price: string) => void;
  searchTerm: string;
  categoryFilter: string;
  priceFilter: string;
  categories: string[];
}