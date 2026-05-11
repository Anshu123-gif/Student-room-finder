import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { ToastType } from '../components/Toast';

export interface LayoutContextType {
  showToast: (message: string, type?: ToastType) => void;
}

export function useLayout() {
  return useOutletContext<LayoutContextType>();
}
