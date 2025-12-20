import bcrypt from "bcryptjs";
import NextAuth, {AuthOptions, Session} from "next-auth"
import {DrizzleAdapter} from "@auth/drizzle-adapter";
import {db, users} from "@/schema/users";
import CredentialsProvider from "next-auth/providers/credentials"
import {eq} from "drizzle-orm";
import {UserSignIn} from "@/validation/UserSchema";
import {JWT} from "next-auth/jwt";

export const authOptions: AuthOptions = {
    session: {
        strategy: 'jwt',
        maxAge: 30 * 24 * 60 * 60,
    },
    adapter: DrizzleAdapter(db),
    pages: {
        signIn: '/'
    },
    providers: [
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                email: { label: "Email Address", type: "text", placeholder: "example@example.com" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials: Record<"email" | "password", string> | undefined) {
                try{
                    const {email, password} = await UserSignIn.parseAsync(credentials);

                    const user = await db
                        .select()
                        .from(users)
                        .where(eq(users.email, email))
                        .limit(1);

                    if (user.length === 0 || !user[0].password) {
                        return null;
                    }

                    const isValid = await bcrypt.compare(password, user[0].password);

                    if (isValid) {
                        return {
                            id: user[0].id.toString(),
                            name: user[0].name,
                            email: user[0].email
                        }
                    }

                    return null
                }catch(error) {
                    console.error(error)
                    return null;
                }
            }
        })
    ],
    callbacks: {
        async session({session, token}: {session: Session, token: JWT}) {
           if(token?.sub) {
               session.user.id = token.sub
           }
            return session
        },
        async jwt({ token, user, account }) {
            if (user && account?.provider === "credentials") {
                token.sub = user.id;
            }

            return token;
        }
    }
};

const handler = NextAuth(authOptions);

export {
    handler as GET,
    handler as POST
}