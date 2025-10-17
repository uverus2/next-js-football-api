import Image from "next/image";
import {TeamData} from "../../../types/football/team";
import React from "react";

export default function IntroStats({ team }: { team: TeamData|null }): React.JSX.Element {
    return (
        <ul className='text-left text-wrap flex flex-col gap-2'>
            <li className='mb-5'>
                <h1 className='text-4xl font-bold hover:underline'>
                    <a href={team?.website ?? ''}>
                        { team?.name ?? '' }
                    </a>
                </h1>
            </li>
            <li>Stadium: <b> { team?.venue ?? ''} </b> </li>
            <li>Founded: <b> { team?.founded ?? '' } </b> </li>
            <li>Club Colors: <b> { team?.clubColors ?? '' } </b> </li>
            <li>Address: <b> { team?.address ?? '' } </b> </li>
            <li className='flex flex-row gap-3 items-center'>
                Country: { team?.id?.flag && <Image src={team?.id?.flag ?? ''} height={50} width={60} alt={team?.id?.name ?? ''} /> }
            </li>
        </ul>
    );
}