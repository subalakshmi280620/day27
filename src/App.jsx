import React, { Suspense } from "react";
import { Routes, Route, Link } from "react-router-dom";
import ErrorBoundary from "./components/ErrorBoundary";

const Header = React.lazy(() => import("./components/Header"));
const Footer = React.lazy(() => import("./components/Footer"));

const Home = React.lazy(() => import("./pages/Home"));
const Dashboard = React.lazy(() => import("./pages/Dashboard"));
const Gallery = React.lazy(() => import("./pages/Gallery"));
const Weather = React.lazy(() => import("./pages/Weather"));
const Product = React.lazy(() => import("./pages/Product"));

function App() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/dashboard">Dashboard</Link> |{" "}
        <Link to="/gallery">Gallery</Link> |{" "}
        <Link to="/weather">Weather</Link> |{" "}
        <Link to="/product">Product</Link>
      </nav>

      <ErrorBoundary>
        <Suspense fallback={<h3>Loading...</h3>}>
          <Header />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/weather" element={<Weather />} />
            <Route path="/product" element={<Product />} />
          </Routes>

          <Footer />
        </Suspense>
      </ErrorBoundary>
    </>
  );
}

export default App;
