import { clock, effect, frameLoop, init, surface, type FrameLoopHandle } from "vgpu";
import shader from "./glow.wgsl";

// Loaded only through the dynamic import in closing-glow.tsx, so vgpu stays
// out of the initial bundle while named imports keep it tree-shaken.
// Resolves null when WebGPU is unavailable or the shader can't compile, so the
// caller keeps the static CSS fallback.
export async function startGlow(canvas: HTMLCanvasElement, section: HTMLElement, onLost: () => void) {
  if (!("gpu" in navigator)) return null;

  let gpu: Awaited<ReturnType<typeof init>>;
  try {
    gpu = await init();
  } catch {
    return null;
  }

  const target = surface(gpu, canvas, { dpr: [1, 1.25] });
  const glow = effect(gpu, shader, {
    label: "closing-glow",
    set: {
      params: {
        pointer: [0.6, 0.5],
        time: 0,
        width: target.size[0],
        height: target.size[1],
        power: 0,
        scroll: 0,
      },
    },
  });
  target.onResize(() => glow.set({ params: { width: target.size[0], height: target.size[1] } }));
  try {
    await glow.compile(target);
  } catch {
    gpu.dispose();
    return null;
  }
  void gpu.lost.then(onLost);
  const time = clock(gpu);

  // The beam eases toward the pointer, so it moves with a little weight. With
  // no pointer for a few seconds (or on touch screens), it wanders by itself.
  const aim = { x: 0.6, y: 0.5 };
  const pointer = { x: 0.6, y: 0.5, at: -Infinity };
  let power = 0;
  const onPointer = (event: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = (event.clientX - rect.left) / rect.width;
    pointer.y = (event.clientY - rect.top) / rect.height;
    pointer.at = performance.now();
  };
  section.addEventListener("pointermove", onPointer, { passive: true });

  let loop: FrameLoopHandle | undefined;
  const resume = () => {
    if (loop) return;
    loop = frameLoop(gpu, (frame) => {
      const t = time.time;
      const dt = Math.min(time.deltaTime, 0.1);
      const idle = performance.now() - pointer.at > 2500;
      const goalX = idle ? 0.62 + 0.28 * Math.sin(t * 0.35) : pointer.x;
      const goalY = idle ? 0.55 + 0.25 * Math.sin(t * 0.5 + 1.0) : pointer.y;
      const ease = 1 - Math.exp(-dt * (idle ? 1.5 : 6));
      aim.x += (goalX - aim.x) * ease;
      aim.y += (goalY - aim.y) * ease;

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const entered = Math.min(Math.max((vh - rect.top) / (vh * 0.6), 0), 1);
      const through = Math.min(Math.max((vh - rect.top) / (vh + rect.height), 0), 1);
      power += (entered - power) * (1 - Math.exp(-dt * 3));

      glow.set({ params: { pointer: [aim.x, aim.y], time: t, power, scroll: through } });
      frame.pass(target, glow);
    });
  };
  const pause = () => {
    loop?.stop();
    loop = undefined;
  };
  const dispose = async () => {
    pause();
    section.removeEventListener("pointermove", onPointer);
    await gpu.settled();
    gpu.dispose();
  };
  return { resume, pause, dispose };
}
