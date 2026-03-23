import type { Address, User } from "../types";

export const userAdapter = (user: User) => {
    return {
        fullName: `${user.firstName} ${user.lastName}`,
        email: user.email,
        companyName: user.company.name,
        avatar: user.image,
        address: getAddress(user.address),
    }
}

const getAddress = (address: Address): string => {
    return `${address.address}, ${address.city}, ${address.state}, ${address.postalCode}, ${address.country}`;
}

export type UserAdapter = ReturnType<typeof userAdapter>;