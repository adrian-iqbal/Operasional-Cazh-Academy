'use client';

import { useCallback, useMemo } from 'react';
import decryptData from '@/lib/decrypt';
import { useUserStore } from '@/providers/user-store-provider';
import { UserType } from '@/types/auth';
import { useRouter } from 'next/navigation';
import encryptData from '@/lib/encrypt';
// import { userLogOut } from '@/services/user-services';

export default function useUser() {
  const { replace } = useRouter();
  const { user, saveUser } = useUserStore((state) => state);
  const userInfo = useMemo(
    (): UserType => user && JSON.parse(decryptData(user as string)),
    [user],
  );

  const logOut = useCallback(async () => {
    // await userLogOut();
    localStorage.clear();
    replace('/logout');
  }, [replace]);

  const logIn = useCallback(
    (userData: UserType) => {
      const encryptedData = encryptData(userData);
      saveUser(encryptedData);
    },
    [saveUser],
  );

  return { user: userInfo, logOut, logIn };
}
