import { useQuery } from "@tanstack/react-query"
import { UserService } from "../services"

export const useGetUser = () => {
    return useQuery({
        queryKey: ['users'],
        queryFn: ({signal}) => UserService.getUsers(signal),
    })
}