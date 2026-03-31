import { RouterProvider } from "react-router";
import { router } from "./routes";
import { Preloader } from "./components/Preloader";
import { ScrollProgress } from "./components/ScrollProgress";

export default function App() {
  return (
    <>
      <Preloader />
      <ScrollProgress />
      <div className="min-h-screen bg-black text-white overflow-x-hidden">
        <RouterProvider router={router} />
      </div>
    </>
  );
}