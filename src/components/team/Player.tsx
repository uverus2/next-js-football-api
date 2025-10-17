import {SquadMember} from "../../../types/football/team";

export default function Player({ player }: { player: SquadMember }) {
    return (
        <div className='flex flex-col text-center items-center gap-3 rounded-2xl bg-cyan-600 p-5'>
            <svg width="50" height="50" viewBox="0 0 8 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fill="black" d="M4 0C3.46957 0 2.96086 0.210714 2.58579 0.585786C2.21071 0.960859 2 1.46957 2 2C2 2.53043 2.21071 3.03914 2.58579 3.41421C2.96086 3.78929 3.46957 4 4 4C4.53043 4 5.03914 3.78929 5.41421 3.41421C5.78929 3.03914 6 2.53043 6 2C6 1.46957 5.78929 0.960859 5.41421 0.585786C5.03914 0.210714 4.53043 0 4 0ZM6.5 5H1.5C1.10218 5 0.720644 5.15804 0.43934 5.43934C0.158035 5.72064 0 6.10218 0 6.5C0 7.616 0.459 8.51 1.212 9.115C1.953 9.71 2.947 10 4 10C5.053 10 6.047 9.71 6.788 9.115C7.54 8.51 8 7.616 8 6.5C8 6.10218 7.84196 5.72064 7.56066 5.43934C7.27936 5.15804 6.89782 5 6.5 5Z" />
            </svg>
            <div>
                <h4 className='font-bold text-xl'>{ player.name }</h4>
                <p>DOB: <span className='font-bold'> { player.dateOfBirth } </span> </p>
                <p>Nationality: <span className='font-bold'> { player.nationality } </span> </p>
            </div>
        </div>
    );
}