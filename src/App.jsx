import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { RakshaProvider } from './context/RakshaContext';
import { router } from './routes';
import './index.css';

function App() {
  return (
    <RakshaProvider>
      <RouterProvider router={router} />
    </RakshaProvider>
  );
}

export default App;
