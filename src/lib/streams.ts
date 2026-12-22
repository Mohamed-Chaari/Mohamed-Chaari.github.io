// The moving background: data streams that run from left to right.
// They start spread out and grey (raw data), meet in one point (behind the photo)
// and leave in the accent colour (clean data). They also bend towards the mouse.

export type StreamOptions = {
  // Where the streams meet, in pixels, for a canvas of this size.
  meet: (width: number, height: number) => { x: number; y: number };
  // Used by the pause button.
  isPaused: () => boolean;
};

type Packet = { place: number; speed: number; size: number };
type Stream = {
  start: number; // Height on the left, from 0 (top) to 1 (bottom).
  end: number; // Height on the right.
  phase: number;
  packets: Packet[];
};

const PIXELS_PER_STREAM = 20; // Lower means more lines.
const PACKETS_PER_STREAM = 3;
const SPEED = 0.05; // How much of the width a packet crosses in one second.
const WAVE = 16; // How far the lines move up and down, in pixels.
const MEETING_SIZE = 90; // Height of the bundle where the streams meet.
const TAIL = 0.035; // Length of the tail behind a packet.
const MOUSE_REACH = 170; // Lines closer than this to the mouse bend towards it.
const STEPS = 60; // Points per line. Higher is smoother but slower.
const FADE = 56; // The streams fade out over this distance around the text, in pixels.

const smooth = (t: number) => t * t * (3 - 2 * t);

function createStreams(height: number): Stream[] {
  const count = Math.max(
    10,
    Math.min(34, Math.round(height / PIXELS_PER_STREAM))
  );
  return Array.from({ length: count }, (_, index) => {
    const place = (index + 0.5) / count;
    return {
      start: place * 1.3 - 0.15,
      end: place * 1.3 - 0.15,
      phase: Math.random() * Math.PI * 2,
      packets: Array.from({ length: PACKETS_PER_STREAM }, () => ({
        place: Math.random(),
        speed: SPEED * (0.6 + Math.random() * 0.9),
        size: 1.2 + Math.random() * 1.2
      }))
    };
  });
}

