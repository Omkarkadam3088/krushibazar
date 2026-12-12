
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";

import App from "./App";
import AuthPage from "./pages/AuthPage";
import FarmerDashboard from "./pages/FarmerDashboard";
import MarketPrices from "./pages/MarketPrices";
import Orders from "./pages/Orders";
import BuyerEnquiries from "./pages/BuyerEnquiries";
import ComingSoon from "./pages/ComingSoon";
import FarmerProfile from "./pages/FarmerProfile";

type AuthMode = "login" | "register";

function AuthRoute({ mode }: { mode: AuthMode }) {
  const navigate = useNavigate();

  return (
    <AuthPage
      language="en"
      initialMode={mode}
      onBack={() => navigate("/")}
    />
  );
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/login" element={<AuthRoute mode="login" />} />
        <Route path="/register" element={<AuthRoute mode="register" />} />

        <Route path="/farmer" element={<FarmerDashboard />} />
        <Route path="/market-prices" element={<MarketPrices />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/buyer-enquiries" element={<BuyerEnquiries />} />
        <Route path="/farmer-profile" element={<FarmerProfile />} />

        <Route
          path="/buyer"
          element={
            <ComingSoon
              title="Buyer Dashboard"
              description="Discover agricultural products and connect directly with farmers."
            />
          }
        />

        <Route
          path="*"
          element={
            <ComingSoon
              title="Page Not Found"
              description="The page you are looking for does not exist."
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
