import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google";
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
      console.log("params============", params)
      params.user.ass = '2222'
      return true
    },
    async jwt({ token, user }) {
      console.log("user============", user)
      if (user?.ass) {
        token.ass = user.ass;
      }
      return token;
    },
    async session({ session, token }) {
      // 将 customKey 添加到 session 中以便在客户端访问
      console.log("token============", token)
      session.ass = String(token.ass);
      return session;
    },


  }
}
export default NextAuth(authOptions)