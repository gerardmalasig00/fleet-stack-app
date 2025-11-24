// Defined on BE level
export enum APIStatusCode {
    OK = 200,
    CREATED = 201,
    BAD_REQUEST = 400,
    UNAUTHORIZED = 401,
    FORBIDDEN = 403,
    NOT_FOUND = 404,
    SERVER_ERROR = 500,
}

export type TAPIResponse<T> = {
    message: 'success' | 'error',
    code: APIStatusCode,
    data: T
}