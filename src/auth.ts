import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter"
import {db} from "./lib/db"
import authConfig from "./auth.config";
import { UserRole } from "@prisma/client";
export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(db),
  session: { strategy: "jwt" },
  secret: process.env.AUTH_SECRET,
  callbacks: {
    async jwt({ token, user }) {
     
      
      if (user) {
        token.role = (user as { role: UserRole }).role;
      }
      return token;
    },

    async session({ token, session }) {
      if (session.user) {
        session.user.id = token.sub!;
        session.user.role = token.role;
      }
      return session;
    },
  },
});
