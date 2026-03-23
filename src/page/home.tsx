import type { FC } from "react";
import { useGetUser } from "../hooks";
import { UserCard } from "../components/user.card";
import SearchUser from "../components/search-user";
import { useUserStore } from "../store";
import { Loader } from "../components/loader";

const Home: FC = () => {

  const { data: users, isLoading, error , isError} = useGetUser();

  const { search } = useUserStore();

  if (isLoading) return <Loader />

  return (
    <div>
      <SearchUser />
    <div className="grid grid-cols-2 gap-4">
      {
        users?.filter((user) => user.fullName.toLowerCase().includes(search.toLowerCase())).map((user) => (
          <UserCard key={user.email} {...user} />
        ))
      }
    </div>
    </div>
  )
}

export default Home;