// Vercel Function: guarda os secrets do Spotify no servidor e devolve só a música.
export type Track = {
  isPlaying: boolean
  title: string
  artist: string
  cover: string
  url: string
  playedAt?: string
}

const API = 'https://api.spotify.com/v1/me/player'

export async function GET() {
  try {
    const { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN } = process.env
    const { access_token } = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: { Authorization: `Basic ${btoa(`${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`)}` },
      body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: SPOTIFY_REFRESH_TOKEN! }),
    }).then((r) => r.json())
    const headers = { Authorization: `Bearer ${access_token}` }

    // Tocando agora (204 = nada); senão, a última tocada.
    const now = await fetch(`${API}/currently-playing`, { headers })
    const current = now.status === 200 ? await now.json() : null
    let item = current?.item
    let playedAt: string | undefined
    if (!item) {
      const recent = await fetch(`${API}/recently-played?limit=1`, { headers }).then((r) => r.json())
      item = recent.items?.[0]?.track
      playedAt = recent.items?.[0]?.played_at
    }
    if (!item) return Response.json(null)

    const track: Track = {
      isPlaying: !!current?.is_playing,
      title: item.name,
      artist: item.artists.map((a: { name: string }) => a.name).join(', '),
      cover: item.album.images.at(-2)?.url ?? item.album.images[0]?.url,
      url: item.external_urls.spotify,
      playedAt,
    }
    return Response.json(track, {
      headers: { 'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=30' },
    })
  } catch {
    return Response.json(null)
  }
}
