import { useState, type FC } from "react";
import type { UserAdapter } from "../adapters";

export const UserCard: FC<UserAdapter> = (user) => {

    const [isSelected, setIsSelected] = useState<boolean>(false)

    const handleSelect = () => {
        setIsSelected(!isSelected)
    }

    return (
        <div className="bg-white p-4 rounded-md border border-gray-200" onClick={handleSelect}>
            <h1>{user.fullName}</h1>
            <p>{user.email}</p>
            <p>{user.companyName}</p>

            {isSelected && (
                <>
            <p>{user.address}</p>
            <img src={user.avatar} alt={user.fullName} />
                </>
            )}
        </div>
    )
} 