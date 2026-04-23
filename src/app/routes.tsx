import { createBrowserRouter } from "react-router";
import { LandingPage } from "./components/LandingPage";
import { CityDetailPage } from "./components/CityDetailPage";
import { AdminPanel } from "./components/AdminPanel";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/admin",
    Component: AdminPanel,
  },
  {
    path: "/country/:countryId",
    Component: CityDetailPage,
  },
  {
    path: "/country/:countryId/city/:cityId",
    Component: CityDetailPage,
  },
]);
