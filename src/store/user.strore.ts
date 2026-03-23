import { create } from "zustand";

type UserState = {
    search: string;
}

type UserAction = {
    onSearch: (search: string) => void;
}

export const useUserStore = create<UserState & UserAction>((set) => ({
    search: '',
    onSearch: (search: string) => set({ search }),
}))