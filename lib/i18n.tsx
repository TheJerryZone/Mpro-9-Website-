"use client";
import { createContext, useContext } from "react";
export type Lang = "en" | "ar";
export const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
export function useT() { const { lang } = useContext(LangContext); return (en: string, ar: string) => (lang === "ar" ? ar : en); }
export const useLang = () => useContext(LangContext);
