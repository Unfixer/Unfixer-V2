"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import SeaOfFragmentsGame from "./SeaOfFragmentsGame";

export type BernkastelStage =
  | "contacts"
  | "portfolio"
  | "quality"
  | "minigame"
  | "kicked_out";

export type CatBondStatus = "neutral" | "bonded" | "messed_with";

export interface CatBondMemory {
  status: CatBondStatus;
  petCount: number;
  messedCount: number;
  defeatCount: number;
}

const BOND_STORAGE_KEY = "cat-of-fates-bond-v1";

const DEFAULT_MEMORY: CatBondMemory = {
  status: "neutral",
  petCount: 0,
  messedCount: 0,
  defeatCount: 0,
};

interface BernkastelContextValue {
  stage: BernkastelStage;
  setStage: (next: BernkastelStage) => void;
  bondMemory: CatBondMemory;
  pendingReloadGreeting: CatBondStatus;
  clearPendingReloadGreeting: () => void;
  postDefeatPetCount: number;
  incrementPostDefeatPet: () => number;
  recordPet: () => void;
  recordMessedWith: () => void;
  recordMinigameDefeat: () => void;
}

const BernkastelContext = createContext<BernkastelContextValue>({
  stage: "contacts",
  setStage: () => {},
  bondMemory: DEFAULT_MEMORY,
  pendingReloadGreeting: "neutral",
  clearPendingReloadGreeting: () => {},
  postDefeatPetCount: 0,
  incrementPostDefeatPet: () => 0,
  recordPet: () => {},
  recordMessedWith: () => {},
  recordMinigameDefeat: () => {},
});

function saveBondMemory(memory: CatBondMemory) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(BOND_STORAGE_KEY, JSON.stringify(memory));
  } catch {
    // Ignore localStorage quota/privacy errors
  }
}

export const BernkastelProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  // Always start at "contacts" on reload so she is always lounging there
  const [stage, setStage] = useState<BernkastelStage>("contacts");
  const [bondMemory, setBondMemory] = useState<CatBondMemory>(DEFAULT_MEMORY);
  const [pendingReloadGreeting, setPendingReloadGreeting] =
    useState<CatBondStatus>("neutral");
  const [postDefeatPetCount, setPostDefeatPetCount] = useState(0);

  // Load persistent bonding memory on page mount/reload
  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      try {
        const raw = window.localStorage.getItem(BOND_STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw) as Partial<CatBondMemory>;
        const restored: CatBondMemory = {
          status:
            parsed.status === "bonded" || parsed.status === "messed_with"
              ? parsed.status
              : "neutral",
          petCount: typeof parsed.petCount === "number" ? parsed.petCount : 0,
          messedCount:
            typeof parsed.messedCount === "number" ? parsed.messedCount : 0,
          defeatCount:
            typeof parsed.defeatCount === "number" ? parsed.defeatCount : 0,
        };
        setBondMemory(restored);
        if (
          restored.status === "messed_with" ||
          restored.status === "bonded"
        ) {
          setPendingReloadGreeting(restored.status);
        }
      } catch {
        // Ignore parse errors
      }
    });

    return () => window.cancelAnimationFrame(frameId);
  }, []);

  const clearPendingReloadGreeting = useCallback(() => {
    setPendingReloadGreeting("neutral");
  }, []);

  const incrementPostDefeatPet = useCallback(() => {
    let nextVal = 0;
    setPostDefeatPetCount((prev) => {
      nextVal = prev + 1;
      return nextVal;
    });
    return nextVal;
  }, []);

  const recordPet = useCallback(() => {
    setBondMemory((prev) => {
      const next: CatBondMemory = {
        ...prev,
        status: "bonded",
        petCount: prev.petCount + 1,
      };
      saveBondMemory(next);
      return next;
    });
  }, []);

  const recordMessedWith = useCallback(() => {
    setBondMemory((prev) => {
      const next: CatBondMemory = {
        ...prev,
        status: "messed_with",
        messedCount: prev.messedCount + 1,
      };
      saveBondMemory(next);
      return next;
    });
  }, []);

  const recordMinigameDefeat = useCallback(() => {
    setPostDefeatPetCount(0);
    setBondMemory((prev) => {
      const next: CatBondMemory = {
        ...prev,
        status: "messed_with",
        messedCount: prev.messedCount + 1,
        defeatCount: prev.defeatCount + 1,
      };
      saveBondMemory(next);
      return next;
    });
  }, []);

  return (
    <BernkastelContext.Provider
      value={{
        stage,
        setStage,
        bondMemory,
        pendingReloadGreeting,
        clearPendingReloadGreeting,
        postDefeatPetCount,
        incrementPostDefeatPet,
        recordPet,
        recordMessedWith,
        recordMinigameDefeat,
      }}
    >
      {children}
      {(stage === "minigame" || stage === "kicked_out") && (
        <SeaOfFragmentsGame
          isKickedOut={stage === "kicked_out"}
          onKickOut={() => {
            recordMinigameDefeat();
            setStage("kicked_out");
          }}
          onResetFragment={() => {
            recordMinigameDefeat();
            if (typeof window !== "undefined") {
              window.location.reload();
            } else {
              setPendingReloadGreeting("messed_with");
              setStage("contacts");
            }
          }}
        />
      )}
    </BernkastelContext.Provider>
  );
};

export const useBernkastel = () => useContext(BernkastelContext);
