import {ReactNode} from "react";
import {CompetitionResponse, CompetitionType} from "../../../types/football/competitions";
import {getCompetitions} from "@/actions/competitions";
import {CompetitionProvider} from "@/context/CompetitionContext";
import {cacheLife} from "next/dist/server/use-cache/cache-life";

export async function CompetitionDataWrapper({children}: {children: ReactNode }) {
    'use cache'
    cacheLife({
       stale: 1200, //20min
       revalidate: 2400, //40m
       expire: 3600 //1hr
    });

    const response: CompetitionResponse = await getCompetitions();
    const data: CompetitionType[] = response?.data?.competitions ?? [];

    return (
        <CompetitionProvider initialData={ data }>
            { children }
        </CompetitionProvider>
    )
}