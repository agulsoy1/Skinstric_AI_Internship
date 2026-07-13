"use client";

import { useContext, useState, createContext } from "react";

type AnalysisData = {
  race: Record<string, number>;
  age: Record<string, number>;
  gender: Record<string, number>;
};

export type SkinstricData = {
  name: string | null;
  location: string | null;
  analysis: AnalysisData | null;
};

type ContextType = {
  data: SkinstricData;
  setField: (
    field: keyof SkinstricData,
    value: SkinstricData[keyof SkinstricData],
  ) => void;
  reset: () => void;
};

const SkinstricContext = createContext<ContextType | null>(null);

export const SkinstricProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [data, setData] = useState<SkinstricData>({
    name: "",
    location: "",
    analysis: null,
  });

  const setField = (
    field: keyof SkinstricData,
    value: SkinstricData[keyof SkinstricData],
  ) => {
    setData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const reset = () => {
    setData({
      name: "",
      location: "",
      analysis: null,
    });
  };

  return (
    <SkinstricContext.Provider value={{ data, setField, reset }}>
      {children}
    </SkinstricContext.Provider>
  );
};

export const useSkinstric = () => {
  const context = useContext(SkinstricContext);
  if (!context) {
    throw new Error("useSkinstric must be used within a SkinstricProvider");
  }
  return context;
};
