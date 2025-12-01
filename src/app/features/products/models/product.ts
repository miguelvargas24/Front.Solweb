export interface Product {
    idProduct: number;
    name: string;
    description: string;
    price: number;
    stock: number;
    imageUrl?: string;
    category?: string;
    active: boolean;
}
