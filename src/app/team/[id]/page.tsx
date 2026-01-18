import {getTeam} from "@/actions/team";
import {Coach, SquadMember, TeamData, TeamResponse} from "../../../../types/football/team";
import TeamPage from "@/components/team/TeamPage";
import Loading from "@/components/Loading";
import {Suspense} from "react";

interface TeamReturnData {
    team: TeamData | null,
    coach: Coach | null,
    squad: SquadMember[]
}

const getTeamData = async (id: number): Promise<TeamReturnData> => {
    try {
        const response: TeamResponse = await getTeam(Number(id));

        if(response.status === 200) {
            return {
                team: response?.data?.team ?? null,
                coach: response?.data?.coach ?? null,
                squad: response?.data?.squad ?? []
            }
        }

        return {
            team: null,
            coach: null,
            squad: []
        }
    }catch(error) {
        return {
            team: null,
            coach: null,
            squad: []
        }
    }
}

export async function TeamDataDisplay({ id } : {id: string }) {
    const {team, coach, squad} = await getTeamData(Number(id));

    return (
        <TeamPage team={team} coach={coach} squad={squad} teamId={id} />
    )
}

export default async function Page({params}: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    return (
        //Might not be needed here, but it is just for experimenting
        //Judge if crawlers will need to see the data vs user experience
        //Shell HTML will be loaded and then data will be suspended after adding the content in.
        <Suspense fallback={<Loading />}>
            <TeamDataDisplay id={id} />
        </Suspense>
    );
}