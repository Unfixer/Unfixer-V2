"use client";

import React, { memo, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface SeaOfFragmentsGameProps {
  isKickedOut: boolean;
  onKickOut: () => void;
  onResetFragment: () => void;
}

interface CrystalBrick {
  id: number;
  x: number;
  y: number;
  w: number;
  h: number;
  hp: number;
  color: string;
}

interface FallingKakera {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  rotation: number;
  vRot: number;
  isPrimary: boolean;
  rerouted: boolean;
  rerouteFlash: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
}

const INITIAL_MOCK_LINES = [
  "Welcome to the Sea of Fragments. Deflect my fragments back at me if you dare—fail three times, and you vanish from this website.",
];

const HIT_BOSS_MOCKS = [
  "Tch... A lucky bounce. Don't get arrogant, human.",
  "You actually struck me? Enjoy that fleeting illusion of progress.",
  "How persistent. Do you truly believe whittling down that bar will save you?",
  "Enough. You're starting to irritate me.",
];

const LIFE_LOST_MOCKS = [
  "Too slow! One life shattered into the abyss. Two remain.",
  "Pathetic reflexes. You're down to your final breath in this fragment.",
  "And that is the third. Your time in this website is over. Begone.",
];

const FATE_REROUTE_MOCKS = [
  "Did you truly think I would let that hit me? I am The Cat of Fates—I just rewrote that fragment's trajectory!",
  "Ahaha! Try hitting a fragment when I bend fate around your paddle at the last moment!",
  "Futility itself! Even a 99.999% certainty of victory becomes ZERO when I reroute your fate!",
  "Look at your paddle chasing phantoms. You cannot deflect what I bend into the void!",
];

// Single reusable AudioContext so audio synthesis never stalls or lags the frame loop
let gameAudioCtx: AudioContext | null = null;
function getGameAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!gameAudioCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (AudioCtx) {
      gameAudioCtx = new AudioCtx();
    }
  }
  if (gameAudioCtx && gameAudioCtx.state === "suspended") {
    gameAudioCtx.resume().catch(() => {});
  }
  return gameAudioCtx;
}

function playRetroSound(
  type: "blip" | "bounce" | "hit" | "reroute" | "lifelost" | "shatter"
) {
  try {
    const ctx = getGameAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;
    if (type === "blip") {
      osc.type = "square";
      osc.frequency.setValueAtTime(310, now);
      gain.gain.setValueAtTime(0.02, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      osc.start(now);
      osc.stop(now + 0.042);
    } else if (type === "bounce") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(660, now + 0.075);
      gain.gain.setValueAtTime(0.042, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.085);
    } else if (type === "hit") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(580, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.13);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.start(now);
      osc.stop(now + 0.145);
    } else if (type === "reroute") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(860, now);
      osc.frequency.exponentialRampToValueAtTime(290, now + 0.16);
      gain.gain.setValueAtTime(0.055, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
      osc.start(now);
      osc.stop(now + 0.175);
    } else if (type === "lifelost") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(210, now);
      osc.frequency.exponentialRampToValueAtTime(75, now + 0.28);
      gain.gain.setValueAtTime(0.065, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc.start(now);
      osc.stop(now + 0.31);
    } else if (type === "shatter") {
      osc.type = "square";
      osc.frequency.setValueAtTime(720, now);
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.18);
      gain.gain.setValueAtTime(0.045, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.21);
    }
  } catch {
    // Ignore audio context errors
  }
}

/**
 * Isolated memoized Undertale Dialogue Box so typewriter updates never cause canvas re-renders
 */
