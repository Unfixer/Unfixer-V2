"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useBernkastel } from "./BernkastelContext";

export type CatLocation = "contacts" | "portfolio" | "quality";

type LocalActionState =
  | "idle"
  | "petted"
  | "hover_warning"
  | "memory_greeting"
  | "dialogue"
  | "shattering";

const MEMORY_MESSED_WITH_DIALOGUE =
  "Was the first time not humiliating enough, mortal?";
const MEMORY_BONDED_DIALOGUE = "Couldn't resist?";

const POST_DEFEAT_PET_1 = "Now you know your place";
const POST_DEFEAT_PET_2 = "See? Not that difficult";
const POST_DEFEAT_TAIL_1 =
  "Ofcourse? What did I even expect from a lowly human?";
const POST_DEFEAT_TAIL_2 = "Try me";
const POST_DEFEAT_TAIL_3 = "Your daily humiliation ritual begins now";

const STAGE1_TAIL_DIALOGUE =
  "Don't tempt me, you have no Idea how much I can hurt you";
const STAGE2_HOVER_DIALOGUE = "Don't even";
const STAGE2_PET_DIALOGUE =
  "Perhaps you can use this energy to help your fate";
const STAGE2_TAIL_DIALOGUE =
  "The human mind truly lacks comprehension";
const STAGE3_WAKE_DIALOGUE_1 =
  "I see, there is no fragment where I see a future for you";
const STAGE3_WAKE_DIALOGUE_2 =
  "Welcome to the Sea of Fragments, You will die";

// Singleton AudioContext so sound blips never lag or stall the browser
let sharedAudioCtx: AudioContext | null = null;
function getSharedAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!sharedAudioCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (AudioCtx) {
      sharedAudioCtx = new AudioCtx();
    }
  }
  if (sharedAudioCtx && sharedAudioCtx.state === "suspended") {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function playUndertaleBlip(freq = 310) {
  try {
    const ctx = getSharedAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "square";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.022, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.042);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.045);
  } catch {
    // Ignore audio errors
  }
}

/**
 * Faceted Blue Crystal Fragment (Kakera) matching reference image 2
 */
const BlueCrystalFragmentSVG = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 32 56"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <polygon
      points="16,1 29,18 26,41 16,55 6,41 3,18"
      fill="#1E3FC4"
      stroke="#D8F0FF"
      strokeWidth="1.8"
    />
    <polygon points="16,1 11,19 11,40 16,55 6,41 3,18" fill="#1D38B8" />
    <polygon points="16,1 29,18 26,41 16,55 21,40 21,19" fill="#6D5CE8" />
    <polygon points="16,3 21,19 21,40 16,47 11,40 11,19" fill="#5A96FF" />
    <polygon points="16,16 20,24 20,39 16,45 12,39 12,24" fill="#A6D4FF" />
    <polygon points="16,1 11,19 3,18" fill="#BCE3FF" fillOpacity="0.85" />
    <line
      x1="12"
      y1="22"
      x2="20"
      y2="19"
      stroke="#FFFFFF"
      strokeWidth="1.3"
    />
  </svg>
);

const KAKERA_SHARDS = [
  { id: 1, dx: -78, dy: -64, rot: -140, scale: 0.95, delay: 0 },
  { id: 2, dx: -42, dy: -92, rot: -65, scale: 1.1, delay: 0.02 },
  { id: 3, dx: 0, dy: -105, rot: 15, scale: 1.15, delay: 0.01 },
  { id: 4, dx: 46, dy: -88, rot: 75, scale: 1.0, delay: 0.03 },
  { id: 5, dx: 84, dy: -56, rot: 135, scale: 0.9, delay: 0.02 },
  { id: 6, dx: -92, dy: -18, rot: -195, scale: 0.8, delay: 0.04 },
  { id: 7, dx: 94, dy: -14, rot: 185, scale: 0.85, delay: 0.03 },
  { id: 8, dx: -54, dy: 28, rot: -110, scale: 0.75, delay: 0.05 },
  { id: 9, dx: 58, dy: 24, rot: 120, scale: 0.78, delay: 0.04 },
  { id: 10, dx: -18, dy: -46, rot: -35, scale: 0.9, delay: 0.01 },
  { id: 11, dx: 24, dy: -48, rot: 42, scale: 0.92, delay: 0.02 },
];

