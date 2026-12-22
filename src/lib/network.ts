type Node = { x: number; y: number; vx: number; vy: number };

const LINK_DISTANCE = 130; // Two dots closer than this (in pixels) get a line.
const SPEED = 0.1; // Pixels per frame. Lower is calmer.
const PIXELS_PER_NODE = 14000; // Higher means fewer dots.

function createNodes(width: number, height: number): Node[] {
  const count = Math.min(
    26,
    Math.max(8, Math.round((width * height) / PIXELS_PER_NODE))
  );
  return Array.from({ length: count }, () => {
    const angle = Math.random() * Math.PI * 2;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: Math.cos(angle) * SPEED,
      vy: Math.sin(angle) * SPEED
    };
  });
}

// Starts the animation and returns a function that stops it.
// It pauses when the tab is hidden or the canvas is off screen,
// and stays still for people who asked for reduced motion.
export function startNetwork(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d');
  if (!context) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let nodes: Node[] = [];
  let width = 0;
  let height = 0;
  let frame = 0;
  let onScreen = true;

  function draw() {
    if (!context) return;
    const colour = getComputedStyle(canvas).color;
    context.clearRect(0, 0, width, height);
    context.strokeStyle = colour;
    context.fillStyle = colour;

    nodes.forEach((a, index) => {
      for (const b of nodes.slice(index + 1)) {
        const distance = Math.hypot(a.x - b.x, a.y - b.y);
        if (distance > LINK_DISTANCE) continue;
        context.globalAlpha = 0.6 * (1 - distance / LINK_DISTANCE);
        context.beginPath();
        context.moveTo(a.x, a.y);
        context.lineTo(b.x, b.y);
        context.stroke();
      }
      context.globalAlpha = 0.8;
      context.beginPath();
      context.arc(a.x, a.y, 2, 0, Math.PI * 2);
      context.fill();
    });
  }

  function move() {
    for (const node of nodes) {
      node.x += node.vx;
      node.y += node.vy;
      if (node.x < 0 || node.x > width) node.vx *= -1;
      if (node.y < 0 || node.y > height) node.vy *= -1;
    }
  }

  function tick() {
    move();
    draw();
    frame = requestAnimationFrame(tick);
  }

  // Decides whether the animation should run right now.
  function update() {
    cancelAnimationFrame(frame);
    if (onScreen && !document.hidden && !reducedMotion.matches) {
      frame = requestAnimationFrame(tick);
    } else {
      draw();
    }
  }

  function resize() {
    const ratio = Math.min(window.devicePixelRatio, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context?.scale(ratio, ratio);
    nodes = createNodes(width, height);
    draw();
  }

  const resizeObserver = new ResizeObserver(resize);
  const screenObserver = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    update();
  });
  // Redraw when the theme changes, so the still version gets the new colour too.
  const themeObserver = new MutationObserver(draw);

  resizeObserver.observe(canvas);
  screenObserver.observe(canvas);
  themeObserver.observe(document.documentElement, {
    attributeFilter: ['class']
  });
  document.addEventListener('visibilitychange', update);
  reducedMotion.addEventListener('change', update);

  return () => {
    cancelAnimationFrame(frame);
    resizeObserver.disconnect();
    screenObserver.disconnect();
    themeObserver.disconnect();
    document.removeEventListener('visibilitychange', update);
    reducedMotion.removeEventListener('change', update);
  };
}
