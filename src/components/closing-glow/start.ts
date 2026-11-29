import { clock, effect, frameLoop, init, surface, type FrameLoopHandle } from "vgpu";
import shader from "./glow.wgsl";

// Loaded only through the dynamic import in closing-glow.tsx, so vgpu stays
// out of the initial bundle while named imports keep it tree-shaken.
// Starts the shader on `canvas`. Resolves false when WebGPU is unavailable, so
// the caller keeps the static CSS fallback. The returned controls pause and
// resume the loop; `dispose` tears everything down.
export async function startGlow(canvas: HTMLCanvasElement, onLost: () => void) {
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
    set: { params: { time: 0, width: target.size[0], height: target.size[1] } },
  });
  target.onResize(() => glow.set({ params: { width: target.size[0], height: target.size[1] } }));
  // Compile before showing anything: a driver that can't build the pipeline
  // leaves the CSS fallback in place instead of a blank canvas.
  try {
    await glow.compile(target);
  } catch {
    gpu.dispose();
    return null;
  }
  // vgpu stops the loop itself on device loss; fade back to the fallback.
  void gpu.lost.then(onLost);
  const time = clock(gpu);

  let loop: FrameLoopHandle | undefined;
  const resume = () => {
    if (loop) return;
    loop = frameLoop(
      gpu,
      (frame) => {
        glow.set({ params: { time: time.time } });
        frame.pass(target, glow);
      },
      { fps: 30 },
    );
  };
  const pause = () => {
    loop?.stop();
    loop = undefined;
  };
  const dispose = async () => {
    pause();
    await gpu.settled();
    gpu.dispose();
  };
  return { resume, pause, dispose };
}
