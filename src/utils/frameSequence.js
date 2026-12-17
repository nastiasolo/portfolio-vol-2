const AHEAD = 24;
const BEHIND = 10;
const KEEP = 48;
const KEYFRAME_STEP = 12;

// Draws an image sequence on a canvas. Only the frames around the current one
// are downloaded, plus sparse keyframes so fast scrolling never shows a gap.
export function createFrameSequence(canvas, urls, onLoad) {
  const context = canvas.getContext("2d");
  const cache = new Map();
  let drawn = -1;
  let destroyed = false;

  const load = (index) => {
    if (index < 0 || index >= urls.length || cache.has(index)) return;
    const image = new Image();
    const entry = { image, ready: false };
    cache.set(index, entry);
    image.onload = () => {
      entry.ready = true;
      if (!destroyed) onLoad();
    };
    image.onerror = () => cache.delete(index);
    image.src = urls[index];
  };

  const nearestReady = (index) => {
    for (let offset = 0; offset < urls.length; offset++) {
      if (cache.get(index - offset)?.ready) return index - offset;
      if (cache.get(index + offset)?.ready) return index + offset;
    }
    return -1;
  };

  return {
    preloadKeyframes() {
      for (let i = 0; i < urls.length; i += KEYFRAME_STEP) load(i);
    },

    // `position` can fall between two frames; they are then blended, which
    // keeps slow parts of the film smooth.
    // Without `prefetch` (during a long jump) it only uses what is already
    // there, so jumping to a floor doesn't download every floor on the way.
    draw(position, prefetch = true) {
      const index = Math.floor(position);
      const blend = Math.round((position - index) * 20) / 20;
      if (prefetch) {
        load(index);
        for (let i = 1; i <= AHEAD; i++) load(index + i);
        for (let i = 1; i <= BEHIND; i++) load(index - i);
      }

      for (const key of cache.keys()) {
        if (key % KEYFRAME_STEP && Math.abs(key - index) > KEEP) {
          cache.delete(key);
        }
      }

      const next = nearestReady(index);
      if (next === -1) return;
      const following = cache.get(index + 1);
      const canBlend = next === index && blend > 0 && following?.ready;
      const key = canBlend ? next + blend : next;
      if (key === drawn) return;

      const { width, height } = canvas;
      context.drawImage(cache.get(next).image, 0, 0, width, height);
      if (canBlend) {
        context.globalAlpha = blend;
        context.drawImage(following.image, 0, 0, width, height);
        context.globalAlpha = 1;
      }
      drawn = key;
    },

    destroy() {
      destroyed = true;
      cache.clear();
    },
  };
}
