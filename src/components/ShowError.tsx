export default function ShowError({message}: {message: string}) {
    return (
        <div className="text-red-500 mt-10 text-center border-2 p-5 border-cyan-900">
            <p className='text-2xl'>{ message }</p>
            <p className='text-md mt-2'>Please try again later.</p>
        </div>
    )
}