// Starts the animation. "update" checks again if it should run, "stop" ends it.
// It pauses when the tab is hidden or the canvas is off screen,
// and stays still for people who asked for reduced motion.
export function startStreams(
  canvas: HTMLCanvasElement,
  options: StreamOptions
) {
  const context = canvas.getContext('2d');
  if (!context) return { update: () => {}, stop: () => {} };

  const area = canvas.closest('section') ?? canvas;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let streams: Stream[] = [];
  let width = 0;
  let height = 0;
  let meet = { x: 0, y: 0 };
  let text: { x: number; y: number; width: number; height: number } | null =
    null;
  let raw = '';
  let clean = '';
  let frame = 0;
  let last = 0;
  let time = 0;
  let onScreen = true;
  // "pull" goes from 0 to 1 when the mouse is over the section, so lines bend softly.
  const mouse = { x: 0, y: 0, toX: 0, toY: 0, pull: 0, over: false };

  function heightAt(stream: Stream, x: number) {
    const before = x < meet.x;
    const distance = before
      ? (meet.x - x) / Math.max(meet.x, 1)
      : (x - meet.x) / Math.max(width - meet.x, 1);
    const spread = smooth(Math.min(1, distance));
    const side = before ? stream.start : stream.end;
    const middle = meet.y + (side - 0.5) * MEETING_SIZE;
    const wave =
      Math.sin(x * 0.006 + time * 0.5 + stream.phase) * WAVE * (0.25 + spread);
    let y = middle + (side * height - middle) * spread + wave;

    if (mouse.pull > 0.01) {
      const dx = x - mouse.x;
      const dy = y - mouse.y;
      const near = Math.exp(-(dx * dx + dy * dy) / (MOUSE_REACH * MOUSE_REACH));
      y -= dy * near * 0.6 * mouse.pull;
    }
    return y;
  }

  function drawLine(stream: Stream, from: number, to: number) {
    if (!context) return;
    const steps = Math.max(
      to - from > 100 ? 28 : 2,
      Math.ceil((STEPS * (to - from)) / width)
    );
    context.beginPath();
    for (let step = 0; step <= steps; step++) {
      const x = from + ((to - from) * step) / steps;
      const y = heightAt(stream, x);
      if (step === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.stroke();
  }

  function drawPacket(stream: Stream, packet: Packet) {
    if (!context) return;
    const x = packet.place * width;
    const isClean = x > meet.x;
    // Quieter on the left, where the text is.
    const strength = isClean ? 1 : 0.55;
    context.strokeStyle = isClean ? clean : raw;
    context.fillStyle = context.strokeStyle;
    context.lineWidth = packet.size;

    const tail = TAIL * width;
    for (let part = 0; part < 4; part++) {
      context.globalAlpha = strength * 0.16 * (4 - part);
      drawLine(stream, x - (tail * (part + 1)) / 4, x - (tail * part) / 4);
    }
    context.globalAlpha = strength;
    context.beginPath();
    context.arc(x, heightAt(stream, x), packet.size * 1.3, 0, Math.PI * 2);
    context.fill();
  }

  // Rubs out most of the drawing behind the text, with a soft edge, so it stays easy to read.
  function clearBehindText() {
    if (!context || !text) return;
    const layers = 14;
    context.globalCompositeOperation = 'destination-out';
    context.globalAlpha = 0.17;
    for (let layer = 0; layer < layers; layer++) {
      const extra = (FADE * layer) / layers;
      context.beginPath();
      context.roundRect(
        text.x - extra,
        text.y - extra,
        text.width + extra * 2,
        text.height + extra * 2,
        extra + 8
      );
      context.fill();
    }
    context.globalCompositeOperation = 'source-over';
  }

  function draw() {
    if (!context || !width) return;
    context.clearRect(0, 0, width, height);
    for (const stream of streams) {
      context.lineWidth = 1;
      context.strokeStyle = raw;
      context.globalAlpha = 0.16;
      drawLine(stream, 0, meet.x);
      context.strokeStyle = clean;
      context.globalAlpha = 0.38;
      drawLine(stream, meet.x, width);
    }
    for (const stream of streams) {
      for (const packet of stream.packets) drawPacket(stream, packet);
    }
    clearBehindText();
  }

  function tick(now: number) {
    // Seconds since the last frame. The limit avoids a jump after a pause.
    const seconds = Math.min((now - last) / 1000, 0.05);
    last = now;
    time += seconds;
    mouse.x += (mouse.toX - mouse.x) * 0.12;
    mouse.y += (mouse.toY - mouse.y) * 0.12;
    mouse.pull += ((mouse.over ? 1 : 0) - mouse.pull) * 0.06;
    for (const stream of streams) {
      for (const packet of stream.packets) {
        packet.place += packet.speed * seconds;
        if (packet.place > 1 + TAIL) packet.place = 0;
      }
    }
    draw();
    frame = requestAnimationFrame(tick);
  }

  // Decides whether the animation should run right now.
  function update() {
    cancelAnimationFrame(frame);
    const still =
      !onScreen ||
      document.hidden ||
      reducedMotion.matches ||
      options.isPaused();
    if (still) draw();
    else frame = requestAnimationFrame(tick);
  }

  // The colours come from the text colour and the accent colour of the theme.
  function readColours() {
    const style = getComputedStyle(canvas);
    raw = style.color;
    clean = style.getPropertyValue('--accent').trim() || style.color;
    draw();
  }

  function resize() {
    const ratio = Math.min(window.devicePixelRatio, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context?.scale(ratio, ratio);
    meet = options.meet(width, height);
    streams = createStreams(height);

    const textBox = area.querySelector('[data-text]')?.getBoundingClientRect();
    const box = canvas.getBoundingClientRect();
    text = textBox
      ? {
          x: textBox.x - box.x,
          y: textBox.y - box.y,
          width: textBox.width,
          height: textBox.height
        }
      : null;
    draw();
  }

  function onMove(event: PointerEvent) {
    if (event.pointerType !== 'mouse') return;
    const box = canvas.getBoundingClientRect();
    mouse.toX = event.clientX - box.left;
    mouse.toY = event.clientY - box.top;
    if (!mouse.over && mouse.pull < 0.05) {
      mouse.x = mouse.toX;
      mouse.y = mouse.toY;
    }
    mouse.over = true;
  }
  const onLeave = () => {
    mouse.over = false;
  };

  const resizeObserver = new ResizeObserver(resize);
  const screenObserver = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    update();
  });
  const themeObserver = new MutationObserver(readColours);

  readColours();
  resizeObserver.observe(canvas);
  screenObserver.observe(canvas);
  themeObserver.observe(document.documentElement, {
    attributeFilter: ['class']
  });
  area.addEventListener('pointermove', onMove as EventListener);
  area.addEventListener('pointerleave', onLeave);
  document.addEventListener('visibilitychange', update);
  reducedMotion.addEventListener('change', update);

  function stop() {
    cancelAnimationFrame(frame);
    resizeObserver.disconnect();
    screenObserver.disconnect();
    themeObserver.disconnect();
    area.removeEventListener('pointermove', onMove as EventListener);
    area.removeEventListener('pointerleave', onLeave);
    document.removeEventListener('visibilitychange', update);
    reducedMotion.removeEventListener('change', update);
  }

  return { update, stop };
}
