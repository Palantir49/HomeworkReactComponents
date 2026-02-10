export interface Joke {

    id: number;
    type: string;
    setup: string;
    punchline: string

}


export interface ApiError {
    message: string;
    statusCode?: number;
    isError: boolean;
}