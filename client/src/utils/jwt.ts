interface DecodedToken {
  exp?: number;
  [key: string]: unknown;
}

export const decodeJwt = (token: string | null): DecodedToken | null => {
  if (!token) return null;
  try {
    const [, payload] = token.split('.');
    const decoded = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
    return decoded as DecodedToken;
  } catch {
    return null;
  }
};

export const isTokenExpired = (token: string | null): boolean => {
  const decoded = decodeJwt(token);
  if (!decoded?.exp) return true;
  const nowInSeconds = Date.now() / 1000;
  return decoded.exp < nowInSeconds;
};

