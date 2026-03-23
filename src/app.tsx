import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { FC } from "react";
import Home from "./page/home";

const App: FC = () => {

  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <Home />
    </QueryClientProvider>
  )
}

export default App;