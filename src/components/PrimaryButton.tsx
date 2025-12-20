interface PrimaryButtonProps {
    title: string,
    onClick?: () => void,
    isLoading?: boolean,
    type?: 'submit' | 'button' | 'reset' | undefined,
    classList?: string
}

export default function PrimaryButton({title, onClick, isLoading, type, classList}: PrimaryButtonProps) {
    return (
        <button
            onClick={onClick}
            disabled={isLoading ?? false}
            type={type}
            className={ 'px-5 py-3 bg-white text-cyan-700 rounded font-bold border-2 hover:border-white hover:bg-cyan-700 hover:text-white'
                + ' ' + classList }
        >
            { title }
        </button>
    )
}