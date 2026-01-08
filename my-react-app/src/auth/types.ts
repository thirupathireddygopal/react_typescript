export type Role = "admin" | "maker" | "checker" | "resident";

export interface IUser {
    userName: string;
    password: string;
    role: Role;
}