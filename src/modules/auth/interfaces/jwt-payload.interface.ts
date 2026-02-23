export interface JwtPayload {
  sub: string;
  rmId: string;
  iss: string;
  aud: string;
  iat: number;
  exp: number;
}