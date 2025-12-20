'use server'

import {db, teams} from "@/schema/users";
import {ResponseObject} from "../../types/actions/responseGenerics";
import {eq} from "drizzle-orm";

export async function addToFavourites(userId: string, teamId: string): Promise<ResponseObject<{ message: string }>> {
    try {
        await db.insert(teams).values({
            teamId: Number(teamId),
            userId: Number(userId)
        });

        return {
            status: 200,
            data: {
                message: 'Team added to favourites'
            },
            error: null
        }
    }catch(error){
        const errorMessage = error instanceof Error ? error.message : 'Something went wrong';
        return {
            status: 500,
            data: null,
            error: {
                message: errorMessage
            }
        }
    }
}

export interface UserTeams {
    id: number
    teamId: number | null,
    userId: number | null
}

export async function getFavourites(userId: number): Promise<ResponseObject<{teams: UserTeams[]}>> {
    try {
        const teamsForUser: UserTeams[] = await db.select().from(teams).where(eq(teams.userId, userId));

        return {
            status: 200,
            data: {
                teams: teamsForUser
            },
            error: null
        }
    }catch(error){
        const errorMessage = error instanceof Error ? error.message : 'Something went wrong';
        return {
            status: 500,
            data: null,
            error: {
                message: errorMessage
            }
        }
    }
}