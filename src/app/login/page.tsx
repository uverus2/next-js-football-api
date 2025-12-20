'use client'

import React, {useState} from "react";
import PrimaryButton from "@/components/PrimaryButton";
import Link from "next/link";
import InputBlock from "@/components/InputBlock";
import {ResponseObject} from "../../../types/general/response";
import {signIn, SignInResponse} from "next-auth/react"

interface fieldsErrorMap {
    email?: string[],
    password?: string[],
}

export default function Page({params}: { params: Promise<{ id: string }> }) {
    const [error, setError] = useState<{ message: string, display: boolean }>({ message: '', display: false });
    const [fieldError, setFieldError] = useState<fieldsErrorMap>();

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setError({ message: '', display: false });
        setFieldError({});

        try {
            const formData = new FormData(event.currentTarget);
            const response: SignInResponse | undefined = await signIn("credentials", {
                email: formData.get("email") as string,
                password: formData.get("password") as string,
                redirect: false,
                callbackUrl: '/'
            });

            if(!response?.ok) {
                setError({
                    message: 'Your login attempt has failed. Try Again!',
                    display: true
                });

                console.error('Login error:', response);
            }

            if(response?.ok){
                window.location.href = '/';
            }
        }catch (error) {
            const errorData = {
                message: 'Something went wrong',
                display: true
            }

            if(error instanceof Error) {
                const decodedError: ResponseObject = JSON.parse(error.message);
                errorData.message = decodedError.message;

                setError(errorData);
            }

            setError(errorData);
            console.error('Login error:', error);
        }
    }

    return (
        <main>
            <h1 className='text-4xl text-cyan-950 text-center font-bold mb-5'>Log In</h1>
            <form onSubmit={handleSubmit} className='flex justify-center items-center flex-col'>
                { error.display &&  (
                    <p className='text-red-600 font-bold text-center mt-3'> { error.message } </p>
                )}
                <InputBlock title='Email' id='email' name='email' type='email' errorMessage={ fieldError?.email?.[0] } />
                <InputBlock title='Password' id='password' name='password' type='password' errorMessage={ fieldError?.password?.[0] } />
                <PrimaryButton
                    classList='mt-5 w-48'
                    title='Login Now'
                    type='submit'
                />

                <p className='font-bold text-cyan-950 mt-3'>
                    Do not have an account? {' '}
                    <Link className='text-cyan-700 hover:underline hover:text-cyan-950' href='/register'>
                        Register here
                    </Link>
                </p>
            </form>
        </main>
    )
}