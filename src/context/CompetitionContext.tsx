'use client';

import {createContext, useContext, ReactNode, useState, useEffect} from 'react';
import {getCompetitions} from "@/actions/competitions";
import { CompetitionResponse, CompetitionType} from "../../types/football/competitions";

const CompetitionContext = createContext<CompetitionType[] |  null>(null);

export function useCompetition(): CompetitionType[] {
    const context = useContext(CompetitionContext);

    if (context === null) {
        throw new Error('useCompetition must be used within a CompetitionProvider');
    }

    return context;
}

export function CompetitionProvider({ children } : {children: ReactNode}) {
    const [competitions, setCompetitions] = useState<CompetitionType[]>([]);

    useEffect(() => {
        const fetchCompetitions = async (): Promise<void> => {
            const response: CompetitionResponse = await getCompetitions();

            if(response.status === 200) {
                setCompetitions(response?.data?.competitions ?? []);
            }
        }

        fetchCompetitions();
    }, []);

    return (
        <CompetitionContext.Provider value={competitions}>
            {children}
        </CompetitionContext.Provider>
    );
}