export const BernkastelCat = ({
  location = "contacts",
  onPawTapContact,
}: {
  location?: CatLocation;
  onPawTapContact?: () => void;
}) => {
  const {
    stage,
    setStage,
    bondMemory,
    pendingReloadGreeting,
    clearPendingReloadGreeting,
    postDefeatPetCount,
    incrementPostDefeatPet,
    recordPet,
    recordMessedWith,
  } = useBernkastel();

  const hasLostBattle = bondMemory.defeatCount > 0;

  const { ref: inViewRef, inView } = useInView({
    threshold: 0.45,
    triggerOnce: false,
  });

  const [actionState, setActionState] = useState<LocalActionState>("idle");
  const [dialogueMood, setDialogueMood] = useState<
    "deadpan" | "wise" | "furious" | "affectionate"
  >("furious");
  const [typedText, setTypedText] = useState("");
  const [blink, setBlink] = useState(false);
  const [lookingAtPaws, setLookingAtPaws] = useState(false);
  const [earTwitch, setEarTwitch] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(false);

  // Fluid 60fps walking & lounging state for Stage 2 ("portfolio" header)
  const [walkX, setWalkX] = useState(0);
  const [walkDir, setWalkDir] = useState<1 | -1>(1);
  const [isWalking, setIsWalking] = useState(location === "portfolio");
  const [walkPhase, setWalkPhase] = useState(0);

  // Sleeping state for Stage 3 ("quality" headline)
  const [isAwakeOnQuality, setIsAwakeOnQuality] = useState(false);

  const timersRef = useRef<NodeJS.Timeout[]>([]);
  const walkStateRef = useRef({
    x: 0,
    dir: 1 as 1 | -1,
    walking: location === "portfolio",
    phase: 0,
  });

  const isActiveHere = stage === location;

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      setPreloaderDone(true);
    }, 2150);
    return () => {
      clearTimeout(t);
      clearAllTimers();
    };
  }, [clearAllTimers]);

  const runTypewriter = useCallback(
    (text: string, onDone?: () => void, holdMs = 1350) => {
      setTypedText("");
      const chars = text.split("");
      chars.forEach((char, index) => {
        const charTimer = setTimeout(() => {
          setTypedText(text.slice(0, index + 1));
          if (char !== " " && index % 3 === 0) {
            playUndertaleBlip(260 + (index % 5) * 16);
          }
        }, index * 32);
        timersRef.current.push(charTimer);
      });

      if (onDone) {
        const doneTimer = setTimeout(onDone, chars.length * 32 + holdMs);
        timersRef.current.push(doneTimer);
      }
    },
    []
  );

  // Trigger persistent Reload Memory Greeting when she sees you on the Contacts section after reload!
  useEffect(() => {
    if (
      !isActiveHere ||
      location !== "contacts" ||
      !preloaderDone ||
      !inView ||
      actionState !== "idle" ||
      pendingReloadGreeting === "neutral"
    ) {
      return;
    }

    const memoryType = pendingReloadGreeting;
    clearPendingReloadGreeting();

    const triggerTimer = setTimeout(() => {
      const greetingText =
        memoryType === "messed_with"
          ? MEMORY_MESSED_WITH_DIALOGUE
          : MEMORY_BONDED_DIALOGUE;
      const mood = memoryType === "messed_with" ? "deadpan" : "affectionate";

      setDialogueMood(mood);
      setActionState("memory_greeting");
      runTypewriter(
        greetingText,
        () => {
          setActionState("idle");
        },
        2400
      );
    }, 220);

    timersRef.current.push(triggerTimer);
  }, [
    isActiveHere,
    location,
    preloaderDone,
    inView,
    actionState,
    pendingReloadGreeting,
    clearPendingReloadGreeting,
    runTypewriter,
  ]);

  // Natural idle micro-expressions: smooth blinking, ear twitches, and looking down at her paws
  useEffect(() => {
    if (!isActiveHere || actionState !== "idle") return;

    const blinkInterval = setInterval(() => {
      setBlink(true);
      const t = setTimeout(() => setBlink(false), 150);
      timersRef.current.push(t);
    }, 3200);

    const earInterval = setInterval(() => {
      setEarTwitch(true);
      const t = setTimeout(() => setEarTwitch(false), 240);
      timersRef.current.push(t);
    }, 2700);

    const lookAtPawsInterval = setInterval(() => {
      setLookingAtPaws(true);
      const t = setTimeout(() => setLookingAtPaws(false), 1700);
      timersRef.current.push(t);
    }, 4800);

    return () => {
      clearInterval(blinkInterval);
      clearInterval(earInterval);
      clearInterval(lookAtPawsInterval);
    };
  }, [isActiveHere, actionState]);

  // Stage 2 ("portfolio" header): fluid 60fps walking & lounging cycle
  useEffect(() => {
    if (!isActiveHere || location !== "portfolio" || actionState !== "idle") {
      return;
    }

    const toggleWalkLounge = setInterval(() => {
      walkStateRef.current.walking = !walkStateRef.current.walking;
      setIsWalking(walkStateRef.current.walking);
    }, 3400);

    let rafId: number;
    let lastTime = performance.now();

    const stepWalk = (now: number) => {
      const dt = Math.min(32, now - lastTime);
      lastTime = now;

      if (walkStateRef.current.walking) {
        const speed = 0.032;
        let nextX =
          walkStateRef.current.x + walkStateRef.current.dir * speed * dt;

        if (nextX >= 116) {
          nextX = 116;
          walkStateRef.current.dir = -1;
          setWalkDir(-1);
        } else if (nextX <= 0) {
          nextX = 0;
          walkStateRef.current.dir = 1;
          setWalkDir(1);
        }

        walkStateRef.current.x = nextX;
        walkStateRef.current.phase =
          (walkStateRef.current.phase + dt * 0.011) % (Math.PI * 2);
        setWalkX(nextX);
        setWalkPhase(walkStateRef.current.phase);
      }

      rafId = window.requestAnimationFrame(stepWalk);
    };

    rafId = window.requestAnimationFrame(stepWalk);

    return () => {
      clearInterval(toggleWalkLounge);
      window.cancelAnimationFrame(rafId);
    };
  }, [isActiveHere, location, actionState]);

  if (!isActiveHere) {
    return null;
  }

  // Hover handler
  const handleMouseEnterCat = () => {
    // Stage 1 ("contacts"): if there's an unshown reload memory greeting, trigger it immediately on hover
    if (
      location === "contacts" &&
      actionState === "idle" &&
      pendingReloadGreeting !== "neutral"
    ) {
      const memoryType = pendingReloadGreeting;
      clearPendingReloadGreeting();
      clearAllTimers();
      setDialogueMood(
        memoryType === "messed_with" ? "deadpan" : "affectionate"
      );
      setActionState("memory_greeting");
      runTypewriter(
        memoryType === "messed_with"
          ? MEMORY_MESSED_WITH_DIALOGUE
          : MEMORY_BONDED_DIALOGUE,
        () => {
          setActionState("idle");
        },
        2200
      );
      return;
    }

    // Stage 2 ("portfolio"): says "Don't even" on mouse pointer hover
    if (location === "portfolio" && actionState === "idle") {
      clearAllTimers();
      walkStateRef.current.walking = false;
      setIsWalking(false);
      setDialogueMood("deadpan");
      setActionState("hover_warning");
      runTypewriter(
        STAGE2_HOVER_DIALOGUE,
        () => {
          setActionState("idle");
        },
        1300
      );
    }
  };

  // Petting / Clicking body handler across all 3 stages
  const handlePetOrWake = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (actionState === "shattering" || actionState === "dialogue") {
      return;
    }

    // STAGE 1: Contacts section -> Petting her builds bond & taps the Contacts section with her paw
    if (location === "contacts") {
      recordPet();
      clearAllTimers();
      playUndertaleBlip(520);

      if (onPawTapContact) {
        onPawTapContact();
      }

      // After losing the battle with her:
      // 1st pet: "Now you know your place"
      // 2nd pet: "See? Not that difficult"
      if (hasLostBattle && postDefeatPetCount < 2) {
        clearPendingReloadGreeting();
        const currentStep = postDefeatPetCount;
        incrementPostDefeatPet();
        const postDefeatLine =
          currentStep === 0 ? POST_DEFEAT_PET_1 : POST_DEFEAT_PET_2;
        setDialogueMood(currentStep === 0 ? "deadpan" : "wise");
        setActionState("petted");
        runTypewriter(
          postDefeatLine,
          () => {
            setActionState("idle");
          },
          1700
        );
        return;
      }

      // Otherwise, only show the unique reload greeting if it hasn't been triggered yet on this reload
      if (pendingReloadGreeting !== "neutral") {
        const memoryType = pendingReloadGreeting;
        clearPendingReloadGreeting();
        setDialogueMood(
          memoryType === "messed_with" ? "deadpan" : "affectionate"
        );
        setActionState("petted");
        runTypewriter(
          memoryType === "messed_with"
            ? MEMORY_MESSED_WITH_DIALOGUE
            : MEMORY_BONDED_DIALOGUE,
          () => {
            setActionState("idle");
          },
          1800
        );
      } else {
        setActionState("petted");
        setTypedText("");
        const resetTimer = setTimeout(() => {
          setActionState("idle");
        }, 1500);
        timersRef.current.push(resetTimer);
      }
      return;
    }

    // STAGE 2: Over "My portfolio" Header -> Says "Perhaps you can use this energy to help your fate"
    if (location === "portfolio") {
      recordPet();
      clearAllTimers();
      walkStateRef.current.walking = false;
      setIsWalking(false);
      setDialogueMood("wise");
      setActionState("dialogue");
      runTypewriter(
        STAGE2_PET_DIALOGUE,
        () => {
          setActionState("idle");
        },
        1500
      );
      return;
    }

    // STAGE 3: Sleeping on "Quality" -> Wakes up, records that you messed with her, delivers both lines, then opens Sea of Fragments minigame
    if (location === "quality") {
      recordMessedWith();
      clearAllTimers();
      setIsAwakeOnQuality(true);
      setDialogueMood("furious");
      setActionState("dialogue");

      const firstWakeLine = hasLostBattle
        ? POST_DEFEAT_TAIL_3
        : STAGE3_WAKE_DIALOGUE_1;

      runTypewriter(
        firstWakeLine,
        () => {
          runTypewriter(
            STAGE3_WAKE_DIALOGUE_2,
            () => {
              setActionState("shattering");
              playUndertaleBlip(680);
              const toGameTimer = setTimeout(() => {
                setStage("minigame");
              }, 850);
              timersRef.current.push(toGameTimer);
            },
            1350
          );
        },
        1250
      );
    }
  };

  // Pulling her tail handler across Stages 1, 2, and 3
  const handlePullTail = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (actionState === "shattering" || actionState === "dialogue") {
      return;
    }

    if (location === "quality") {
      handlePetOrWake(e);
      return;
    }

    recordMessedWith();
    clearPendingReloadGreeting();
    clearAllTimers();
    walkStateRef.current.walking = false;
    setIsWalking(false);
    setDialogueMood("furious");
    setActionState("dialogue");

    const line =
      location === "contacts"
        ? hasLostBattle
          ? POST_DEFEAT_TAIL_1
          : STAGE1_TAIL_DIALOGUE
        : hasLostBattle
          ? POST_DEFEAT_TAIL_2
          : STAGE2_TAIL_DIALOGUE;
    const nextStage = location === "contacts" ? "portfolio" : "quality";

    runTypewriter(
      line,
      () => {
        setActionState("shattering");
        playUndertaleBlip(680);
        const moveStageTimer = setTimeout(() => {
          setStage(nextStage);
        }, 880);
        timersRef.current.push(moveStageTimer);
      },
      1150
    );
  };

  const showUndertaleDialogue =
    actionState === "dialogue" ||
    actionState === "hover_warning" ||
    actionState === "memory_greeting" ||
    (actionState === "petted" && typedText.length > 0);

  const isSleeping = location === "quality" && !isAwakeOnQuality;

  // Smooth sine-based paw offsets when walking in Stage 2
  const leftPawWalkY = isWalking ? Math.min(0, Math.sin(walkPhase) * 2.2) : 0;
  const rightPawWalkY = isWalking
    ? Math.min(0, Math.sin(walkPhase + Math.PI) * 2.2)
    : 0;
  const walkHeadBobY = isWalking
    ? Math.abs(Math.sin(walkPhase)) * 0.7
    : 0;

  return (
    <div
      ref={inViewRef}
      onMouseEnter={handleMouseEnterCat}
      className={`relative select-none outline-none focus:outline-none z-40 flex flex-col ${
        location === "contacts"
          ? "items-end"
          : location === "portfolio"
            ? "items-start"
            : "items-center"
      }`}
    >
      {/* =================================================================
          UNDERTALE-STYLE DIALOGUE BOX (Only shown when she speaks)
         ================================================================= */}
      <AnimatePresence>
        {showUndertaleDialogue && (
          <motion.div
            key="undertale-dialogue"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.14 } }}
            className={`${
              location === "quality"
                ? "absolute bottom-full mb-2 left-1/2 -translate-x-1/2"
                : "mb-2.5"
            } w-[290px] sm:w-[375px] bg-black border-[3px] border-white p-3 sm:p-3.5 shadow-[0_12px_35px_rgba(0,0,0,0.92)] text-left z-50`}
            style={{
              fontFamily: "'Courier New', Courier, monospace",
              imageRendering: "pixelated",
            }}
          >
            <div className="flex items-start gap-3">
              {/* Expressive Pixel Portrait of The Cat of Fates in Dialogue Box */}
              <div className="size-11 shrink-0 border-2 border-white bg-[#090910] flex items-center justify-center p-1">
                <svg
                  viewBox="0 0 16 16"
                  shapeRendering="crispEdges"
                  className="size-9"
                >
                  <rect
                    x={dialogueMood === "furious" ? "2" : "3"}
                    y="2"
                    width="2"
                    height="3"
                    fill="#0B0B12"
                  />
                  <rect
                    x={dialogueMood === "furious" ? "12" : "11"}
                    y="2"
                    width="2"
                    height="3"
                    fill="#0B0B12"
                  />
                  <rect x="4" y="3" width="1" height="2" fill="#D47A92" />
                  <rect x="11" y="3" width="1" height="2" fill="#D47A92" />
                  <rect x="3" y="5" width="10" height="8" fill="#0B0B12" />

                  {dialogueMood === "deadpan" ? (
                    <>
                      {/* Half-lidded smug/unimpressed eyes */}
                      <rect x="4" y="7" width="3" height="1" fill="#1C2840" />
                      <rect x="9" y="7" width="3" height="1" fill="#1C2840" />
                      <rect x="4" y="8" width="3" height="2" fill="#5B9BD5" />
                      <rect x="5" y="8" width="1" height="2" fill="#E6F4FF" />
                      <rect x="9" y="8" width="3" height="2" fill="#5B9BD5" />
                      <rect x="10" y="8" width="1" height="2" fill="#E6F4FF" />
                    </>
                  ) : dialogueMood === "affectionate" ||
                    dialogueMood === "wise" ? (
                    <>
                      {/* Warm, knowing steel-blue eyes */}
                      <rect x="4" y="7" width="3" height="3" fill="#4682B4" />
                      <rect x="4" y="7" width="1" height="1" fill="#FFFFFF" />
                      <rect x="5" y="9" width="2" height="1" fill="#8CC4F8" />
                      <rect x="9" y="7" width="3" height="3" fill="#4682B4" />
                      <rect x="9" y="7" width="1" height="1" fill="#FFFFFF" />
                      <rect x="10" y="9" width="2" height="1" fill="#8CC4F8" />
                    </>
                  ) : (
                    <>
                      {/* Piercing narrowed slit eyes + angry brow */}
                      <rect x="4" y="6" width="2" height="1" fill="#1C2840" />
                      <rect x="10" y="6" width="2" height="1" fill="#1C2840" />
                      <rect x="4" y="7" width="3" height="2" fill="#5B9BD5" />
                      <rect x="5" y="7" width="1" height="2" fill="#FFFFFF" />
                      <rect x="9" y="7" width="3" height="2" fill="#5B9BD5" />
                      <rect x="10" y="7" width="1" height="2" fill="#FFFFFF" />
                    </>
                  )}
                  <rect x="7" y="10" width="2" height="1" fill="#E5989B" />
                </svg>
              </div>

              <div className="space-y-0.5">
                <span className="block text-[10px] uppercase tracking-widest text-[#8AB8E6]">
                  The Cat of Fates
                </span>
                <p className="text-xs sm:text-sm font-bold leading-snug text-white tracking-wide">
                  <span className="text-[#5B9BD5] mr-1.5">*</span>
                  &ldquo;{typedText}&rdquo;
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =================================================================
          THE CAT OF FATES PIXEL SPRITE (SOLID OPACITY — NEVER FADES IN/OUT)
         ================================================================= */}
      <div
        className={`relative flex items-end justify-center ${
          location === "quality"
            ? "h-[56px] w-[86px]"
            : "h-[74px] w-[104px]"
        }`}
        style={{
          transform:
            location === "portfolio"
              ? `translate3d(${walkX}px, 0, 0)`
              : undefined,
        }}
      >
        {/* SHATTERING BLUE CRYSTALS (Kakera) */}
        <AnimatePresence>
          {actionState === "shattering" && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              {KAKERA_SHARDS.map((shard) => (
                <motion.div
                  key={shard.id}
                  initial={{
                    x: 0,
                    y: 10,
                    scale: 0.4,
                    rotate: 0,
                    opacity: 1,
                  }}
                  animate={{
                    x: shard.dx,
                    y: shard.dy,
                    scale: [0.5, shard.scale, 0.2],
                    rotate: shard.rot,
                    opacity: [1, 1, 0],
                  }}
                  transition={{
                    duration: 0.85,
                    delay: shard.delay,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="absolute w-4 sm:w-5"
                >
                  <BlueCrystalFragmentSVG className="w-full h-auto drop-shadow-[0_0_8px_rgba(90,150,255,0.85)]" />
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* CAT SPRITE — Permanent 100% Opacity while present, never fades in/out */}
        {actionState !== "shattering" && (
          <div className="relative w-full h-full outline-none focus:outline-none">
            {/* Floating pixel Zzz when sleeping on "Quality" */}
            {isSleeping && (
              <motion.div
                animate={{
                  y: [0, -10],
                  x: [0, 4],
                  opacity: [0, 0.9, 0],
                }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
                className="pointer-events-none absolute -top-3 right-1 font-mono text-[10px] font-bold text-[#8CC4F8]"
              >
                zZ
              </motion.div>
            )}

            <svg
              viewBox="0 0 36 28"
              shapeRendering="crispEdges"
              className="w-full h-full overflow-visible drop-shadow-[0_5px_10px_rgba(0,0,0,0.6)] outline-none"
              style={{
                transform:
                  location === "portfolio" && isWalking && walkDir === -1
                    ? "scaleX(-1)"
                    : undefined,
              }}
            >
              {/* =======================================================
                  FLUID TAIL & STEEL BLUE RIBBON (Natural Feline Tail Sway)
                 ======================================================= */}
              <motion.g
                onClick={handlePullTail}
                className="cursor-pointer outline-none focus:outline-none"
                style={{ transformOrigin: "11px 23px" }}
                animate={
                  actionState === "dialogue" && dialogueMood === "furious"
                    ? {
                        rotate: [-14, 18, -16, 14, -8, 12, 0],
                        y: [0, -1, 0],
                      }
                    : {
                        rotate: isSleeping
                          ? [0, 5, 1, -3, 0]
                          : [0, 12, 3, -7, 14, 2, -5, 0],
                        y: isSleeping ? [0, -0.3, 0] : [0, -0.9, 0.2, -0.7, 0],
                      }
                }
                transition={{
                  duration:
                    actionState === "dialogue" && dialogueMood === "furious"
                      ? 0.55
                      : isSleeping
                        ? 4.0
                        : 2.9,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <rect
                  x="0"
                  y="12"
                  width="13"
                  height="15"
                  fill="transparent"
                />

                <rect x="3" y="17" width="3" height="2" fill="#E8EEFF" />
                <rect x="4" y="18" width="2" height="5" fill="#0B0C14" />
                <rect x="5" y="22" width="5" height="3" fill="#0B0C14" />
                <rect x="6" y="23" width="8" height="2" fill="#1C2338" />
                <rect x="5" y="25" width="10" height="1" fill="#07080E" />

                {/* STEEL BLUE RIBBON BOW TIED TO HER TAIL */}
                <motion.g
                  style={{ transformOrigin: "4px 17px" }}
                  animate={{
                    rotate: isSleeping ? [0, 3, 0] : [0, -6, 5, -4, 0],
                  }}
                  transition={{
                    duration: 2.1,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <rect x="1" y="16" width="3" height="3" fill="#4682B4" />
                  <rect x="1" y="16" width="2" height="1" fill="#8AB8E6" />
                  <rect x="5" y="15" width="3" height="3" fill="#4682B4" />
                  <rect x="6" y="15" width="2" height="1" fill="#8AB8E6" />
                  <rect x="4" y="16" width="2" height="2" fill="#B5D8FF" />
                  <rect x="2" y="19" width="2" height="3" fill="#36648B" />
                  <rect x="5" y="18" width="2" height="3" fill="#5B9BD5" />
                </motion.g>
              </motion.g>

              {/* =======================================================
                  CAT BODY, HEAD, EXPRESSIVE STEEL-BLUE EYES & PAWS
                 ======================================================= */}
              <g
                onClick={handlePetOrWake}
                className="cursor-pointer outline-none focus:outline-none"
              >
                <rect
                  x="12"
                  y="1"
                  width="22"
                  height="26"
                  fill="transparent"
                />

                {/* Torso with Fluid Breathing Rise/Fall */}
                <motion.g
                  animate={{
                    y: isSleeping ? [0, -0.6, 0] : [0, -0.45, 0],
                  }}
                  transition={{
                    duration: isSleeping ? 3.0 : 2.3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <rect x="11" y="15" width="2" height="2" fill="#FFFFFF" />
                  <rect x="10" y="17" width="1" height="6" fill="#FFFFFF" />
                  <rect x="25" y="15" width="1" height="9" fill="#FFFFFF" />
                  <rect x="13" y="14" width="12" height="10" fill="#0B0C14" />
                  <rect x="11" y="16" width="13" height="8" fill="#0B0C14" />
                  <rect x="14" y="17" width="5" height="1" fill="#232B4A" />
                  <rect x="18" y="18" width="1" height="6" fill="#232B4A" />
                  <rect x="21" y="18" width="1" height="6" fill="#232B4A" />
                </motion.g>

                {/* Head Group */}
                <motion.g
                  animate={{
                    y: isSleeping
                      ? 1.6
                      : actionState === "petted"
                        ? 0.8
                        : lookingAtPaws && actionState === "idle" && !isWalking
                          ? 1.3
                          : walkHeadBobY,
                    x:
                      lookingAtPaws && actionState === "idle" && !isWalking
                        ? 0.6
                        : 0,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 180,
                    damping: 18,
                  }}
                >
                  <rect x="15" y="2" width="3" height="1" fill="#FFFFFF" />
                  <rect x="14" y="3" width="1" height="4" fill="#FFFFFF" />
                  <rect x="18" y="3" width="1" height="2" fill="#FFFFFF" />
                  <rect x="19" y="4" width="5" height="1" fill="#FFFFFF" />
                  <rect x="24" y="2" width="3" height="1" fill="#FFFFFF" />
                  <rect x="27" y="3" width="1" height="4" fill="#FFFFFF" />
                  <rect x="28" y="7" width="1" height="6" fill="#FFFFFF" />
                  <rect x="27" y="13" width="1" height="2" fill="#FFFFFF" />
                  <rect x="14" y="12" width="1" height="2" fill="#FFFFFF" />

                  {/* Left Pointed Ear (with natural ear twitch!) */}
                  <g
                    style={{
                      transform: earTwitch ? "translateY(-0.6px)" : undefined,
                      transition: "transform 120ms ease-out",
                    }}
                  >
                    <rect x="15" y="3" width="3" height="4" fill="#0B0C14" />
                    <rect x="16" y="4" width="2" height="3" fill="#E08A9C" />
                  </g>

                  {/* Right Pointed Ear */}
                  <rect x="24" y="3" width="3" height="4" fill="#0B0C14" />
                  <rect x="25" y="4" width="2" height="3" fill="#E08A9C" />

                  {/* Black Cat Head */}
                  <rect x="15" y="5" width="12" height="9" fill="#0B0C14" />
                  <rect x="14" y="7" width="14" height="6" fill="#0B0C14" />

                  {/* =====================================================
                      EXPRESSIVE STEEL-BLUE FACIAL EXPRESSIONS
                     ===================================================== */}
                  {isSleeping || blink ? (
                    <>
                      <rect x="17" y="9" width="3" height="1" fill="#6BA4E8" />
                      <rect x="23" y="9" width="3" height="1" fill="#6BA4E8" />
                    </>
                  ) : actionState === "petted" ? (
                    <>
                      {/* Happy Purring Arched Eyes (^ ^) + Rosy Cheek Glow */}
                      <rect x="17" y="8" width="1" height="1" fill="#8CC4F8" />
                      <rect x="18" y="7" width="1" height="1" fill="#BCE3FF" />
                      <rect x="19" y="8" width="1" height="1" fill="#8CC4F8" />
                      <rect x="23" y="8" width="1" height="1" fill="#8CC4F8" />
                      <rect x="24" y="7" width="1" height="1" fill="#BCE3FF" />
                      <rect x="25" y="8" width="1" height="1" fill="#8CC4F8" />
                      <rect
                        x="15"
                        y="10"
                        width="2"
                        height="1"
                        fill="#E5989B"
                        fillOpacity="0.65"
                      />
                      <rect
                        x="26"
                        y="10"
                        width="2"
                        height="1"
                        fill="#E5989B"
                        fillOpacity="0.65"
                      />
                    </>
                  ) : actionState === "hover_warning" ||
                    (actionState === "memory_greeting" &&
                      dialogueMood === "deadpan") ? (
                    <>
                      {/* Smug / Unimpressed Half-Lidded Glare */}
                      <rect x="17" y="8" width="3" height="1" fill="#232B4A" />
                      <rect x="23" y="8" width="3" height="1" fill="#232B4A" />
                      <rect x="17" y="9" width="3" height="2" fill="#4682B4" />
                      <rect x="18" y="9" width="1" height="2" fill="#E6F4FF" />
                      <rect x="23" y="9" width="3" height="2" fill="#4682B4" />
                      <rect x="24" y="9" width="1" height="2" fill="#E6F4FF" />
                    </>
                  ) : actionState === "dialogue" &&
                    dialogueMood === "furious" ? (
                    <>
                      {/* Furious Narrowed Slit Eyes + Scowling Brow */}
                      <rect x="17" y="7" width="2" height="1" fill="#232B4A" />
                      <rect x="24" y="7" width="2" height="1" fill="#232B4A" />
                      <rect x="17" y="8" width="3" height="2" fill="#5B9BD5" />
                      <rect x="18" y="8" width="1" height="2" fill="#FFFFFF" />
                      <rect x="23" y="8" width="3" height="2" fill="#5B9BD5" />
                      <rect x="24" y="8" width="1" height="2" fill="#FFFFFF" />
                    </>
                  ) : lookingAtPaws && !isWalking ? (
                    <>
                      {/* Curious Downward Gaze Looking at Her Paws */}
                      <rect x="17" y="8" width="3" height="1" fill="#2A365C" />
                      <rect x="17" y="9" width="3" height="2" fill="#4682B4" />
                      <rect x="18" y="10" width="2" height="1" fill="#BCE3FF" />
                      <rect x="19" y="9" width="1" height="1" fill="#FFFFFF" />
                      <rect x="23" y="8" width="3" height="1" fill="#2A365C" />
                      <rect x="23" y="9" width="3" height="2" fill="#4682B4" />
                      <rect x="24" y="10" width="2" height="1" fill="#BCE3FF" />
                      <rect x="25" y="9" width="1" height="1" fill="#FFFFFF" />
                    </>
                  ) : (
                    <>
                      {/* Expressive Luminous Steel-Blue Cat Eyes */}
                      <rect x="17" y="8" width="3" height="3" fill="#4682B4" />
                      <rect x="18" y="8" width="2" height="2" fill="#182238" />
                      <rect x="17" y="8" width="1" height="1" fill="#FFFFFF" />
                      <rect x="17" y="10" width="3" height="1" fill="#8CC4F8" />
                      <rect x="23" y="8" width="3" height="3" fill="#4682B4" />
                      <rect x="24" y="8" width="2" height="2" fill="#182238" />
                      <rect x="23" y="8" width="1" height="1" fill="#FFFFFF" />
                      <rect x="23" y="10" width="3" height="1" fill="#8CC4F8" />
                    </>
                  )}

                  {/* Tiny Pink Pixel Nose */}
                  <rect x="21" y="10" width="2" height="1" fill="#E5989B" />
                </motion.g>

                {/* Left Front Paw */}
                <g
                  style={{
                    transform: `translateY(${leftPawWalkY}px)`,
                  }}
                >
                  <rect x="19" y="24" width="3" height="2" fill="#0B0C14" />
                  <rect x="19" y="25" width="3" height="1" fill="#FFFFFF" />
                </g>

                {/* Right Front Paw */}
                <motion.g
                  animate={
                    actionState === "petted"
                      ? { y: [0, 3.2, -0.5, 3.2, -0.5, 3.2, 0], x: 0 }
                      : isWalking
                        ? { y: rightPawWalkY, x: 0 }
                        : lookingAtPaws && !isSleeping
                          ? { y: [-0.2, -2.4, -1.6, -2.4, 0], x: -0.8 }
                          : { y: 0, x: 0 }
                  }
                  transition={{
                    duration:
                      actionState === "petted"
                        ? 1.05
                        : lookingAtPaws
                          ? 1.6
                          : 0.2,
                    ease: "easeInOut",
                  }}
                >
                  <rect x="23" y="23" width="3" height="3" fill="#0B0C14" />
                  <rect x="23" y="25" width="3" height="1" fill="#5B9BD5" />
                  <rect x="26" y="24" width="1" height="2" fill="#FFFFFF" />
                </motion.g>
              </g>

              {/* Subtle Paw-Tap Sparkles on the Contact Box Ledge when Petted */}
              {actionState === "petted" && (
                <g>
                  <rect x="21" y="26" width="2" height="1" fill="#8AB8E6" />
                  <rect x="27" y="26" width="2" height="1" fill="#8AB8E6" />
                  <rect x="24" y="27" width="2" height="1" fill="#FFFFFF" />
                </g>
              )}
            </svg>
          </div>
        )}
      </div>
    </div>
  );
};

export default BernkastelCat;
