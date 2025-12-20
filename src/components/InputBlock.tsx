import React from "react";

interface InputData {
    title: string,
    id: string,
    name: string,
    type: 'number' | 'text' | 'email' | 'password',
    errorMessage?: string | undefined
}

export default function InputBlock(props: InputData){
    return (
        <div className='flex flex-col space-y-3 my-6'>
            <label htmlFor={props.id} className='text-lg font-semibold text-cyan-800 tracking-wide'> { props.title } </label>
            <input id={props.id} name={props.name} type={props.type}
                   className='w-96 px-4 py-3 bg-white text-cyan-950  border-2 border-gray-200
                   rounded shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-500
                   focus:border-cyan-500 placeholder-gray-400'
            />
            {props.errorMessage && <p className='font-bold text-red-600 text-sm'>{ props.errorMessage }</p>}
        </div>
    )
}