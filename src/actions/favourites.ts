'use server'

import {db, teams} from "@/schema/users";
import {ResponseObject} from "../../types/actions/responseGenerics";
import {and, eq, sql} from "drizzle-orm";

export interface UserTeams {
    id: number
    teamId: number | null,
    userId: number | null
}

function formatError(error: Error | unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Something went wrong';
    return {
        status: 500,
        data: null,
        error: {
            message: errorMessage
        }
    }
}

async function isItFavourite(userId: string, teamId: string): Promise<boolean> {
    const [check]: { value: unknown }[] = await db
        .select({value: sql`1`})
        .from(teams)
        .where(
            and(
                eq(teams.userId, Number(userId ?? 0)),
                eq(teams.teamId, Number(teamId ?? 0))
            )
        );

    console.log(check, check?.value === '1')
    return check?.value === 1;
}

export async function isTeamInFavourite(userId: string, teamId: string): Promise<ResponseObject<{ liked: boolean }>> {
    try {
        const hasTeamAlready = await isItFavourite(userId, teamId);
        return {
            status: 200,
            data: {
                liked: hasTeamAlready
            },
            error: null
        }
    }catch (error) {
        return formatError(error);
    }
}

export async function removeFromFavourites(userId: string, teamId: string): Promise<ResponseObject<{ message: string }>> {
    try {
        await db.delete(teams).where(
            and(
                eq(teams.userId, Number(userId ?? 0)),
                eq(teams.teamId, Number(teamId ?? 0))
            )
        );

        return {
            status: 200,
            data: {
                message: 'Team was removed from favourites'
            },
            error: null
        }
    }catch (error) {
        return formatError(error);
    }
}

export async function addToFavourites(userId: string, teamId: string): Promise<ResponseObject<{ message: string }>> {
    try {
        const hasTeamAlready = await isItFavourite(userId, teamId);

        if(!hasTeamAlready) {
            await db.insert(teams).values({
                teamId: Number(teamId),
                userId: Number(userId)
            });
        }

        return {
            status: 200,
            data: {
                message: 'Team added to favourites'
            },
            error: null
        }
    }catch(error){
        return formatError(error);
    }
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
        return formatError(error);
    }
}