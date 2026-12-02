import { ImageResponse } from 'next/og';

export const alt = 'Codesavan, full stack engineer for web, mobile and Mac';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#eef0f3',
          color: '#14161b',
          padding: '64px 72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              background: '#000',
              color: '#fff',
              borderRadius: 999,
              padding: '14px 26px',
              fontSize: 26,
              fontWeight: 600,
            }}
          >
            <div style={{ width: 14, height: 14, borderRadius: 99, background: '#2bd46a' }} />
            Available for work
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 30, color: '#5a606c', marginBottom: 18 }}>Oseji Marvellous, known online as Codesavan</div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1, letterSpacing: -2, maxWidth: 1000 }}>
            I design and build web apps, mobile apps and Mac software.
          </div>
        </div>
        <div style={{ fontSize: 28, fontWeight: 600 }}>codesavan.com</div>
      </div>
    ),
    size
  );
}
