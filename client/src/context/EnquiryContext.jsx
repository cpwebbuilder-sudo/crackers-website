import { createContext, useEffect, useState } from "react";

export const EnquiryContext = createContext(null);

export function EnquiryProvider({ children }) {
  const [enquiryItems, setEnquiryItems] = useState(() => {
    try {
      const savedItems = localStorage.getItem("enquiryItems");
      return savedItems ? JSON.parse(savedItems) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("enquiryItems", JSON.stringify(enquiryItems));
  }, [enquiryItems]);

  const addToEnquiry = (product, quantity = 1) => {
    setEnquiryItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + quantity,
              }
            : item
        );
      }

      return [
        ...currentItems,
        {
          ...product,
          quantity,
        },
      ];
    });
  };

  const removeFromEnquiry = (productId) => {
    setEnquiryItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId)
    );
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) return;

    setEnquiryItems((currentItems) =>
      currentItems.map((item) =>
        item.id === productId
          ? {
              ...item,
              quantity,
            }
          : item
      )
    );
  };

  const clearEnquiry = () => {
    setEnquiryItems([]);
  };

  const enquiryCount = enquiryItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const enquiryTotal = enquiryItems.reduce(
    (total, item) =>
      total + Number(item.price || 0) * item.quantity,
    0
  );

  const value = {
    enquiryItems,
    addToEnquiry,
    removeFromEnquiry,
    updateQuantity,
    clearEnquiry,
    enquiryCount,
    enquiryTotal,
  };

  return (
    <EnquiryContext.Provider value={value}>
      {children}
    </EnquiryContext.Provider>
  );
}