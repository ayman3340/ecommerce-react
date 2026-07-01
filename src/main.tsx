import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import React from "react";
import "./index.css";
import Home from "./Home.tsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/layout/Layout";
import { Suspense, lazy } from "react";

const LazyCart = lazy(() => import("./components/Cart.tsx"));

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Layout>
        <Home></Home>
      </Layout>
    ),
  },
  {
    path: "/Cart",
    element: (
      <Suspense fallback={<div>Cart are loading please wait...</div>}>
        <Layout>
          <LazyCart />
        </Layout>
      </Suspense>
    ),
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
);
