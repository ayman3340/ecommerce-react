import React from "react";
import { Link } from "react-router-dom";

interface LayoutInterface {
  children: React.ReactNode;
}

function Layout({ children }: LayoutInterface) {
  const data = new Date();
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto sm:px-6 lg:px-8 flex justify-between items-center h-16">
          <Link to={"/"}>
            <h1 className="text-2xl font-bold text-gray-900">E-commerce</h1>
          </Link>

          <nav>
            <Link to={"/Cart"}>
              <span className="p-2 text-2xl">Cart (0)</span>
            </Link>
          </nav>
        </div>
      </header>
      <main className="container mx-auto border flex flex-col grow justify-center items-center">
        {children}
      </main>
      <footer className="container mx-auto  h-10 flex justify-center items-center bg-gray-100 text-gray-600">
        <p>جميع الحقوق محفوظة &copy; {data.getFullYear()}</p>
      </footer>
    </div>
  );
}

export default Layout;
