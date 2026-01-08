export interface ApiResponse<T> {
    data: T;
    // status: "Loading" | "Success" | "Error";
    message: string;
}