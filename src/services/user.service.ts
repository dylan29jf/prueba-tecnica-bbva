import axios from "axios";
import type { UserResponse } from "../types";
import { userAdapter, type UserAdapter } from "../adapters";

export class UserService {
    static async getUsers(signal: AbortSignal): Promise<UserAdapter[]> {
        const response = await axios.get<UserResponse>('https://dummyjson.com/users', { signal });
        return response.data.users.map(userAdapter);
    }
}