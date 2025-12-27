export interface ResponseObject<DataObject> {
    status: number,
    data: DataObject | null,
    error: { message: string } | null
}
