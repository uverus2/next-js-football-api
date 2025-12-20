import {getTeam} from "@/actions/team";
import {Coach, SquadMember, TeamData, TeamResponse} from "../../../../types/football/team";
import TeamPage from "@/components/team/TeamPage";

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
        console.error(error);
        return {
            team: null,
            coach: null,
            squad: []
        }
    }
}

export default async function Page({params}: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const {team, coach, squad} = await getTeamData(Number(id));

    return (
        <TeamPage team={team} coach={coach} squad={squad} teamId={id} />
    );
}