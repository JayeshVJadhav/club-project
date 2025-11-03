import React, { Suspense } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Spinner from './components/Spinner';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { AuthProvider } from './context/AuthContext';
import { EventProvider } from './context/EventContext';
// Temporarily commented out until react-toastify is properly loaded
// import { ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
import './index.css';
import AppRouter from './router/AppRouter';

const App = () => {
  return (
    <AuthProvider>
      <EventProvider>
        <Router>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1 container mx-auto px-4 py-6">
              <Suspense fallback={<Spinner />}>
                <AppRouter />
              </Suspense>
            </main>
            <Footer />
            {/* ToastContainer temporarily disabled */}
            {/* <ToastContainer position="top-right" autoClose={3000} /> */}
          </div>
        </Router>
      </EventProvider>
    </AuthProvider>
  );
};

export default App;
