import { ImageResponse } from 'next/og';

import CazhFavicon from '@/public/cazh-favicon';

export const size = {
  width: 32,
  height: 32,
};
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <CazhFavicon />
      </div>
    ),
    {
      ...size,
    },
  );
}
