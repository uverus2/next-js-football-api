import {getStanding} from "@/actions/standing";
import { StandingType } from "../../../../types/football/standing";
import {Competition, TableEntryType} from "../../../../types/football/generics";
import {SEASON_TYPES} from "../../../../enums/SeasonEnums";
import Image from "next/image";
import StandingRefresher from "@/components/standing/StandingRefresher";

interface StandingData {
    table: TableEntryType[],
    competition: Competition | undefined
}

const fetchCompetitionData = async (id: number): Promise<StandingData> => {
    const response = await getStanding(Number(id));

    if(response.status === 200) {
        const regularStanding = response?.data?.standings.find( (standing: StandingType): boolean | undefined  => {
            return standing.stage === SEASON_TYPES.REGULAR_SEASON
        });

        return {
            table: regularStanding?.table ?? [],
            competition: response?.data?.competition,
        };
    }

    return {
        table: [],
        competition: undefined,
    };
}

export default async function Page({params}: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const {table, competition} = await fetchCompetitionData(Number(id));

    return (
        <main className='bg-cyan-500 text-center flex items-center flex-col rounded-lg shadow-2xl text-cyan-100 space-y-10 py-10 px-5'>
            { competition?.emblem &&
                <Image src={  competition?.emblem ?? '' } height={100} width={200} alt={competition?.name ?? ''}/>
            }
            <StandingRefresher initialTable={ table } competitionId={ Number(id) } />
        </main>
    )
}