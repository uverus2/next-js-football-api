'use client'

import {CompetitionType} from "../../../types/football/competitions";
import {useCompetition} from "@/context/CompetitionContext";
import Card from "@/components/competition/Card";

export default function List() {
    const competitions: CompetitionType[] = useCompetition();

    // const hasSeasonEnded = (compEndDate: string | null): boolean => {
    //    if(compEndDate === null) return false;
    //
    //     const today: Date = new Date(),
    //           endDate = new Date(compEndDate);
    //
    //     return today < endDate;
    // }


    return (
        <article className='grid mt-6 grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-6'>
            {
                competitions.map((competition: CompetitionType, index: number) => (
                   <Card key={index} competition={competition} />
                ))
            }
        </article>
    )
}