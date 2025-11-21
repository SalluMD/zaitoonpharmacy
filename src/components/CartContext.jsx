// CartContext.jsx (or CartProvider.jsx) - Real Firestore-based cart for real-time updates
import React, { createContext, useContext, useState, useEffect } from 'react';
import { db } from './firebase'; // Adjust path to your firebase.js
import { collection, doc, onSnapshot, addDoc, updateDoc, deleteDoc, setDoc, writeBatch } from 'firebase/firestore';
import { useAuth } from './AuthContext'; // Adjust path

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const { user, isLoggedIn } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [notificationCount, setNotificationCount] = useState(0); // Example for notifications
  const [loading, setLoading] = useState(false);

  // Real-time listener for cart (Firestore: users/{uid}/cart/{productId})
  useEffect(() => {
    if (isLoggedIn && user) {
      const cartRef = collection(db, 'users', user.uid, 'cart');
      const unsubscribe = onSnapshot(cartRef, (snapshot) => {
        const items = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          return { id: docSnap.id, ...data, quantity: data.quantity || 1 };
        });
        setCartItems(items);
        setCartCount(items.reduce((sum, item) => sum + item.quantity, 0));
      });

      // Real-time notifications (Firestore: users/{uid}/notifications)
      const notifRef = collection(db, 'users', user.uid, 'notifications');
      const notifUnsubscribe = onSnapshot(notifRef, (snapshot) => {
        setNotificationCount(snapshot.size);
      });

      return () => {
        unsubscribe();
        notifUnsubscribe();
      };
    } else {
      setCartItems([]);
      setCartCount(0);
      setNotificationCount(0);
    }
  }, [isLoggedIn, user]);

  const addToCart = async (productId, quantity = 1) => {
    if (!user) return { success: false, error: 'User not logged in' };
    setLoading(true);
    try {
      // Use setDoc to merge/upsert item
      await setDoc(doc(db, 'users', user.uid, 'cart', productId), {
        quantity,
        addedAt: new Date(),
        // Add product details if needed for offline use
      }, { merge: true });
      setLoading(false);
      return { success: true };
    } catch (error) {
      console.error('Add to cart error:', error);
      setLoading(false);
      return { success: false, error: error.message };
    }
  };

  const updateQuantity = async (productId, newQuantity) => {
    if (!user || newQuantity < 1) {
      if (newQuantity < 1) await removeFromCart(productId);
      return;
    }
    setLoading(true);
    try {
      await updateDoc(doc(db, 'users', user.uid, 'cart', productId), {
        quantity: newQuantity,
        updatedAt: new Date(),
      });
      setLoading(false);
      return { success: true };
    } catch (error) {
      console.error('Update quantity error:', error);
      setLoading(false);
      return { success: false, error: error.message };
    }
  };

  const removeFromCart = async (productId) => {
    if (!user) return { success: false, error: 'User not logged in' };
    setLoading(true);
    try {
      await deleteDoc(doc(db, 'users', user.uid, 'cart', productId));
      setLoading(false);
      return { success: true };
    } catch (error) {
      console.error('Remove from cart error:', error);
      setLoading(false);
      return { success: false, error: error.message };
    }
  };

  const clearCart = async () => {
    if (!user) return { success: false, error: 'User not logged in' };
    setLoading(true);
    try {
      const batch = writeBatch(db); // Use batch for efficiency if many items
      cartItems.forEach((item) => {
        batch.delete(doc(db, 'users', user.uid, 'cart', item.id));
      });
      await batch.commit();
      setLoading(false);
      return { success: true };
    } catch (error) {
      console.error('Clear cart error:', error);
      setLoading(false);
      return { success: false, error: error.message };
    }
  };

  const value = {
    cartItems,
    cartCount,
    notificationCount,
    loading,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};