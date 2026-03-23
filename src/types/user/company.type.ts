import type { Address } from "./address.type";

export interface Company {
    department: string;
    name:       string;
    title:      string;
    address:    Address;
}
