"use client";
import { useState, useEffect, ReactNode } from "react";
import LoadingScreen from "./LoadingScreen";

export default function LoaderWrapper({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const hideLoader = () => {
      setTimeout(() => setLoading(false), 4200); // 4.2 seconds and Land into landing page
    };

    // If page is already loaded
    if (document.readyState === "complete") {
      hideLoader();
    } else {
      window.addEventListener("load", hideLoader);
      return () => window.removeEventListener("load", hideLoader);
    }
  }, []);

  return loading ? <LoadingScreen /> : <>{children}</>;
}
