import type {ResponseObject} from "../actions/responseGenerics";
import {Area, Competition, CurrentSeason, TableEntryType} from "./generics";



export type StandingType = {
    stage: string,
    type: string,
    group: null,
    table: TableEntryType[]
}

export interface DataObject {
    area: Area,
    currentSeason: CurrentSeason,
    competition: Competition,
    standings: StandingType[]
}

export type StandingResponse = ResponseObject<DataObject>