import Image from "next/image";
import Pill from "@/components/Pill";
import { CompetitionType } from "../../../types/football/competitions";
import Link from "next/link";

export default function Card({ competition } : {competition: CompetitionType} ) {
    const hasSeasonEnded = (compEndDate: string | null): boolean => {
        if(compEndDate === null) return false;

        const today: Date = new Date(),
            endDate = new Date(compEndDate);

        return today < endDate;
    }

    return (
        <section className='py-8 px-4 flex justify-evenly flex-col items-center gap-4 shadow-xl/20 hover:shadow-xl/30 rounded-lg text-center bg-cyan-500 text-cyan-100'>
            <h2 className='text-xl font-bold'>{ competition.name }</h2>
            <Image src={competition.emblem} height={100} width={100} alt={competition.name} />
            <div className='w-full'>
                <Pill name={"Started"} value={competition.currentSeason.startDate} />

                { hasSeasonEnded(competition?.currentSeason?.endDate ?? null) ?
                    <>
                        <Pill name={"Ending"} value={competition.currentSeason.endDate} />
                        <Pill name={"Match Day"} value={competition.currentSeason.currentMatchday} />
                    </>
                    :
                    <Pill name={"Ended"} value={competition.currentSeason.endDate} />
                }
            </div>
            <Link
                href={`/standing/${competition.id}`}
                className='block text-lg p-2 mt-3 font-bold mx-auto hover:bg-cyan-800 shadow-lg hover:text-cyan-200 bg-cyan-200 text-cyan-800 rounded-lg max-w-[150px] w-full'
            >
                Standing
            </Link>
        </section>
    )
}