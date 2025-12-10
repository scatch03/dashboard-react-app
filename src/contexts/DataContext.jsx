import { createContext, useContext } from "react";
import orders from "../data/mockOrders";
import products from "../data/mockProducts";
import users from "../data/mockUsers";
import salesData from "../data/mockSalesData";

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const value = { orders, products, users, salesData };
  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) {
    throw new Error("useData must be used within DataProvider");
  }
  return ctx;
}
