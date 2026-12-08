import { users } from "@/data/users";
import NextAuth, { CredentialsSignin, User } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";


class InvalidLoginError extends CredentialsSignin {
  code = "Invalid identifier or password"
}
 

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
     Google,
     Credentials({
      credentials: {
        email: { label: "email",type: "email", required: true  },
        password: { label: "Password", type: "password", required: true },
      },
      async authorize(credentials) {
        if (!credentials.email || !credentials.password) return null

         const currentUser = users.find(user => user.email === credentials.email)

        if (currentUser && currentUser.password === credentials.password) {
          const { password, ...userWithoutPass } = currentUser;

          return userWithoutPass as User;
        }

        return null
      },
    })],
  callbacks: {
    authorized: async ({ auth }) => {
      // Logged in users are authenticated, otherwise redirect to login page
      return !!auth
    },
  },
  pages:{
    signIn: '/signin'
  }
});