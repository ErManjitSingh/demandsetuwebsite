import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Navbar } from '@/widgets/layout';
import { DemandProvider } from './contexts/DemandContext';
import routes from '@/routes';
import Home from './pages/Home';
import ListingPage from './pages/listingPage/ListingPage';
import ProductPage from './pages/productPage/ProductPage';
import './index.css';


function App() {
  const { pathname } = useLocation();

  return (
    <DemandProvider>
      {!(pathname == '/sign-in' || pathname == '/sign-up') && (
        <div className="container absolute left-2/4 z-10 mx-auto -translate-x-2/4 p-4">
          <Navbar routes={routes} />
        </div>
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

        <Route path="/product/:packageId" element={<ProductPage />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </DemandProvider>
  );
}

export default App;
