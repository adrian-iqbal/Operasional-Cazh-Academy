import cryptoJsAES from 'crypto-js/aes';

export default function encryptData<T>(
  data: T,
  secretKey = process.env.NEXT_PUBLIC_ENCRYPTION_SECRET_KEY,
): string {
  if (!secretKey) {
    throw new Error('Secret key is not provided');
  }

  let tempData: string;

  if (typeof data === 'object') {
    tempData = JSON.stringify(data);
  } else {
    tempData = data as unknown as string;
  }

  const encryptedData = cryptoJsAES.encrypt(tempData, secretKey).toString();

  return encryptedData;
}
