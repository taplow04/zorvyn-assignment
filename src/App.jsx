import { useContext } from "react";
import { AppStateProvider } from "./context/AppStateContext.jsx";
import { AppStateContext } from "./context/appStateContext.js";
import { MainLayout } from "./components/layout/MainLayout";
import { DashboardPage } from "./pages/DashboardPage";
import { TransactionsPage } from "./pages/TransactionsPage";
import { InsightsPage } from "./pages/InsightsPage";

function RouterView() {
  const { activeRoute } = useContext(AppStateContext);
  switch (activeRoute) {
    case "transactions":
      return <TransactionsPage />;
    case "insights":
      return <InsightsPage />;
    default:
      return <DashboardPage />;
  }
}

function AppShell() {
  return (
    <MainLayout>
      <RouterView />
    </MainLayout>
  );
}

function App() {
  return (
    <AppStateProvider>
      <AppShell />
    </AppStateProvider>
  );
}

export default App;
