'use client'

import PrimaryButton from "@/components/PrimaryButton";
import React, {useState} from "react";
import {useSession} from "next-auth/react";
import { signOut } from "next-auth/react"

export default function Nav() {
    const { data: session } = useSession();
    const { name } = session?.user ?? {};
    const [isErrorPresent, setIsErrorPresent] = useState<boolean>(false)


    const signOutHandler = async () => {
        setIsErrorPresent(false);

        try{
            await signOut();
        } catch(error) {
            setIsErrorPresent(true);
            console.error(error);
        }
    }

    return (
        <nav className='flex justify-between items-center w-full p-5 mb-10 rounded-lg bg-cyan-700 text-white'>
            <p className='font-bold text-xl'>{name ?? ''}</p>
            <div>
                <PrimaryButton
                    onClick={signOutHandler}
                    classList='w-48'
                    title='Log Out'
                    type='button'
                />
                { isErrorPresent && (
                    <p className='text-red-600 text-sm font-bold text-center mt-3'>We could not log you out</p>
                )}
            </div>

        </nav>
    )
}