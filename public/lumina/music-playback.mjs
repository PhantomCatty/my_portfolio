// Keep listener intent separate from pauses imposed by a playing video.
export class MusicPlayback {
  constructor(audio, canPlay, changed = () => {}) {
    Object.assign(this, { audio, canPlay, changed, desired: true, blocked: false, failed: false, ready: false, revision: 0, pending: false });
  }
  load(src) {
    this.revision++;
    this.pending = false;
    this.audio.pause();
    this.audio.src = src;
    this.audio.load();
    this.ready = true;
    this.failed = false;
    this.blocked = false;
    return this.sync();
  }
  pause() { this.desired = false; return this.sync(); }
  play() { this.desired = true; if (this.failed) this.audio.load(); this.failed = false; return this.sync(); }
  async sync() {
    if (!this.ready || !this.desired || !this.canPlay() || this.failed) {
      this.revision++;
      this.pending = false;
      this.audio.pause();
      this.changed();
      return;
    }
    if (this.pending || !this.audio.paused) { this.changed(); return; }
    const revision = ++this.revision;
    this.pending = true;
    this.changed();
    try {
      await this.audio.play();
      if (revision !== this.revision) return;
      this.blocked = false;
    } catch (error) {
      if (revision !== this.revision) return;
      if (error.name === 'NotAllowedError') this.blocked = true;
      else if (error.name !== 'AbortError') this.failed = true;
    } finally {
      if (revision === this.revision) { this.pending = false; this.changed(); }
    }
  }
}
