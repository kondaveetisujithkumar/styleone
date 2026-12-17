
import {
  createContext,
  useContext,
  useState,
  useEffect
} from 'react';
import { supabase } from '../lib/supabaseClient';

const ShopContext = createContext(null);

export const ShopProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Sync auth session on mount and listen for login/logout changes
  useEffect(() => {
    if (!supabase) return;

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const logout = async () => {
    if (!supabase) return;
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error('Error signing out:', error);
      throw error;
    }
    setCartItems([]);
  };

  // Load saved cart items when the application starts
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem('styleone-cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error('Error loading cart:', error);
      return [];
    }
  });

  // Save cart items whenever they change
  useEffect(() => {
    localStorage.setItem(
      'styleone-cart',
      JSON.stringify(cartItems)
    );
  }, [cartItems]);

  // Add product to cart (requires authenticated user)
  const addToCart = (product, size) => {
    if (!user) return false;
    setCartItems((currentItems) => [
      ...currentItems,
      {
        ...product,
        size,
        cartId: `${product.id}-${size}-${Date.now()}`
      }
    ]);
    return true;
  };

  // Remove product from cart
  const removeFromCart = (cartId) => {
    setCartItems((currentItems) =>
      currentItems.filter(
        (item) => item.cartId !== cartId
      )
    );
  };

  return (
    <ShopContext.Provider
      value={{
        user,
        logout,
        cartItems,
        addToCart,
        removeFromCart
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);

  if (!context) {
    throw new Error(
      'useShop must be used inside ShopProvider'
    );
  }

  return context;
};
