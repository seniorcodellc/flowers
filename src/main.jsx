import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles.css';
import SiteLayout from './components/layout/SiteLayout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import PrivateLabelPage from './pages/PrivateLabelPage';
import ProductsPage from './pages/ProductsPage';
import CertificatesPage from './pages/CertificatesPage';
import ContactPage from './pages/ContactPage';

const routes = {
  '/': HomePage,
  '/about': AboutPage,
  '/private-label': PrivateLabelPage,
  '/products': ProductsPage,
  '/certificates': CertificatesPage,
  '/contact': ContactPage,
};

function App() {
  const Page = routes[window.location.pathname] || HomePage;
  return <SiteLayout><Page /></SiteLayout>;
}

createRoot(document.getElementById('root')).render(<App />);
