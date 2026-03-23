// src/SoundManager.js
// Audio playback (SYSTEM layer).
//
// Responsibilities:
// - Load sound assets during preload() (via loadSound)
// - Play sounds by key (SFX/music)
// - Provide a simple abstraction so gameplay code never touches audio directly
//
// Non-goals:
// - Does NOT subscribe to EventBus directly (Game wires events → play())
// - Does NOT decide when events happen (WORLD logic emits events)
// - Does NOT manage UI
//
// Architectural notes:
// - Game connects EventBus events (leaf:collected, player:damaged, etc.) to SoundManager.play().
// - This keeps audio concerns isolated from gameplay and supports easy swapping/muting.

export class SoundManager {
  constructor() {
    this.sfx = {};
  }

  /**
   * Register pre-loaded sounds (called after preload completes).
   * @param {Object} soundMap - { "music": p5.SoundFile, "reward": p5.SoundFile, ... }
   */
  registerSounds(soundMap) {
    this.sfx = soundMap;
  }

  play(name) {
    const sound = this.sfx[name];
    if (sound) {
      sound.play();
    } else {
      console.warn(`Sound "${name}" not loaded`);
    }
  }

  loop(name) {
    const sound = this.sfx[name];
    if (sound) {
      sound.loop();
    } else {
      console.warn(`Sound "${name}" not loaded`);
    }
  }
}
