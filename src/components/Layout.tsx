import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import Toast, { ToastType } from './Toast';

const Layout: React.FC = () => {
  const [toast, setToast] = useState<{ message: string; type: ToastType; visible: boolean }>({
    message: '',
    type: 'success',
    visible: false,
  });

  const showToast = (message: string, type: ToastType = 'success') => {
    setToast({ message, type, visible: true });
  };

  const hideToast = () => {
    setToast(prev => ({ ...prev, visible: false }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 transition-colors">
      <Navbar />
      <main className="flex-grow pt-24 pb-12">
        <Outlet context={{ showToast }} />
      </main>
      <Footer />
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.visible}
        onClose={hideToast}
      />
    </div>
  );
};

export default Layout;
