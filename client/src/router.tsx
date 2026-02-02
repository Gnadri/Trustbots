import { createBrowserRouter } from "react-router-dom";
import { AppShell } from "./components/AppShell";
import LeaderboardPage from "./pages/LeaderboardPage";
import BotPage from "./pages/BotPage";
import SubmitBotPage from "./pages/SubmitBotPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppShell />,
    children: [
      { index: true, element: <LeaderboardPage /> },
      { path: "bot/:id", element: <BotPage /> },
      { path: "submit", element: <SubmitBotPage /> }
    ],
  },
]);
