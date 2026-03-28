import { createBrowserRouter } from "react-router";
import { FileExplorer } from "./components/FileExplorer";
import { JournalCover } from "./components/JournalCover";
import { AdminPanel } from "./components/AdminPanel";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: JournalCover,
  },
  {
    path: "/admin",
    Component: AdminPanel,
  },
  {
    path: "/country/:countryId",
    Component: FileExplorer,
  },
  {
    path: "/country/:countryId/city/:cityId",
    Component: FileExplorer,
  },
]);