'use client';

import { SessionProvider } from 'next-auth/react';
import type { Session } from "next-auth"
import React, {Suspense} from 'react';

export default function NextAuthSessionProvider({ children, session } : {
    children: React.ReactNode;
    session: Session | null;
}) {
    return (
        <Suspense fallback={<span>...</span>}>
            <SessionProvider session={session}>
                { children }
            </SessionProvider>
        </Suspense>
    );
}