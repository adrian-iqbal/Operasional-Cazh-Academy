'use client';
import { useSnackbarStore } from '@/stores/snackbar-store';

export const useSnackbarService = () => {
  const { openSnackbar, setSnackbarDescription, setSnackbarType } =
    useSnackbarStore();

  const success = (message: string) => {
    setSnackbarDescription(message);
    setSnackbarType('SUCCESS');
    openSnackbar();
  };

  const error = (message: string) => {
    setSnackbarDescription(message);
    setSnackbarType('ERROR');
    openSnackbar();
  };

  return {
    error,
    success,
  };
};
