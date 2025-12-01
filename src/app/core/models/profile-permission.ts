export interface ProfilePermission {
    idProfilePermission: number;
    moduleName: string;
    canRead: boolean;
    canCreate: boolean;
    canUpdate: boolean;
    canDelete: boolean;
}
