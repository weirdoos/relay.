import { RouterProvider } from "react-router-dom";
import { router } from "./Router";
import { QueryProvider } from "./Features/QueryProvider";

const App = () => {
  return (
    <QueryProvider>
      <RouterProvider router={router} />;
    </QueryProvider>
  );
};

export default App;
