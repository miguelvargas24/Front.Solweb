export interface User {
    idUser: number;
    name: string;
    email: string;
    password?: string;
    active: boolean;
    profile?: {
        idProfile: number;
        name: string;
        description?: string;
    };
}
