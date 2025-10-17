export default function Pill({name, value}: { name: string, value: string | number }) {
    return (
        <p className='p-3 shadow-lg bg-cyan-700 rounded-2xl mt-1'> { name }: <span className='font-bold'> { value } </span> </p>
    )
}