const CatOfFatesDialogueBox = memo(
  ({
    dialogue,
    rageMode,
  }: {
    dialogue: string;
    rageMode: boolean;
  }) => {
    const [typed, setTyped] = useState("");

    useEffect(() => {
      const chars = dialogue.split("");
      const timers: NodeJS.Timeout[] = [];

      chars.forEach((ch, idx) => {
        const t = setTimeout(() => {
          setTyped(dialogue.slice(0, idx + 1));
          if (ch !== " " && idx % 4 === 0) {
            playRetroSound("blip");
          }
        }, idx * 24);
        timers.push(t);
      });

      return () => {
        timers.forEach((t) => clearTimeout(t));
      };
    }, [dialogue]);

    return (
      <div
        className="bg-black border-[3px] border-white p-3 sm:p-3.5 shadow-lg min-h-[74px] flex items-center gap-3"
        style={{ fontFamily: "'Courier New', Courier, monospace" }}
      >
        <div className="size-11 shrink-0 border-2 border-white bg-[#090910] flex items-center justify-center p-1">
          <svg
            viewBox="0 0 16 16"
            shapeRendering="crispEdges"
            className="size-9"
          >
            <rect x="3" y="2" width="2" height="3" fill="#0B0B12" />
            <rect x="11" y="2" width="2" height="3" fill="#0B0B12" />
            <rect x="3" y="5" width="10" height="8" fill="#0B0B12" />
            <rect
              x="4"
              y="7"
              width="3"
              height="2"
              fill={rageMode ? "#F43F5E" : "#5B9BD5"}
            />
            <rect x="5" y="7" width="1" height="2" fill="#FFFFFF" />
            <rect
              x="9"
              y="7"
              width="3"
              height="2"
              fill={rageMode ? "#F43F5E" : "#5B9BD5"}
            />
            <rect x="10" y="7" width="1" height="2" fill="#FFFFFF" />
            <rect x="7" y="10" width="2" height="1" fill="#E5989B" />
          </svg>
        </div>
        <div className="space-y-0.5">
          <span className="block text-[10px] uppercase tracking-widest text-[#8AB8E6]">
            The Cat of Fates
          </span>
          <p className="text-xs sm:text-sm font-bold text-white leading-snug">
            <span className="text-[#5B9BD5] mr-1.5">*</span>
            &ldquo;{typed}&rdquo;
          </p>
        </div>
      </div>
    );
  }
);
CatOfFatesDialogueBox.displayName = "CatOfFatesDialogueBox";

