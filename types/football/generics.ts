export type Area = {
    id: number,
    name: string,
    code: string,
    flag: string
}

export type CurrentSeason = {
    currentMatchday: number
    endDate: string
    id: number
    startDate: string,
    winner: null | string
}

export type Competition = {
    id: number,
    name: string,
    code: string,
    type: string,
    emblem: string
}

export type TeamType = {
    crest: string
    id: number
    name: string,
    shortName: string
    tla: string
}

export type TableEntryType = {
    draw: number,
    form: null,
    goalDifference: number,
    goalsAgainst: number,
    goalsFor: number,
    lost: number,
    playedGames: number,
    points: number,
    position: number,
    won: number,
    team: TeamType
}