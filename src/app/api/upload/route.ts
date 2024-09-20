import { cookies } from 'next/headers';
import decryptData from '@/lib/decrypt';

export async function POST(req: Request) {
  try {
    const bearer = `Bearer ${decryptData(
      cookies().get('operational_dashboard_access_token')?.value as string,
    )}`;

    const formData = await req.formData();

    const response = await fetch(
      `${
        process.env.NEXT_PUBLIC_API_BASE_URL
      }/v1/data/upload?folder=${formData.get('folder')}`,
      {
        method: 'POST',
        headers: {
          Authorization: bearer,
        },
        body: formData,
      },
    );

    const data = await response.json();

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ message: 'Internal Server Error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
