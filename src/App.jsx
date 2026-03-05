import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Rooms from './pages/Rooms';
import Gallery from './pages/Gallery';
import Amenities from './pages/Amenities';
import About from './pages/About';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import BookingModal from './components/BookingModal';

function App() {
  const [currentPage, setCurrentPage] = React.useState('home');
  const [isBookingModalOpen, setIsBookingModalOpen] = React.useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home onOpenBooking={() => setIsBookingModalOpen(true)} />;
      case 'rooms': return <Rooms onOpenBooking={() => setIsBookingModalOpen(true)} />;
      case 'gallery': return <Gallery />;
      case 'amenities': return <Amenities onOpenBooking={() => setIsBookingModalOpen(true)} />;
      case 'about': return <About />;
      case 'blog': return <Blog />;
      case 'contact': return <Contact />;
      default: return <Home onOpenBooking={() => setIsBookingModalOpen(true)} />;
    }
  };

  // Simple routing hack for development speed
  React.useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname.replace('/', '') || 'home';
      setCurrentPage(path);
    };
    window.addEventListener('popstate', handlePopState);

    // Initial check
    const path = window.location.pathname.replace('/', '') || 'home';
    setCurrentPage(path);

    // Simple routing hack for development speed
    const handleLinkClick = (e) => {
      const link = e.target.closest('a');
      if (link && link.href && link.href.startsWith(window.location.origin) && !link.hasAttribute('download') && link.target !== '_blank') {
        const url = new URL(link.href);
        const rawPath = url.pathname.split('/').filter(Boolean)[0] || 'home';

        if (rawPath === 'book') {
          e.preventDefault();
          setIsBookingModalOpen(true);
        } else {
          e.preventDefault();
          window.history.pushState({}, '', url.pathname);
          setCurrentPage(rawPath);
          window.scrollTo(0, 0);
        }
      }
    };
    document.addEventListener('click', handleLinkClick);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      document.removeEventListener('click', handleLinkClick);
    };
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow pt-20">
        {renderPage()}
      </main>
      <Footer />
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
      />
    </div>
  );
}

export default App;
