import type {ResponseObject} from "../actions/responseGenerics";
import type {Area, CurrentSeason} from "./generics"

export type CompetitionType = {
    area: Area,
    currentSeason: CurrentSeason,
    code: string,
    emblem: string,
    id: number,
    lastUpdated: string,
    name: string,
    numberOfAvailableSeasons: number,
    plan: string,
    type: string
}

export interface DataObject {
    count: number;
    filters: object;
    competitions: CompetitionType[]
}

export type CompetitionResponse = ResponseObject<DataObject>
