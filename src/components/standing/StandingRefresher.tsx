'use client'

import {TableEntryType} from "../../../types/football/generics";
import {lazy, Suspense, useCallback, useState} from "react";
import {getStanding} from "@/actions/standing";
import {SEASON_TYPES} from "../../../enums/SeasonEnums";

interface Props {
    initialTable: TableEntryType[],
    competitionId: number
}

const Loading = () => {
    return (
        <p>Loading...</p>
    )
}

const LazyTable = lazy(() => import('@/components/standing/Table'));

export default function StandingRefresher({initialTable, competitionId}: Props) {
    const [table, setTable] = useState<TableEntryType[]>(initialTable);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const getStandings = useCallback(async (id: number): Promise<void> => {
        setIsLoading(true);

        try {
            const response = await getStanding(id);
            if(response.status === 200) {
                const regularStanding = response?.data?.standings.find((standing) =>
                    standing.stage === SEASON_TYPES.REGULAR_SEASON
                );

                setTable(regularStanding?.table ?? []);
            }
        } catch(error) {
            console.error("Fetch error:", error);
        } finally {
            setIsLoading(false);
        }

    }, []);

    const handleRefresh = async () => {
        await getStandings(competitionId);
    }

    return (
        <>
            <button
                onClick={handleRefresh}
                disabled={isLoading}
                className="px-5 py-2 bg-white text-cyan-700 rounded font-bold border-2 hover:border-white hover:bg-cyan-700 hover:text-white"
            >
                Refresh Standings
            </button>

            {/* Adding suspense boundary on the loading/importing of the Table component */}
            <Suspense fallback={<Loading />}>
                {/* Lazy loading could be useful because the table could have huge bit of code that can be loaded after the initial render */}
                {/* At the moment it doesnt matter greatly to be honest */}
                <LazyTable table={ table } />
            </Suspense>
        </>
    );
}