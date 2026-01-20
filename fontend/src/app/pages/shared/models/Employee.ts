export interface ApiResponse<T>{
    message?:string;
    data:T
}
export interface user{
    id ?:string;
    name:string;
    email:string;
}