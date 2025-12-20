
export enum statusEnum {
    'OK' = 200,
    'BAD_REQUEST' = 400,
    'UNAUTHORIZED' = 401,
    'FORBIDDEN' = 403,
    'NOT_FOUND' = 404,
    'INTERNAL_SERVER_ERROR' = 500,
}

export enum codeEnum {
    'INTERNAL_ERROR' = 'internal_error',
    'SUCCESSFUL_TRANSACTION' = 'successful_transaction'
}

export interface ResponseObject<Data = {}> {
    status: statusEnum,
    code: codeEnum | string,
    message: string,
    data?: object | Data
}