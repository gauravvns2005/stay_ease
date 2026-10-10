import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppProvider from "./context/AppContext";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";

// Eager load Home for instant First Contentful Paint
import Home from "./pages/Home/Home";

// Lazy load secondary routes for reduced bundle size and fast TBT
const Hotels = lazy(() => import("./pages/Hotels/Hotels"));
const HotelDetails = lazy(() => import("./pages/HotelDetails/HotelDetails"));
const Booking = lazy(() => import("./pages/Booking/Booking"));
const Payment = lazy(() => import("./pages/Payment/Payment"));
const Login = lazy(() => import("./pages/Login/Login"));
const Register = lazy(() => import("./pages/Register/Register"));
const Wishlist = lazy(() => import("./pages/Wishlist/Wishlist"));
const Dashboard = lazy(() => import("./pages/Dashboard/Dashboard"));
const About = lazy(() => import("./pages/About/About"));
const Contact = lazy(() => import("./pages/Contact/Contact"));

const RouteFallback = () => (
  <div className="route-loading-fallback" role="status" aria-label="Loading page">
    <div className="route-spinner" aria-hidden="true"></div>
    <span className="sr-only">Loading content...</span>
  </div>
);

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" role="main">
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/hotels" element={<Hotels />} />
              <Route path="/hotel/:id" element={<HotelDetails />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              <Route
                path="/booking/:roomId"
                element={
                  <ProtectedRoute>
                    <Booking />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/payment/:bookingId"
                element={
                  <ProtectedRoute>
                    <Payment />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/wishlist"
                element={
                  <ProtectedRoute>
                    <Wishlist />
                  </ProtectedRoute>
                }
              />

              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;