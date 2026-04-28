import { useState, useEffect } from "react";

import LoginScreen from "./features/auth/LoginScreen";
import RegisterScreen from "./features/auth/RegisterScreen";

import Dashboard from "./features/dashboard/Dashboard";
import Transactions from "./features/transactions/Transactions";
import Transfer from "./features/transfer/Transfer";
import Credit from "./features/credit/Credit";
import More from "./features/more/More";

import BottomNav from "./layouts/BottomNav";

import { getCurrentUser, logoutUser } from "./features/auth/authService";

export default function App() {
  const [user, setUser] = useState(null);
  const [authPage, setAuthPage] = useState("login");
  const [screen, setScreen] = useState("dashboard");

  useEffect(() => {
    const savedUser = getCurrentUser();
    if (savedUser) setUser(savedUser);
  }, []);

  // AUTH FLOW
  if (!user) {
    return authPage === "login" ? (
      <LoginScreen
        onLogin={setUser}
        onGoRegister={() => setAuthPage("register")}
      />
    ) : (
      <RegisterScreen
        onGoLogin={() => setAuthPage("login")}
      />
    );
  }

  // APP FLOW
  const renderScreen = () => {
    switch (screen) {
      case "dashboard": return <Dashboard user={user} onNav={setScreen} />;
      case "transactions": return <Transactions />;
      case "transfer": return <Transfer />;
      case "credit": return <Credit />;
      case "more": return <More onLogout={() => {
        logoutUser();
        setUser(null);
      }} />;
      default: return <Dashboard />;
    }
  };

  return (
    <div>
      {renderScreen()}

      <BottomNav active={screen} onChange={setScreen} />
    </div>
  );
}