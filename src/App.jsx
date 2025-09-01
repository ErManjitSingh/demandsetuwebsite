import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from '@/widgets/layout/Navbar';
import { DemandProvider } from './contexts/DemandContext';
import routes from '@/routes';
import Home from './pages/Home';
import ListingPage from './pages/listingPage/ListingPage';
import ProductPage from './pages/productPage/ProductPage';
import BookingPage from './pages/BookingPage';
import SearchResults from './pages/SearchResults';
import './index.css';

function App() {
  const { pathname } = useLocation();

  return (
    <DemandProvider>
      {!(pathname == '/sign-in' || pathname == '/sign-up') && (
        <Navbar routes={routes} />
      )}
      <Routes>
        {routes.map(
          ({ path, element }, key) =>
            element && <Route key={key} exact path={path} element={element} />
        )}
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Navigate replace to="/" />} />
        {/* Route for slug-based URLs to ListingPage */}
        <Route path="/:country/:slug" element={<ListingPage />} />
        {/* Route for search results */}
        <Route path="/search-results" element={<SearchResults />} />
        <Route path="/product/:packageId" element={<ProductPage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </DemandProvider>
  );
}

export default App;
