// ===============================================================================
// ==== CARA PAKE FUNGSI INI : KALAU PERLU FEEDBACK DARI API (FETCH), FUNGSI NYA DI-RETURN. CONTOHNYA YANG MEMERLUKAN USER INPUT
// ==== JIKA TIDAK BUTUH FEEDBACK. FUNGSI NYA DI-THROW
// ===============================================================================

import { getErrorMessage } from '@/lib/helpers/get-error-message';
import { redirect } from 'next/navigation';

import { ResponseErrorCustom } from './response-error-custom';

export const handleErrorResponse = ({
  error,
  redirectIfUnauthorized = false,
}: {
  error: Error;
  redirectIfUnauthorized?: boolean;
}) => {
  if (error instanceof ResponseErrorCustom) {
    if (
      redirectIfUnauthorized &&
      error.response.status === 401 &&
      error.message === 'Unauthorized'
    ) {
      throw redirect('/logout?message=Unauthorized&type=error');
    } else {
      throw new ResponseErrorCustom(error.message, error.response, error.data);
    }
  } else {
    const message = getErrorMessage(error);
    throw new Error(`Unknown fetch error : ${message}`);
  }
};
