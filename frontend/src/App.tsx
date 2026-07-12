import { BrowserRouter, Route, Routes } from "react-router-dom";

import CreateOutingPage from "./pages/CreateOuting/CreateOutingPage";
import FinalPlanPage from "./pages/FinalPlan/FinalPlanPage";
import JoinPage from "./pages/Join/JoinPage";
import LandingPage from "./pages/Landing/LandingPage";
import PreferencePage from "./pages/Preferences/PreferencePage";
import ResultsPage from "./pages/Results/ResultsPage";
import WaitingRoomPage from "./pages/WaitingRoom/WaitingRoomPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<LandingPage />}
        />

        <Route
          path="/create"
          element={<CreateOutingPage />}
        />

        <Route
          path="/join"
          element={<JoinPage />}
        />

        <Route
          path="/waiting/:outingId"
          element={<WaitingRoomPage />}
        />

        <Route
          path="/preferences/:outingId"
          element={<PreferencePage />}
        />

        <Route
          path="/plans/:outingId"
          element={<ResultsPage />}
        />

        <Route
          path="/final/:outingId"
          element={<FinalPlanPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;