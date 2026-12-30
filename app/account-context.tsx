"use client";
import { createContext, useContext } from "react";
import type { viewer } from "./account";
export const Account = createContext<Awaited<ReturnType<typeof viewer>>>(null);
export const useAccount = () => useContext(Account);
