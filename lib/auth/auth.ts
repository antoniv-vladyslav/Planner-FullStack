import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import Credentials from "next-auth/providers/credentials";
import { authConfig } from "./auth.config";
import { prisma } from "@/lib/db/prisma";
import { verifyPassword } from "./password";
import { loginSchema } from "@/lib/validation/auth.schema";
import { rateLimit } from "@/lib/rate-limit";
import { clientIp } from "@/lib/request-ip";
import { issueRefreshToken, rotateRefreshToken, signAccessToken } from "./tokens";

const DUMMY_PASSWORD_HASH =
  "$2b$12$gJmNNtyjpXeJ5syL4vILSuIIGRrPiPj2Ttfqc9aG0Ve1DZ1BhTqUO";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt", maxAge: 7 * 24 * 60 * 60 },
  providers: [
    ...authConfig.providers,
    Credentials({
      credentials: { email: {}, password: {} },
      authorize: async (credentials) => {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;
        const { email, password } = parsed.data;

        const ip = await clientIp();
        if (!rateLimit(`auth:ip:${ip}`, 30, 15 * 60 * 1000).ok) return null;
        if (!rateLimit(`auth:email:${email.toLowerCase()}`, 10, 15 * 60 * 1000).ok) return null;

        const user = await prisma.user.findUnique({ where: { email } });
        const valid = await verifyPassword(
          password,
          user?.passwordHash ?? DUMMY_PASSWORD_HASH,
        );
        if (!user?.passwordHash || !valid) return null;
        return { id: user.id, email: user.email, name: user.name, image: user.image };
      },
    }),
  ],
  callbacks: {
    ...authConfig.callbacks,
    async jwt({ token, user }) {
      if (user) {
        token.sub = user.id;
        const access = await signAccessToken(user.id as string, user.email ?? undefined);
        const refresh = await issueRefreshToken(user.id as string);
        token.accessToken = access.token;
        token.accessTokenExpires = access.expiresAt;
        token.refreshToken = refresh.raw;
        return token;
      }

      if (token.accessTokenExpires && Date.now() < token.accessTokenExpires) {
        return token;
      }

      if (token.refreshToken) {
        const rotated = await rotateRefreshToken(token.refreshToken);
        if ("error" in rotated) {
          return { ...token, error: "RefreshTokenError", accessToken: undefined };
        }
        const access = await signAccessToken(rotated.userId);
        token.accessToken = access.token;
        token.accessTokenExpires = access.expiresAt;
        token.refreshToken = rotated.refresh.raw;
        token.error = undefined;
        return token;
      }

      return token;
    },
    async session({ session, token }) {
      if (token.sub) session.user.id = token.sub;
      session.error = token.error;
      return session;
    },
  },
});
