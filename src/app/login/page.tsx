export default async function Page({params}: { params: Promise<{ id: string }> }) {
    return (
        <main className='bg-cyan-500 text-center flex items-center flex-col rounded-lg shadow-2xl text-cyan-100'>
            <h2>Login</h2>
        </main>
    )
}