import {UserTeams} from "@/actions/favourites";
import {getTeam} from "@/actions/team";
import {TeamData, TeamResponse} from "../../../types/football/team";
import IntroStats from "@/components/team/IntroStats";
import TeamCrest from "@/components/team/TeamCrest";
import Link from "next/link";
import {cacheLife} from "next/dist/server/use-cache/cache-life";

export default async function FavouritesCard({team} : {team: UserTeams}) {
    'use cache'

    cacheLife({
        expire: 120 //2min
    });

    const teamResponse: TeamResponse = await getTeam(team.teamId ?? 0);

    if(teamResponse.status !== 200) {
        throw new Error('Team failed to load!')
    }

    if(teamResponse.data === null || teamResponse.data.team === undefined) {
        throw new Error('Team API response is not correct!')
    }

    const teamData: TeamData = teamResponse.data.team;

    return (
        <section className='w-full mt-10 justify-between flex flex-col h-full gap-5 p-2'>
            <TeamCrest team={teamData} />
            <IntroStats team={teamData} />
            <Link className='px-5 py-3 text-center text-2xl hover:bg-white hover:text-cyan-700 rounded font-bold bg-cyan-700 text-white w-full'
                  href={`/team/${team.teamId}`}>
                View
            </Link>
        </section>
    )
}