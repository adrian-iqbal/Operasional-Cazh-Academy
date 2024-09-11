export const getErrorMessage = (error: unknown): string => {
  let message: string;
  if (error instanceof Error) {
    message = error?.message;
  } else if (
    error &&
    typeof error === 'object' &&
    'message' in error &&
    typeof (error as Error).message === 'string'
  ) {
    message = String((error as Error)?.message);
  } else if (typeof error === 'string') {
    message = error;
  } else {
    message = 'Something went wrong';
  }
  return message;
};
