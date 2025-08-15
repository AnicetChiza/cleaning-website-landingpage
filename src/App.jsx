import React from 'react'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider, Outlet, } from 'react-router-dom'
import Layouts from './Layouts/MainLayouts'
import HomePage from './pages/HomePage'

function App() {

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<Layouts />}>
        <Route index element={<HomePage />} />
      </Route>
    )
  );

  return (
    <RouterProvider router={router} />
  );
};

export default App
