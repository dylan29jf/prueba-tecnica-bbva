
import { useUserStore } from "../store";

const SearchUser = () => {

   

    const { search, onSearch } = useUserStore();

    return (
        <div className="flex justify-center items-center bg-gray-100 p-4 rounded-md">
            <input type="text" placeholder="Search user" value={search} onChange={(e) => onSearch(e.target.value)} />
        </div>
    )
}

export default SearchUser;