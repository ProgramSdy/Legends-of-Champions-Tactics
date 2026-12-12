"use client";

import { createContext, useCallback, useContext, useRef, type ReactNode } from "react";
import type { DuoFormationId, TrioFormationId } from "@/lib/battle/types";

export type TemporaryTeamConfiguration = {
  playerTeam: string[];
  playerDuoFormation: DuoFormationId;
  playerTrioFormation: TrioFormationId;
};

type Store = {
  read(key: string): TemporaryTeamConfiguration | null;
  write(key: string, value: TemporaryTeamConfiguration): void;
};

const Context = createContext<Store | null>(null);

export function TemporaryTeamConfigurationProvider({ children }: { children: ReactNode }) {
  const values = useRef(new Map<string, TemporaryTeamConfiguration>());
  const read = useCallback((key: string) => values.current.get(key) ?? null, []);
  const write = useCallback((key: string, value: TemporaryTeamConfiguration) => {
    values.current.set(key, structuredClone(value));
  }, []);
  return <Context.Provider value={{ read, write }}>{children}</Context.Provider>;
}

export function useTemporaryTeamConfiguration(key: string): Store | null {
  const store = useContext(Context);
  void key;
  return store;
}
