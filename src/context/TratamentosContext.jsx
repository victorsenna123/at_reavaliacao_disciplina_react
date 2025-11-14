import React, { createContext, useReducer } from "react";

// Estado inicial
const initialState = [];

// Reducer
const tratamentosReducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return [...state, action.payload];
    case "REMOVE":
      return state.filter((_, index) => index !== action.index);
    case "SET":
      return action.payload;
    default:
      return state;
  }
};

// Contexto
export const TratamentosContext = createContext();

// Provider
export const TratamentosProvider = ({ children }) => {
  const [tratamentos, dispatch] = useReducer(tratamentosReducer, initialState);

  return (
    <TratamentosContext.Provider value={{ tratamentos, dispatch }}>
      {children}
    </TratamentosContext.Provider>
  );
};
