export interface ProfilePermission {
    idProfilePermission: number;
    moduleName: string;
    canRead: boolean;
    canCreate: boolean;
    canUpdate: boolean;
    canDelete: boolean;
}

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
        permissions?: ProfilePermission[];
    };
}
