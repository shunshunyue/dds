import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google";
import { useRequest } from "utils/request";
export const authOptions = {
  // Configure one or more authentication providers
  providers: [
    GoogleProvider({
      clientId: process.env.NEXT_PUBLIC_GITHUB_ID || '',
      clientSecret: process.env.NEXT_PUBLIC_GITHUB_SECRET || '',
    }),
    // ...add more providers here
  ],

  httpOptions: {
    timeout: 10000,
  },
  secret: process.env.NEXT_PUBLIC_GSECRET,
  callbacks: {
    async signIn(params) {
      const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_SITE}/user/3th-login`, {
        method: "POST",
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          "3th_id": params.user.id,
          "email": params.user.email,
          "origin": "google"
        })
      })
      const user = await res.json()
      params.user.token = user.data.token
      return true
    },
    async jwt({ token, user }) {
      if (user?.ass) {
        token.token = user.token;
      }
      return token;
    },
    async session({ session, token }) {
      // 将 customKey 添加到 session 中以便在客户端访问
      session.token = (token.token);
      return session;
    },


  }
}
export default NextAuth(authOptions)