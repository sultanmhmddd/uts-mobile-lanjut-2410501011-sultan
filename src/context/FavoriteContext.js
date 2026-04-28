import React, { createContext, useState } from 'react';

export const FavoriteContext = createContext();

export const FavoriteProvider = ({ children }) => {
  const [listFavorit, setListFavorit] = useState([]);

  const tambahFavorit = (item) => {
    const sdhAda = listFavorit.find((f) => f.id === item.id);
    if (!sdhAda) {
      setListFavorit([...listFavorit, item]);
    }
  };

  const hapusFavorit = (id) => {
    setListFavorit(listFavorit.filter((f) => f.id !== id));
  };

  return (
    <FavoriteContext.Provider value={{ listFavorit, tambahFavorit, hapusFavorit }}>
      {children}
    </FavoriteContext.Provider>
  );
};