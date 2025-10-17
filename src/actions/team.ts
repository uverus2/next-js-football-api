'use server'

import {TeamResponse, DataObject} from "../../types/football/team";

const TEAM_URL = (id: number): string => `teams/${id}`;

export async function getTeam(teamId: number): Promise<TeamResponse> {
    try {
        process.env['NODE_TLS_REJECT_UNAUTHORIZED'] = '0';

        const data: Response = await fetch(
            process.env.FOOTBALL_API_URL + TEAM_URL(teamId),
        {
            method: 'GET',
            headers: {
                'X-Auth-Token': process.env.FOOTBALL_API_TOKEN!,
                'Content-Type': 'application/json'
            },
        });

        const jsonData = await data.json();

        const returnData: DataObject = {
            team: {
                id: jsonData?.area ?? 0,
                name: jsonData?.name ?? '',
                crest: jsonData?.crest ?? '',
                address: jsonData?.address ?? '',
                website: jsonData?.website ?? '',
                founded: jsonData?.founded ?? 0,
                clubColors: jsonData?.clubColors ?? '',
                venue: jsonData?.venue ?? ''
            },
            area: jsonData?.area ?? '',
            squad: jsonData?.squad ?? [],
            runningCompetitions: jsonData?.runningCompetitions ?? [],
            coach: jsonData?.coach ?? []
        }

        return {
            status: 200,
            data: returnData,
            error: null
        }
    }catch(error){
        const errorMessage = error instanceof Error ? error.message : 'Something went wrong';

        return {
            status: 200,
            data: null,
            error: {
                message: errorMessage
            }
        }
    }
}