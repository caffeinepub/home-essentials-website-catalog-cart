import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Product {
    id: bigint;
    categoryId: bigint;
    name: string;
    description: string;
    affiliateUrl: string;
    price: number;
}
export interface Category {
    id: bigint;
    name: string;
}
export interface backendInterface {
    getProductById(id: bigint): Promise<Product>;
    listCategories(): Promise<Array<Category>>;
    listProducts(categoryId: bigint | null, search: string | null): Promise<Array<Product>>;
}