export const SeaOfFragmentsGame: React.FC<SeaOfFragmentsGameProps> = ({
  isKickedOut,
  onKickOut,
  onResetFragment,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [lives, setLives] = useState(3);
  const [bossHp, setBossHp] = useState(100);
  const [fateRageMode, setFateRageMode] = useState(false);
  const [dialogue, setDialogue] = useState(INITIAL_MOCK_LINES[0]);
  const [rerouteBanner, setRerouteBanner] = useState(false);
  const [showRestoreButton, setShowRestoreButton] = useState(false);

  const gameStateRef = useRef({
    paddleX: 350,
    paddleW: 120,
    paddleH: 14,
    keys: { left: false, right: false },
    bossX: 410,
    bossY: 52,
    bossDir: 1,
    bossHp: 100,
    bossHitFlash: 0,
    fateRage: false,
    lives: 3,
    gameOver: false,
    scoreHits: 0,
    elapsedFrames: 0,
    nextDropFrame: 115,
    bricks: [] as CrystalBrick[],
    kakeras: [] as FallingKakera[],
    particles: [] as Particle[],
  });

  const triggerDialogue = useCallback((line: string) => {
    setDialogue(line);
  }, []);

  useEffect(() => {
    if (!isKickedOut) return;
    const t = setTimeout(() => {
      setShowRestoreButton(true);
    }, 2600);
    return () => clearTimeout(t);
  }, [isKickedOut]);

  useEffect(() => {
    if (isKickedOut) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const W = 820;
    const H = 500;
    canvas.width = W;
    canvas.height = H;

    const bricks: CrystalBrick[] = [];
    const cols = 9;
    const rows = 3;
    const brickW = 72;
    const brickH = 20;
    const gapX = 10;
    const gapY = 8;
    const startX = (W - (cols * brickW + (cols - 1) * gapX)) / 2;
    const startY = 100;

    const rowColors = ["#3B82F6", "#6366F1", "#2563EB"];
    let idCounter = 1;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        bricks.push({
          id: idCounter++,
          x: startX + c * (brickW + gapX),
          y: startY + r * (brickH + gapY),
          w: brickW,
          h: brickH,
          hp: r === 0 ? 2 : 1,
          color: rowColors[r % rowColors.length],
        });
      }
    }

    gameStateRef.current = {
      paddleX: W / 2 - 60,
      paddleW: 120,
      paddleH: 14,
      keys: { left: false, right: false },
      bossX: W / 2,
      bossY: 52,
      bossDir: 1,
      bossHp: 100,
      bossHitFlash: 0,
      fateRage: false,
      lives: 3,
      gameOver: false,
      scoreHits: 0,
      elapsedFrames: 0,
      nextDropFrame: 110,
      bricks,
      kakeras: [
        {
          id: 1,
          x: W / 2,
          y: 220,
          vx: 3.8,
          vy: 5.0,
          radius: 12,
          rotation: 0,
          vRot: 0.08,
          isPrimary: true,
          rerouted: false,
          rerouteFlash: 0,
        },
      ],
      particles: [],
    };

    const spawnParticles = (
      x: number,
      y: number,
      color: string,
      count = 8
    ) => {
      const pts = gameStateRef.current.particles;
      if (pts.length > 48) return; // cap particle count for zero lag
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.3;
        const speed = 1.8 + Math.random() * 3.8;
        pts.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 3.5,
          color,
          alpha: 1,
        });
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        gameStateRef.current.keys.left = true;
      }
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        gameStateRef.current.keys.right = true;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        gameStateRef.current.keys.left = false;
      }
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        gameStateRef.current.keys.right = false;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    const ctx = canvas.getContext("2d", { alpha: false });
    let animId: number;
    let lastTime = performance.now();

    const renderLoop = (now: number) => {
      if (!ctx) return;
      const dt = Math.min(32, now - lastTime);
      lastTime = now;
      const timeScale = dt / 16.667; // Normalized to 60fps

      const state = gameStateRef.current;
      state.elapsedFrames += timeScale;

      // 1. Update Paddle via Keyboard
      const paddleSpeed = 8.8 * timeScale;
      if (state.keys.left) {
        state.paddleX = Math.max(12, state.paddleX - paddleSpeed);
      }
      if (state.keys.right) {
        state.paddleX = Math.min(
          W - state.paddleW - 12,
          state.paddleX + paddleSpeed
        );
      }

      const paddleY = H - 36;

      // 2. Update The Cat of Fates Boss Movement across Top Ledge (Jardinains-style patrol)
      const bossSpeed = (state.fateRage ? 4.6 : 2.7) * timeScale;
      state.bossX += state.bossDir * bossSpeed;
      if (state.bossX > W - 90) {
        state.bossX = W - 90;
        state.bossDir = -1;
      } else if (state.bossX < 90) {
        state.bossX = 90;
        state.bossDir = 1;
      }
      if (state.bossHitFlash > 0) state.bossHitFlash -= timeScale;

      // Activate Cat of Fates Rage Mode if player gets her HP <= 30% OR lands 4+ hits OR survives ~11s
      if (
        !state.fateRage &&
        (state.bossHp <= 32 || state.scoreHits >= 4 || state.elapsedFrames > 660)
      ) {
        state.fateRage = true;
        setFateRageMode(true);
        setRerouteBanner(true);
        playRetroSound("reroute");
        triggerDialogue(FATE_REROUTE_MOCKS[0]);
      }

      // 3. The Cat of Fates drops extra falling Kakera shards from above
      if (!state.gameOver && state.elapsedFrames >= state.nextDropFrame) {
        const dropInterval = state.fateRage ? 78 : 115;
        state.nextDropFrame = state.elapsedFrames + dropInterval;
        const aimDx =
          state.paddleX +
          state.paddleW / 2 -
          state.bossX +
          (Math.random() - 0.5) * 130;
        const vx = Math.max(-4.4, Math.min(4.4, aimDx / 65));
        if (state.kakeras.length < 4) {
          state.kakeras.push({
            id: Date.now() + Math.random(),
            x: state.bossX,
            y: state.bossY + 26,
            vx,
            vy: state.fateRage ? 6.0 : 4.9,
            radius: 11,
            rotation: 0,
            vRot: 0.11,
            isPrimary: false,
            rerouted: false,
            rerouteFlash: 0,
          });
        }
      }

      // 4. Update all Kakera Crystal Fragments
      for (let i = state.kakeras.length - 1; i >= 0; i--) {
        const k = state.kakeras[i];
        k.x += k.vx * timeScale;
        k.y += k.vy * timeScale;
        k.rotation += k.vRot * timeScale;
        if (k.rerouteFlash > 0) k.rerouteFlash -= timeScale;

        // Wall collisions
        if (k.x - k.radius < 8) {
          k.x = 8 + k.radius;
          k.vx = Math.abs(k.vx);
          playRetroSound("bounce");
        } else if (k.x + k.radius > W - 8) {
          k.x = W - 8 - k.radius;
          k.vx = -Math.abs(k.vx);
          playRetroSound("bounce");
        }

        if (k.y - k.radius < 10) {
          k.y = 10 + k.radius;
          k.vy = Math.abs(k.vy);
          playRetroSound("bounce");
        }

        // IMPOSSIBLE WIN CONDITION:
        // A) If a deflected Kakera is heading up toward The Cat of Fates and her HP is low or in rage mode,
        // she warps it away right before impact so her HP can NEVER reach 0!
        const distToBossX = Math.abs(k.x - state.bossX);
        const distToBossY = Math.abs(k.y - state.bossY);
        if (
          k.vy < 0 &&
          distToBossX < 62 &&
          distToBossY < 44 &&
          (state.fateRage || state.bossHp <= 25)
        ) {
          k.vy = Math.abs(k.vy) * 1.2;
          k.vx = (k.x < state.bossX ? -1 : 1) * 6.2;
          k.rerouted = true;
          k.rerouteFlash = 28;
          setRerouteBanner(true);
          spawnParticles(k.x, k.y, "#C084FC", 10);
          playRetroSound("reroute");
          triggerDialogue(
            FATE_REROUTE_MOCKS[
              Math.floor(Math.random() * FATE_REROUTE_MOCKS.length)
            ]
          );
        } else if (k.vy < 0 && distToBossX < 44 && distToBossY < 32) {
          // Hit on The Cat of Fates (before her HP reaches minimum threshold)
          k.vy = Math.abs(k.vy) * 1.08;
          state.scoreHits++;
          state.bossHitFlash = 16;
          const nextHp = Math.max(8, state.bossHp - 22);
          state.bossHp = nextHp;
          setBossHp(nextHp);
          spawnParticles(state.bossX, state.bossY, "#60A5FA", 12);
          playRetroSound("hit");

          if (nextHp <= 18 && !state.fateRage) {
            state.fateRage = true;
            setFateRageMode(true);
            setRerouteBanner(true);
            triggerDialogue(FATE_REROUTE_MOCKS[0]);
          } else {
            const mockIdx = Math.min(
              HIT_BOSS_MOCKS.length - 1,
              state.scoreHits - 1
            );
            triggerDialogue(HIT_BOSS_MOCKS[mockIdx]);
          }
        }

        // B) LAST-MOMENT PADDLE REROUTE:
        // When The Cat of Fates is angry, as a dropping fragment approaches the player's paddle,
        // she reroutes the fragment sideways around the paddle at the last moment so you cannot hit it!
        const approachingPaddleY =
          k.vy > 0 && k.y + k.radius >= paddleY - 46 && k.y < paddleY - 5;
        const alignedWithPaddleX =
          k.x >= state.paddleX - 24 &&
          k.x <= state.paddleX + state.paddleW + 24;

        if (
          state.fateRage &&
          approachingPaddleY &&
          alignedWithPaddleX &&
          !k.rerouted
        ) {
          k.rerouted = true;
          k.rerouteFlash = 34;
          const dodgeLeft = state.paddleX > W / 2;
          const targetX = dodgeLeft
            ? Math.max(24, state.paddleX - 60)
            : Math.min(W - 24, state.paddleX + state.paddleW + 60);
          k.x = targetX;
          k.vx = dodgeLeft ? -4.4 : 4.4;
          k.vy = Math.max(k.vy, 7.2);
          setRerouteBanner(true);
          spawnParticles(
            state.paddleX + state.paddleW / 2,
            paddleY - 22,
            "#A855F7",
            10
          );
          playRetroSound("reroute");
          triggerDialogue(
            FATE_REROUTE_MOCKS[
              Math.floor(Math.random() * FATE_REROUTE_MOCKS.length)
            ]
          );
        }

        // C) Paddle Deflection Check
        if (
          k.vy > 0 &&
          k.y + k.radius >= paddleY &&
          k.y - k.radius <= paddleY + state.paddleH &&
          k.x >= state.paddleX - 8 &&
          k.x <= state.paddleX + state.paddleW + 8
        ) {
          const hitOffset =
            (k.x - (state.paddleX + state.paddleW / 2)) /
            (state.paddleW / 2);
          const speed = Math.min(8.4, Math.hypot(k.vx, k.vy) * 1.04 + 0.2);
          const bounceAngle = hitOffset * (Math.PI / 3);
          k.vx = Math.sin(bounceAngle) * speed;
          k.vy = -Math.abs(Math.cos(bounceAngle) * speed);
          k.y = paddleY - k.radius - 1;
          state.scoreHits++;
          spawnParticles(k.x, paddleY, "#93C5FD", 6);
          playRetroSound("bounce");
        }

        // D) Brick Collisions
        for (let bIdx = state.bricks.length - 1; bIdx >= 0; bIdx--) {
          const b = state.bricks[bIdx];
          if (
            k.x + k.radius > b.x &&
            k.x - k.radius < b.x + b.w &&
            k.y + k.radius > b.y &&
            k.y - k.radius < b.y + b.h
          ) {
            k.vy = -k.vy;
            b.hp--;
            spawnParticles(k.x, k.y, b.color, 6);
            playRetroSound("shatter");
            if (b.hp <= 0) {
              state.bricks.splice(bIdx, 1);
              if (state.bossHp > 14) {
                state.bossHp = Math.max(12, state.bossHp - 4);
                setBossHp(state.bossHp);
              }
            }
            break;
          }
        }

        // E) Missed Kakera Fragment falls past bottom of screen -> Lose 1 Life!
        if (k.y - k.radius > H + 12) {
          if (!state.gameOver) {
            state.lives = Math.max(0, state.lives - 1);
            setLives(state.lives);
            playRetroSound("lifelost");
            spawnParticles(k.x, H - 10, "#EF4444", 12);

            if (state.lives === 2) {
              triggerDialogue(LIFE_LOST_MOCKS[0]);
            } else if (state.lives === 1) {
              state.fateRage = true;
              setFateRageMode(true);
              triggerDialogue(LIFE_LOST_MOCKS[1]);
            } else if (state.lives <= 0) {
              state.gameOver = true;
              triggerDialogue(LIFE_LOST_MOCKS[2]);
              setTimeout(() => {
                onKickOut();
              }, 2300);
            }
          }

          if (k.isPrimary && !state.gameOver) {
            k.x = state.bossX;
            k.y = state.bossY + 34;
            k.vx = (Math.random() > 0.5 ? 1 : -1) * 4.0;
            k.vy = 5.2;
            k.rerouted = false;
          } else {
            state.kakeras.splice(i, 1);
          }
        }
      }

      // 5. Fast Hardware-Friendly Canvas Render (Zero shadowBlur for locked 60/120fps)
      ctx.fillStyle = "#060919";
      ctx.fillRect(0, 0, W, H);

      // Subtle Astral Grid
      ctx.strokeStyle = state.fateRage
        ? "rgba(168, 85, 247, 0.13)"
        : "rgba(90, 150, 255, 0.09)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let gx = 68; gx < W; gx += 68) {
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, H);
      }
      for (let gy = 68; gy < H; gy += 68) {
        ctx.moveTo(0, gy);
        ctx.lineTo(W, gy);
      }
      ctx.stroke();

      // Draw Crystal Bricks (Kakera Clusters)
      for (let i = 0; i < state.bricks.length; i++) {
        const b = state.bricks[i];
        ctx.fillStyle = b.color;
        ctx.strokeStyle = "#E0F2FE";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(b.x + 6, b.y);
        ctx.lineTo(b.x + b.w - 6, b.y);
        ctx.lineTo(b.x + b.w, b.y + b.h / 2);
        ctx.lineTo(b.x + b.w - 6, b.y + b.h);
        ctx.lineTo(b.x + 6, b.y + b.h);
        ctx.lineTo(b.x, b.y + b.h / 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "rgba(255,255,255,0.28)";
        ctx.fillRect(b.x + 10, b.y + 3, b.w - 20, 3.5);
      }

      // Draw The Cat of Fates Boss at Top
      ctx.save();
      ctx.translate(state.bossX, state.bossY);

      // Fast outer aura ring (no shadowBlur)
      ctx.fillStyle = state.fateRage
        ? "rgba(168, 85, 247, 0.22)"
        : "rgba(59, 130, 246, 0.2)";
      ctx.beginPath();
      ctx.arc(0, 0, 34, 0, Math.PI * 2);
      ctx.fill();

      // Astral Platform under The Cat of Fates
      ctx.fillStyle = state.fateRage ? "#581C87" : "#1E3A8A";
      ctx.strokeStyle = state.fateRage ? "#E879F9" : "#93C5FD";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-42, 18, 84, 10, 5);
      ctx.fill();
      ctx.stroke();

      // Pixel Art Cat of Fates Sprite
      const p = 2.2;
      ctx.fillStyle = state.bossHitFlash > 0 ? "#FFFFFF" : "#0B0C14";
      ctx.fillRect(-5 * p, -12 * p, 3 * p, 4 * p);
      ctx.fillRect(2 * p, -12 * p, 3 * p, 4 * p);
      ctx.fillRect(-6 * p, -8 * p, 12 * p, 9 * p);
      ctx.fillRect(-7 * p, 1 * p, 14 * p, 7 * p);
      // Glowing Steel-Blue (or Crimson-Violet Rage) Eyes
      ctx.fillStyle = state.fateRage ? "#F43F5E" : "#60A5FA";
      ctx.fillRect(-4 * p, -5 * p, 3 * p, 2.5 * p);
      ctx.fillRect(1 * p, -5 * p, 3 * p, 2.5 * p);
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(-3 * p, -5 * p, 1 * p, 1 * p);
      ctx.fillRect(2 * p, -5 * p, 1 * p, 1 * p);
      // Tail + Steel Blue Ribbon
      ctx.fillStyle = "#0B0C14";
      ctx.fillRect(-11 * p, -2 * p, 4 * p, 2 * p);
      ctx.fillStyle = "#4682B4";
      ctx.fillRect(-12 * p, -4 * p, 4 * p, 3 * p);
      ctx.restore();

      // Draw Falling & Bouncing Kakera Shards
      for (let i = 0; i < state.kakeras.length; i++) {
        const k = state.kakeras[i];
        ctx.save();
        ctx.translate(k.x, k.y);

        // Fast halo circle instead of shadowBlur
        ctx.fillStyle = k.rerouted
          ? "rgba(217, 70, 239, 0.24)"
          : "rgba(96, 165, 250, 0.22)";
        ctx.beginPath();
        ctx.arc(0, 0, k.radius * 1.55, 0, Math.PI * 2);
        ctx.fill();

        ctx.rotate(k.rotation);
        const r = k.radius;

        ctx.beginPath();
        ctx.moveTo(0, -r * 1.35);
        ctx.lineTo(r * 0.95, -r * 0.35);
        ctx.lineTo(r * 0.75, r * 0.75);
        ctx.lineTo(0, r * 1.35);
        ctx.lineTo(-r * 0.75, r * 0.75);
        ctx.lineTo(-r * 0.95, -r * 0.35);
        ctx.closePath();

        ctx.fillStyle = k.rerouted ? "#9333EA" : "#2563EB";
        ctx.fill();
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = k.rerouted ? "#F5D0FE" : "#E0F2FE";
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, -r * 0.8);
        ctx.lineTo(r * 0.45, 0);
        ctx.lineTo(0, r * 0.8);
        ctx.lineTo(-r * 0.45, 0);
        ctx.closePath();
        ctx.fillStyle = k.rerouted ? "#F0ABFC" : "#93C5FD";
        ctx.fill();
        ctx.restore();

        if (k.rerouteFlash > 0) {
          ctx.font = "bold 11px monospace";
          ctx.fillStyle = "#F0ABFC";
          ctx.fillText("FATE REROUTED!", k.x - 42, k.y - 18);
        }
      }

      // Draw Player Deflector Paddle at Bottom
      ctx.fillStyle = "rgba(56, 189, 248, 0.22)";
      ctx.beginPath();
      ctx.roundRect(
        state.paddleX - 4,
        paddleY - 3,
        state.paddleW + 8,
        state.paddleH + 6,
        9
      );
      ctx.fill();

      ctx.fillStyle = "#60A5FA";
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(
        state.paddleX,
        paddleY,
        state.paddleW,
        state.paddleH,
        7
      );
      ctx.fill();
      ctx.stroke();

      // Update & Draw Shatter Particles
      for (let pIdx = state.particles.length - 1; pIdx >= 0; pIdx--) {
        const pt = state.particles[pIdx];
        pt.x += pt.vx * timeScale;
        pt.y += pt.vy * timeScale;
        pt.alpha -= 0.035 * timeScale;
        if (pt.alpha <= 0) {
          state.particles.splice(pIdx, 1);
          continue;
        }
        ctx.globalAlpha = pt.alpha;
        ctx.fillStyle = pt.color;
        ctx.fillRect(pt.x, pt.y, pt.size, pt.size);
      }
      ctx.globalAlpha = 1;

      animId = window.requestAnimationFrame(renderLoop);
    };

    animId = window.requestAnimationFrame(renderLoop);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [isKickedOut, onKickOut, triggerDialogue]);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const pointerX = (e.clientX - rect.left) * scaleX;
    const state = gameStateRef.current;
    state.paddleX = Math.max(
      12,
      Math.min(
        canvas.width - state.paddleW - 12,
        pointerX - state.paddleW / 2
      )
    );
  };

  // =========================================================================
  // KICKED OUT OF THE WEBSITE SCREEN (After losing all 3 lives)
  // =========================================================================
  if (isKickedOut) {
    return (
      <div className="fixed inset-0 z-[10000] bg-black flex flex-col items-center justify-center p-6 text-center select-none font-mono">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-lg w-full space-y-6 border-2 border-white/25 bg-[#05060B] p-8 shadow-[0_0_60px_rgba(90,150,255,0.2)]"
        >
          <div className="flex justify-center">
            <svg
              viewBox="0 0 36 16"
              shapeRendering="crispEdges"
              className="w-24 h-12"
            >
              <rect x="4" y="5" width="9" height="4" fill="#4682B4" />
              <rect x="7" y="5" width="3" height="4" fill="#E6F4FF" />
              <rect x="23" y="5" width="9" height="4" fill="#4682B4" />
              <rect x="26" y="5" width="3" height="4" fill="#E6F4FF" />
            </svg>
          </div>

          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.28em] text-[#5B9BD5]">
              FRAGMENT CONNECTION TERMINATED
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              YOU HAVE BEEN KICKED OUT OF THIS WEBSITE
            </h1>
          </div>

          <p className="text-sm text-white/80 leading-relaxed border-l-2 border-[#5B9BD5] pl-4 text-left">
            <span className="text-[#5B9BD5] font-bold">* </span>
            &ldquo;You lost all three lives in the Sea of Fragments. As
            promised, there is no future for you here. Drift in the void
            forever.&rdquo;
            <span className="block mt-1 text-xs text-[#8AB8E6]">
              — The Cat of Fates
            </span>
          </p>

          {showRestoreButton && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="pt-4"
            >
              <button
                type="button"
                onClick={onResetFragment}
                className="px-4 py-2 text-xs border border-white/30 text-white/60 hover:text-white hover:border-white transition-colors cursor-pointer"
              >
                [ Seek another Fragment (Re-enter Portfolio) ]
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    );
  }

  // =========================================================================
  // ACTIVE SEA OF FRAGMENTS MINIGAME OVERLAY
  // =========================================================================
  return (
    <div className="fixed inset-0 z-[9998] bg-[#040611]/95 backdrop-blur-md flex flex-col items-center justify-center p-3 sm:p-6 select-none overflow-y-auto">
      <div className="w-full max-w-[840px] flex flex-col gap-3">
        {/* TOP HUD: BOSS HEALTH BAR & PLAYER LIVES */}
        <div className="bg-black border-2 border-white p-3 sm:p-4 font-mono shadow-[0_8px_30px_rgba(0,0,0,0.85)]">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <span className="inline-block size-2.5 bg-[#5B9BD5]" />
              <span className="text-xs sm:text-sm font-bold tracking-wider text-white uppercase">
                THE CAT OF FATES
              </span>
              {fateRageMode && (
                <span className="text-[10px] bg-purple-900/80 border border-purple-400 px-2 py-0.5 text-purple-200 font-bold">
                  FATE REROUTE ACTIVE
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-white/80 uppercase tracking-wider">
                LIVES:
              </span>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3].map((heartIdx) => (
                  <span
                    key={heartIdx}
                    className={`text-base sm:text-lg transition-transform duration-300 ${
                      heartIdx <= lives
                        ? "text-[#5B9BD5] scale-100"
                        : "text-white/20 scale-75"
                    }`}
                  >
                    ♦
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Boss Health Bar (Impossible to reduce to 0%) */}
          <div className="w-full h-3.5 bg-[#111827] border border-white/50 p-0.5 overflow-hidden">
            <motion.div
              className="h-full"
              animate={{ width: `${bossHp}%` }}
              transition={{ duration: 0.2 }}
              style={{
                background: fateRageMode
                  ? "linear-gradient(90deg, #9333EA 0%, #EC4899 100%)"
                  : "linear-gradient(90deg, #2563EB 0%, #60A5FA 100%)",
              }}
            />
          </div>

          <div className="flex items-center justify-between mt-1.5 text-[11px] text-[#93C5FD]">
            <span>
              WIN CONDITION: Deflect fragments back at The Cat of Fates (HP:{" "}
              {bossHp}%)
            </span>
            <span>CONTROLS: Mouse / Touch or ← → Arrow Keys</span>
          </div>
        </div>

        {/* MEMOIZED UNDERTALE MOCKING DIALOGUE BOX */}
        <CatOfFatesDialogueBox dialogue={dialogue} rageMode={fateRageMode} />

        {/* GAME ARENA CANVAS */}
        <div className="relative w-full aspect-[820/500] bg-[#060919] border-2 border-white/80 shadow-[0_0_40px_rgba(37,99,235,0.22)] overflow-hidden">
          <canvas
            ref={canvasRef}
            onPointerMove={handlePointerMove}
            className="w-full h-full block cursor-ew-resize touch-none"
          />

          <AnimatePresence>
            {rerouteBanner && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 bg-purple-950/90 border border-purple-400 px-3 py-1 text-[11px] font-mono font-bold text-purple-200 tracking-wider uppercase shadow-lg"
              >
                * The Cat of Fates bends the falling fragments away from your
                paddle!
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default SeaOfFragmentsGame;
