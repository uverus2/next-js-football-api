import {Coach} from "../../../types/football/team";
export default function CoachCard({ coach }: { coach: Coach|null }) {
    return (
        <div className='max-w-[250px] w-full flex flex-col text-center items-center gap-3 rounded-2xl bg-cyan-600 p-5'>
            <svg  width="50" height="50" viewBox="0 0 16 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fill="black" d="M8 0C10.21 0 12 1.79 12 4C12 6.21 10.21 8 8 8C5.79 8 4 6.21 4 4C4 1.79 5.79 0 8 0ZM12 10.54C12 11.6 11.72 14.07 9.81 16.83L9 12L9.94 10.12C9.32 10.05 8.67 10 8 10C7.33 10 6.68 10.05 6.06 10.12L7 12L6.19 16.83C4.28 14.07 4 11.6 4 10.54C1.61 11.24 0 12.5 0 14V18H16V14C16 12.5 14.4 11.24 12 10.54Z"/>
            </svg>
            <div>
                <h4 className='font-bold text-xl'>{ coach?.firstName ?? '' } { coach?.lastName ?? '' }</h4>
                <p>DOB: <span className='font-bold'> { coach?.dateOfBirth ?? ''}  </span> </p>
                <p>Nationality: <span className='font-bold'> { coach?.nationality ?? ''} </span> </p>
                <p>Contract Ending: <span className='font-bold'> { coach?.contract?.until ?? ''} </span> </p>
            </div>
        </div>
    );
}