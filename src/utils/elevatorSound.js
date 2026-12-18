const HUM_VOLUME = 0.16;
const MIN_GAP = 0.45; // seconds before the same sound may play again

const createNoise = (context, seconds) => {
  const length = Math.floor(context.sampleRate * seconds);
  const buffer = context.createBuffer(1, length, context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
  return buffer;
};

// The elevator is synthesised, so there is nothing to download except the
// crack, which comes from the original clip.
export function createElevatorSound(context, crackUrl) {
  const master = context.createGain();
  master.connect(context.destination);
  const noise = createNoise(context, 2);
  const lastPlayed = {};
  let crackBuffer = null;

  if (crackUrl) {
    fetch(crackUrl)
      .then((response) => response.arrayBuffer())
      .then((data) => context.decodeAudioData(data))
      .then((buffer) => {
        crackBuffer = buffer;
      })
      .catch(() => {});
  }

  // Motor: two slightly detuned low tones and a rumble, always running and
  // turned up or down by setHum.
  const hum = context.createGain();
  hum.gain.value = 0;
  hum.connect(master);
  [
    [55, 0.5],
    [110.6, 0.3],
    [165, 0.12],
  ].forEach(([frequency, volume]) => {
    const tone = context.createOscillator();
    const gain = context.createGain();
    tone.frequency.value = frequency;
    gain.gain.value = volume;
    tone.connect(gain).connect(hum);
    tone.start();
  });
  const rumble = context.createBufferSource();
  const rumbleFilter = context.createBiquadFilter();
  rumble.buffer = noise;
  rumble.loop = true;
  rumbleFilter.type = "lowpass";
  rumbleFilter.frequency.value = 220;
  rumble.connect(rumbleFilter).connect(hum);
  rumble.start();

  const envelope = (time, attack, volume, length) => {
    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(volume, time + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + length);
    gain.connect(master);
    return gain;
  };

  const bell = (time, frequency) => {
    [
      [1, 0.16, 1.6],
      [2, 0.05, 0.9],
      [3.01, 0.025, 0.5],
    ].forEach(([ratio, volume, length]) => {
      const tone = context.createOscillator();
      tone.frequency.value = frequency * ratio;
      tone.connect(envelope(time, 0.005, volume, length));
      tone.start(time);
      tone.stop(time + length);
    });
  };

  const sounds = {
    ding(time) {
      bell(time, 880);
      bell(time + 0.28, 698.5);
    },

    // Sliding panels, then a soft thud when they stop.
    doors(time) {
      const slide = context.createBufferSource();
      const filter = context.createBiquadFilter();
      slide.buffer = noise;
      filter.type = "bandpass";
      filter.Q.value = 0.8;
      filter.frequency.setValueAtTime(350, time);
      filter.frequency.linearRampToValueAtTime(900, time + 0.5);
      filter.frequency.linearRampToValueAtTime(300, time + 1);
      slide.connect(filter).connect(envelope(time, 0.35, 0.14, 1.1));
      slide.start(time);
      slide.stop(time + 1.1);

      const thud = context.createOscillator();
      thud.frequency.setValueAtTime(95, time + 0.95);
      thud.frequency.exponentialRampToValueAtTime(42, time + 1.15);
      thud.connect(envelope(time + 0.95, 0.01, 0.35, 0.3));
      thud.start(time + 0.95);
      thud.stop(time + 1.25);
    },

    crack(time) {
      if (!crackBuffer) return;
      const source = context.createBufferSource();
      const gain = context.createGain();
      source.buffer = crackBuffer;
      gain.gain.value = 0.45;
      source.connect(gain).connect(master);
      source.start(time);
    },
  };

  return {
    play(name, delay = 0) {
      const now = context.currentTime;
      if (now - (lastPlayed[name] ?? -Infinity) < MIN_GAP) return;
      lastPlayed[name] = now;
      sounds[name](now + delay);
    },

    // `level` from 0 (silent) to 1 (full speed).
    setHum(level) {
      hum.gain.setTargetAtTime(level * HUM_VOLUME, context.currentTime, 0.25);
    },

    setMuted(muted) {
      master.gain.setTargetAtTime(muted ? 0 : 1, context.currentTime, 0.04);
    },
  };
}
