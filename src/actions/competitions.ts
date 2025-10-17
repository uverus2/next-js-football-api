'use server'

import {CompetitionResponse, DataObject} from "../../types/football/competitions";

const COMPETITIONS_URL: string = 'competitions';
const COMPETITIONS_AREAS: number[] = [2072, 2224, 2081, 2114, 2088];

export async function getCompetitions(): Promise<CompetitionResponse> {
    try {
        process.env['NODE_TLS_REJECT_UNAUTHORIZED'] = '0';

        const data: Response = await fetch(
            process.env.FOOTBALL_API_URL +
            COMPETITIONS_URL + '/?areas=' +
            COMPETITIONS_AREAS.join(','),
        {
            method: 'GET',
            headers: {
                'X-Auth-Token': process.env.FOOTBALL_API_TOKEN!,
                'Content-Type': 'application/json'
            },
        });

        const jsonData = await data.json();

        const returnData: DataObject = {
            count: jsonData?.count ?? 0,
            filters: jsonData?.filters ?? {},
            competitions: jsonData?.competitions ?? []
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