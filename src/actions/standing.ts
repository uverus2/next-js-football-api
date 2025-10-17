'use server'

import {StandingResponse, DataObject} from "../../types/football/standing";

const COMPETITIONS_URL = (id: number): string => `competitions/${id}/standings`;

export async function getStanding(competitionId: number): Promise<StandingResponse> {
    try {
        process.env['NODE_TLS_REJECT_UNAUTHORIZED'] = '0';

        const data: Response = await fetch(
            process.env.FOOTBALL_API_URL + COMPETITIONS_URL(competitionId),
        {
            method: 'GET',
            headers: {
                'X-Auth-Token': process.env.FOOTBALL_API_TOKEN!,
                'Content-Type': 'application/json'
            },
        });

        const jsonData = await data.json();

        const returnData: DataObject = {
            area: jsonData?.area ?? {},
            currentSeason: jsonData?.season ?? {},
            competition: jsonData?.competition ?? {},
            standings: jsonData?.standings ?? []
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