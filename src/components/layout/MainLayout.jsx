import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import CartDrawer from '../cart/CartDrawer';
import ToastNotification from '../common/ToastNotification';
import useScrollToTop from '../../hooks/useScrollToTop';

export default function MainLayout() {
  useScrollToTop();

  return (
    <div className="min-h-screen bg-obsidian text-alabaster flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <ToastNotification />
    </div>
  );
}
