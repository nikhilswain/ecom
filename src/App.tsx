import React from "react";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "sonner";
import { AppProvider } from "./context";
import { Header } from "./components/layout";
import { AppRoutes } from "./utils/routes";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppProvider>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <main>
            <AppRoutes />
          </main>
          <Toaster position="bottom-left" />
        </div>
      </AppProvider>
    </BrowserRouter>
  );
};

export default App;
