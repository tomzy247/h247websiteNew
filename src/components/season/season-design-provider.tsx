"use client";

import { createContext, useContext } from "react";

const SeasonDesignContext = createContext(false);

type SeasonDesignProviderProps = {
  enabled: boolean;
  children: React.ReactNode;
};

export function SeasonDesignProvider({
  enabled,
  children,
}: SeasonDesignProviderProps) {
  return (
    <SeasonDesignContext.Provider value={enabled}>
      {children}
    </SeasonDesignContext.Provider>
  );
}

export function useSeasonDesign(): boolean {
  return useContext(SeasonDesignContext);
}