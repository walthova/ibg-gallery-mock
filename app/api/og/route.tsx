import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const title = searchParams.get('title') || 'IBG Collection'

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#f5f5f4',
          position: 'relative',
        }}
      >
        {/* Background shapes */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            opacity: 0.05,
            display: 'flex',
            gap: '80px',
          }}
        >
          <svg width="150" height="150" viewBox="0 0 100 100">
            <polygon points="50,20 80,80 20,80" fill="#000" />
          </svg>
          <svg width="150" height="150" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="30" fill="#000" />
          </svg>
          <svg width="150" height="150" viewBox="0 0 100 100">
            <rect x="20" y="20" width="60" height="60" fill="#000" />
          </svg>
        </div>

        {/* Content */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1,
          }}
        >
          <div
            style={{
              display: 'flex',
              gap: '20px',
              marginBottom: '40px',
              opacity: 0.4,
            }}
          >
            <svg width="12" height="12" viewBox="0 0 10 10">
              <polygon points="5,2 8,8 2,8" fill="#000" />
            </svg>
            <svg width="12" height="12" viewBox="0 0 10 10">
              <circle cx="5" cy="5" r="3" fill="#000" />
            </svg>
            <svg width="12" height="12" viewBox="0 0 10 10">
              <rect x="2" y="2" width="6" height="6" fill="#000" />
            </svg>
          </div>

          <h1
            style={{
              fontSize: '72px',
              fontWeight: 'bold',
              color: '#1a1a1a',
              marginBottom: '20px',
              textAlign: 'center',
              maxWidth: '900px',
              lineHeight: 1.2,
            }}
          >
            {title}
          </h1>

          <p
            style={{
              fontSize: '28px',
              color: '#737373',
              textAlign: 'center',
            }}
          >
            Fashion preserved as future history.
          </p>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}
