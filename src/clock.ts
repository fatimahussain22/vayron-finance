// One clock for the voice, the camera and the auto scroll.
// Speed and pause apply to all of them together.

type Task = { tick: () => boolean | void; done: () => void }

class Clock {
  /** Time in ms, sped up or slowed down by `speed`, and frozen while paused. */
  now = 0
  speed = 1
  paused = false
  /** For making the video: time moves only when `step` is called, one frame at a time. */
  manual = false
  private tasks = new Set<Task>()
  private frame = 0
  private last = 0

  private loop = (time: number) => {
    const dt = Math.min(100, time - this.last)
    this.last = time
    if (!this.paused) this.now += dt * this.speed
    this.tickAll()
    this.frame = this.tasks.size ? requestAnimationFrame(this.loop) : 0
  }

  private tickAll() {
    for (const task of [...this.tasks]) {
      if (task.tick()) {
        this.tasks.delete(task)
        task.done()
      }
    }
  }
  /** Moves time on by `ms` (manual mode only) and lets every waiting step react. */
  async step(ms: number) {
    this.now += ms
    for (let i = 0; i < 4; i++) {
      this.tickAll()
      await new Promise(r => setTimeout(r, 0))
    }
  }

  /** Runs `tick` every frame until it returns true or the signal aborts. Always resolves. */
  private run(tick: () => boolean | void, signal?: AbortSignal) {
    return new Promise<void>(resolve => {
      if (signal?.aborted) return resolve()
      const task: Task = { tick, done: () => { signal?.removeEventListener('abort', abort); resolve() } }
      const abort = () => { this.tasks.delete(task); resolve() }
      signal?.addEventListener('abort', abort, { once: true })
      this.tasks.add(task)
      if (!this.frame && !this.manual) {
        this.last = performance.now()
        this.frame = requestAnimationFrame(this.loop)
      }
    })
  }

  /** Waits `ms` of clock time. */
  sleep(ms: number, signal?: AbortSignal) {
    const until = this.now + ms
    return this.run(() => this.now >= until, signal)
  }

  /** Waits until `ready()` is true, checking every frame. */
  until(ready: () => boolean, signal?: AbortSignal) {
    if (ready()) return Promise.resolve()
    return this.run(ready, signal)
  }

  /** Calls `frame(p)` with eased progress from 0 to 1 over `ms` of clock time. */
  tween(ms: number, frame: (p: number) => void, signal?: AbortSignal) {
    if (ms <= 0) {
      frame(1)
      return Promise.resolve()
    }
    const start = this.now
    return this.run(() => {
      const t = Math.min(1, (this.now - start) / ms)
      frame(t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
      return t >= 1
    }, signal)
  }
}

export const clock = new Clock()

export const reducedMotion = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
