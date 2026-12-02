import { createAuthClient } from "better-auth/react";

const baseURL = process.env.BETTER_AUTH_URL;

if (!baseURL) {
  throw new Error("Must define BETTER_AUTH_URL in .env");
}

export const authClient = createAuthClient({
  baseURL,
});
