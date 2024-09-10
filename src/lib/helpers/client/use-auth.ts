'use client';
import { useRouter } from 'next/navigation';
import encryptData from '@/lib/encrypt';
import decryptData from '@/lib/decrypt';

export default function useAuth() {
  const router = useRouter();

  const saveUserAuthInfo = (userResponse: unknown) => {
    typeof window != 'undefined' &&
      localStorage.setItem('user-data', encryptData(userResponse));
  };

  const logout = () => {
    typeof window != 'undefined' && localStorage.removeItem('user-data');
    router.replace('/logout');
  };

  const getUserAuthInfo = () => {
    const storedProfileData =
      typeof window != 'undefined' && localStorage.getItem('user-data');
    if (storedProfileData) {
      try {
        const decrypt: string = decryptData(storedProfileData);
        return JSON.parse(decrypt);
      } catch (error: unknown) {
        logout();
      }
    }
  };

  return { saveUserAuthInfo, logout, getUserAuthInfo };
}
