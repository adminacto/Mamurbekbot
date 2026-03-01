"use client";
import { useEffect } from "react";

export default function Loading() {
  useEffect(() => {
    const killV0 = () => {
      document.querySelectorAll("*").forEach(el => {
        if (el.textContent?.toLowerCase().includes("build with v0")) {
          el.remove();
        }
      });
    };

    killV0();
    const observer = new MutationObserver(killV0);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex items-center justify-center h-screen text-white text-xl">
      Загрузка...
    </div>
  );
}
