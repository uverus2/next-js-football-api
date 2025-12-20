'use client'

import React, {useState} from "react";
import {registerUser} from "@/actions/register";
import InputBlock from "@/components/InputBlock";
import PrimaryButton from "@/components/PrimaryButton";
import Link from "next/link";
import {ResponseObject} from "../../../types/general/response";
import * as z from "zod";
import {UserRegistration} from "@/validation/UserSchema";
import { useRouter } from 'next/navigation'

interface fieldsErrorMap {
    name?: string[],
    email?: string[],
    password?: string[],
    confirmPassword?: string[]
}

export default function Page({}) {
    const [error, setError] = useState<{ message: string, display: boolean }>({ message: '', display: false });
    const [fieldError, setFieldError] = useState<fieldsErrorMap>()
    const router = useRouter()

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError({ message: '', display: false });
        setFieldError({});

        try{
            const formData = new FormData(event.currentTarget);
            const formDataObject = Object.fromEntries(formData.entries());
            const validated = UserRegistration.safeParse(formDataObject);

            if(!validated.success) {
                const pretty = z.flattenError(validated.error);
                setFieldError(pretty.fieldErrors)
                return;
            }

            await registerUser(formData);
            router.push('/login');
        }catch (error){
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
            console.error('Registration error:', error);
        }
    }

    return (
        <main>
            <h1 className='text-4xl text-cyan-950 text-center font-bold mb-5'>Register</h1>
            <form onSubmit={handleSubmit} className='flex justify-center items-center flex-col'>
                <InputBlock title='Name' id='name' name='name' type='text' errorMessage={ fieldError?.name?.[0] } />
                <InputBlock title='Email' id='email' name='email' type='email' errorMessage={ fieldError?.email?.[0] } />
                <InputBlock title='Password' id='password' name='password' type='password' errorMessage={ fieldError?.password?.[0] } />
                <InputBlock title='Confirm Password' id='confirm-password' name='confirmPassword' type='password' errorMessage={ fieldError?.confirmPassword?.[0] } />
                <PrimaryButton
                    classList='mt-5 w-48'
                    title='Register Now'
                    type='submit'
                />
                { error.display &&  (
                    <p className='text-red-600 font-bold text-center mt-3'> { error.message } </p>
                )}
                <p className='font-bold text-cyan-950 mt-3'>
                    Already have an account? {' '}
                    <Link className='text-cyan-700 hover:underline hover:text-cyan-950' href='/login'>
                        Login here
                    </Link>
                </p>
            </form>
        </main>
    );
}