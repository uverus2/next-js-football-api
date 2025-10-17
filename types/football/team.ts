import type {ResponseObject} from "../actions/responseGenerics";
import {Area, Competition} from "./generics";

export type SquadMember = {
    id: number,
    name: string,
    position: string,
    dateOfBirth: string,
    nationality: string
}

type Contract = {
    start: string,
    until: string
}

type CountryId = {
    id: number,
    code: string,
    flag: string
    name: string
}

export type Coach = {
    id: number,
    firstName: string,
    lastName: string,
    name: string,
    dateOfBirth: string,
    nationality: string,
    contract: Contract

}

export type TeamData = {
    id: CountryId,
    name: string,
    crest: string,
    address: string,
    website: string,
    founded: number,
    clubColors: string,
    venue: string
}

export interface DataObject {
    team: TeamData,
    squad: SquadMember[],
    runningCompetitions: Competition[],
    coach: Coach
    area: Area,
}

export type TeamResponse = ResponseObject<DataObject>