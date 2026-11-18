// How the sign-in cookies are stored. HttpOnly means page scripts cannot read them, so a
// script injected into the site could not steal a session. Only server code touches them.
export const authCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
};
