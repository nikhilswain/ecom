import React, { useReducer } from "react";
import { appReducer } from "../store/reducer";
import { initialState } from "../store/initialState";
import { AppContext } from "./context";

interface AppProviderProps {
  children: React.ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};
