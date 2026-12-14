"use client";

import { useEffect } from "react";

export default function PwaRegister() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    if (process.env.NODE_ENV !== "production") {
      void navigator.serviceWorker.getRegistrations().then((registrations) =>
        Promise.all(registrations.filter((registration) =>
          registration.active?.scriptURL === `${window.location.origin}/sw.js`,
        ).map((registration) => registration.unregister())),
      );
      void caches.keys().then((keys) => Promise.all(
        keys.filter((key) => key.startsWith("devoo-static-")).map((key) => caches.delete(key)),
      ));
      return;
    }

    navigator.serviceWorker.register("/sw.js").catch((error) => {
        console.error("Falha ao registrar o service worker da Devoo:", error);
      });
  }, []);

  return null;
}
