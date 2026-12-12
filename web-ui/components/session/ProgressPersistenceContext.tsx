"use client";

import { createContext, useContext, type ReactNode } from "react";

type ProgressPersistence = {
  temporary: boolean;
  fullGameUrl?: string;
};

const ProgressPersistenceContext = createContext<ProgressPersistence>({ temporary: false });

export function ProgressPersistenceProvider({
  temporary,
  fullGameUrl,
  children,
}: {
  temporary: boolean;
  fullGameUrl?: string;
  children: ReactNode;
}) {
  return <ProgressPersistenceContext.Provider value={{ temporary, fullGameUrl }}>{children}</ProgressPersistenceContext.Provider>;
}

export function useTemporaryProgress(): boolean {
  return useContext(ProgressPersistenceContext).temporary;
}

export function useTemporaryProgressFullGameUrl(): string | undefined {
  return useContext(ProgressPersistenceContext).fullGameUrl;
}
