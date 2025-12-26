const clientId = process.env.REACT_APP_SPOTIFY_CLIENT_ID;
const redirectUri = process.env.REACT_APP_SPOTIFY_REDIRECT_URI;

let accessToken = "";

const Spotify = {
  getAccessToken() {
    if (accessToken) return accessToken;

    const url = window.location.href;
    const tokenMatch = url.match(/access_token=([^&]*)/);
    const expiresMatch = url.match(/expires_in=([^&]*)/);

    if (tokenMatch && expiresMatch) {
      accessToken = tokenMatch[1];
      const expiresIn = Number(expiresMatch[1]);

      window.setTimeout(() => (accessToken = ""), expiresIn * 1000);

      // clean the URL so token isn't sitting in the address bar
      window.history.pushState("Access Token", null, "/");
      return accessToken;
    }

    const authUrl =
      "https://accounts.spotify.com/authorize" +
      `?client_id=${clientId}` +
      `&response_type=token` +
      `&scope=${encodeURIComponent(
        "playlist-modify-public playlist-modify-private"
      )}` +
      `&redirect_uri=${encodeURIComponent(redirectUri)}`;

    window.location = authUrl;
  },

  const clientId = process.env.REACT_APP_SPOTIFY_CLIENT_ID;
const redirectUri = process.env.REACT_APP_SPOTIFY_REDIRECT_URI;

let accessToken = "";

const Spotify = {
  getAccessToken() {
    if (accessToken) return accessToken;

    const url = window.location.href;
    const tokenMatch = url.match(/access_token=([^&]*)/);
    const expiresMatch = url.match(/expires_in=([^&]*)/);

    if (tokenMatch && expiresMatch) {
      accessToken = tokenMatch[1];
      const expiresIn = Number(expiresMatch[1]);

      window.setTimeout(() => (accessToken = ""), expiresIn * 1000);
      window.history.pushState("Access Token", null, "/");
      return accessToken;
    }

    const authUrl =
      "https://accounts.spotify.com/authorize" +
      `?client_id=${clientId}` +
      `&response_type=token` +
      `&scope=${encodeURIComponent(
        "playlist-modify-public playlist-modify-private"
      )}` +
      `&redirect_uri=${encodeURIComponent(redirectUri)}`;

    window.location = authUrl;
  },

  // 👇 STEP 3 GOES HERE (inside Spotify, after a comma)
  async search(term) {
    const token = Spotify.getAccessToken();

    const response = await fetch(
      `https://api.spotify.com/v1/search?type=track&q=${encodeURIComponent(
        term
      )}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    const json = await response.json();
    if (!json.tracks) return [];

    return json.tracks.items.map((t) => ({
      id: t.id,
      name: t.name,
      artist: t.artists[0]?.name || "Unknown",
      album: t.album?.name || "Unknown",
      uri: t.uri,
    }));
  },
};

export default Spotify;

};

export default Spotify;
