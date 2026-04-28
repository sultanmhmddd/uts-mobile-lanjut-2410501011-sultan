import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { FavoriteProvider } from './src/context/FavoriteContext';
import AppNavigation from './src/navigation/AppNavigation';

export default function App() {
  return (
    <FavoriteProvider>
      <NavigationContainer>
        <AppNavigation />
      </NavigationContainer>
    </FavoriteProvider>
  );
}