"use client";

import { useEffect, useState } from "react";
import { useHabitStore } from "@/store/useHabitStore";
import { useTodoStore } from "@/store/useTodoStore";
import { useUIStore } from "@/store/useUIStore";

const stores = [useHabitStore, useTodoStore, useUIStore];

function allStoresHydrated() {
  return stores.every((store) => store.persist.hasHydrated());
}

export function useAppHydrated() {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    if (allStoresHydrated()) {
      setHydrated(true);
      return;
    }

    const unsubs = stores.map((store) =>
      store.persist.onFinishHydration(() => {
        if (allStoresHydrated()) setHydrated(true);
      })
    );

    return () => unsubs.forEach((unsub) => unsub());
  }, []);

  return hydrated;
}
