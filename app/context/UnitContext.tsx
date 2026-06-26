"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type UnitSystem = "metric" | "imperial";
type Currency = "INR" | "USD";

interface UnitContextType {
  unitSystem: UnitSystem;
  currency: Currency;
  toggleUnitSystem: () => void;
  toggleCurrency: () => void;
  setUnitSystem: (system: UnitSystem) => void;
  setCurrency: (currency: Currency) => void;
}

const UnitContext = createContext<UnitContextType | undefined>(undefined);

export function UnitProvider({ children }: { children: React.ReactNode }) {
  const [unitSystem, setUnitSystemState] = useState<UnitSystem>("metric");
  const [currency, setCurrencyState] = useState<Currency>("INR");

  // Sync state from localStorage client-side in a deferred non-blocking manner
  useEffect(() => {
    const savedUnit = localStorage.getItem("mm_unit_system");
    const savedCurrency = localStorage.getItem("mm_currency");

    const timer = setTimeout(() => {
      if (savedUnit === "metric" || savedUnit === "imperial") {
        setUnitSystemState(savedUnit);
      }
      if (savedCurrency === "INR" || savedCurrency === "USD") {
        setCurrencyState(savedCurrency);
      }
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const setUnitSystem = (system: UnitSystem) => {
    setUnitSystemState(system);
    localStorage.setItem("mm_unit_system", system);
  };

  const setCurrency = (curr: Currency) => {
    setCurrencyState(curr);
    localStorage.setItem("mm_currency", curr);
  };

  const toggleUnitSystem = () => {
    setUnitSystemState((prev) => (prev === "metric" ? "imperial" : "metric"));
  };

  const toggleCurrency = () => {
    setCurrencyState((prev) => (prev === "INR" ? "USD" : "INR"));
  };

  return (
    <UnitContext.Provider
      value={{
        unitSystem,
        currency,
        toggleUnitSystem,
        toggleCurrency,
        setUnitSystem,
        setCurrency,
      }}
    >
      {children}
    </UnitContext.Provider>
  );
}

export function useUnit() {
  const context = useContext(UnitContext);
  if (context === undefined) {
    throw new Error("useUnit must be used within a UnitProvider");
  }
  return context;
}
