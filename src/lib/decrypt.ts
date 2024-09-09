import cryptoJsAES from 'crypto-js/aes';
import cryptoJsEncUtf8 from 'crypto-js/enc-utf8';

export default function decryptData<T>(
  data: string,
  secretKey = process.env.NEXT_PUBLIC_ENCRYPTION_SECRET_KEY,
) {
  if (!secretKey) {
    throw new Error('Secret key is not provided');
  }

  const bytes = cryptoJsAES.decrypt(data, secretKey);
  const decryptedData = bytes.toString(cryptoJsEncUtf8);

  return decryptedData as T;
}
