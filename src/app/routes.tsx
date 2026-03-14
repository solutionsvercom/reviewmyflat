import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Home } from "./components/pages/Home";
import { ColonyDetail } from "./components/pages/ColonyDetail";
import { Compare } from "./components/pages/Compare";
import { Search } from "./components/pages/Search";
import { Login } from "./components/pages/Login";
import { Register } from "./components/pages/Register";
import { WriteReview } from "./components/pages/WriteReview";
import { Profile } from "./components/pages/Profile";
import { NotFound } from "./components/pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "colony/:id", Component: ColonyDetail },
      { path: "compare", Component: Compare },
      { path: "search", Component: Search },
      { path: "login", Component: Login },
      { path: "register", Component: Register },
      { path: "write-review/:id", Component: WriteReview },
      { path: "profile", Component: Profile },
      { path: "*", Component: NotFound },
    ],
  },
]);
