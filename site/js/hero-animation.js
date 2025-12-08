/* ==========================================================================
   ASCENSIA - Hero SVG Animation
   36 lignes ondulées orange avec boules lumineuses bleues
   ========================================================================== */

class HeroAnimation {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    this.svg = null;
    this.lines = [];
    this.balls = [];
    this.numLines = 36;
    this.animationFrame = null;

    this.colors = {
      line: '#fc440f',  // Orange
      ball: '#0075f2',  // Blue
      ballCore: '#ffffff'
    };

    this.init();
  }

  init() {
    this.createSVG();
    this.createLines();
    this.animate();
    this.handleResize();
  }

  createSVG() {
    this.svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    this.svg.setAttribute('width', '100%');
    this.svg.setAttribute('height', '100%');
    this.svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
    this.svg.style.position = 'absolute';
    this.svg.style.top = '0';
    this.svg.style.left = '0';

    // Create defs for gradients and filters
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');

    // Glow filter for balls
    const glowFilter = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
    glowFilter.setAttribute('id', 'ballGlow');
    glowFilter.setAttribute('x', '-100%');
    glowFilter.setAttribute('y', '-100%');
    glowFilter.setAttribute('width', '300%');
    glowFilter.setAttribute('height', '300%');

    const feGaussianBlur = document.createElementNS('http://www.w3.org/2000/svg', 'feGaussianBlur');
    feGaussianBlur.setAttribute('stdDeviation', '3');
    feGaussianBlur.setAttribute('result', 'coloredBlur');

    const feMerge = document.createElementNS('http://www.w3.org/2000/svg', 'feMerge');
    const feMergeNode1 = document.createElementNS('http://www.w3.org/2000/svg', 'feMergeNode');
    feMergeNode1.setAttribute('in', 'coloredBlur');
    const feMergeNode2 = document.createElementNS('http://www.w3.org/2000/svg', 'feMergeNode');
    feMergeNode2.setAttribute('in', 'SourceGraphic');

    feMerge.appendChild(feMergeNode1);
    feMerge.appendChild(feMergeNode2);
    glowFilter.appendChild(feGaussianBlur);
    glowFilter.appendChild(feMerge);

    // Line fade gradient
    const lineGradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
    lineGradient.setAttribute('id', 'lineFade');
    lineGradient.setAttribute('x1', '0%');
    lineGradient.setAttribute('y1', '0%');
    lineGradient.setAttribute('x2', '100%');
    lineGradient.setAttribute('y2', '0%');

    const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop1.setAttribute('offset', '0%');
    stop1.setAttribute('stop-color', this.colors.line);
    stop1.setAttribute('stop-opacity', '0');

    const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop2.setAttribute('offset', '15%');
    stop2.setAttribute('stop-color', this.colors.line);
    stop2.setAttribute('stop-opacity', '1');

    const stop3 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop3.setAttribute('offset', '85%');
    stop3.setAttribute('stop-color', this.colors.line);
    stop3.setAttribute('stop-opacity', '1');

    const stop4 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop4.setAttribute('offset', '100%');
    stop4.setAttribute('stop-color', this.colors.line);
    stop4.setAttribute('stop-opacity', '0');

    lineGradient.appendChild(stop1);
    lineGradient.appendChild(stop2);
    lineGradient.appendChild(stop3);
    lineGradient.appendChild(stop4);

    defs.appendChild(glowFilter);
    defs.appendChild(lineGradient);
    this.svg.appendChild(defs);

    // Create groups for lines and balls
    this.linesGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    this.linesGroup.setAttribute('class', 'lines-group');

    this.ballsGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    this.ballsGroup.setAttribute('class', 'balls-group');

    this.svg.appendChild(this.linesGroup);
    this.svg.appendChild(this.ballsGroup);

    this.container.appendChild(this.svg);
  }

  createLines() {
    const width = this.container.offsetWidth;
    const height = this.container.offsetHeight;

    for (let i = 0; i < this.numLines; i++) {
      const lineData = this.generateLinePath(i, width, height);

      // Create line path
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', lineData.path);
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke', 'url(#lineFade)');

      // Varied thickness (0.3px to 1.6px)
      const thickness = 0.3 + Math.random() * 1.3;
      path.setAttribute('stroke-width', thickness.toFixed(2));

      // Varied opacity (40% to 90%)
      const opacity = 0.4 + Math.random() * 0.5;
      path.setAttribute('opacity', opacity.toFixed(2));

      this.linesGroup.appendChild(path);

      // Create ball
      const ballGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      ballGroup.setAttribute('filter', 'url(#ballGlow)');

      // Ball outer glow
      const ballOuter = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      const ballSize = 0.8 + Math.random() * 3.1; // 0.8px to 3.9px
      ballOuter.setAttribute('r', (ballSize * 2).toFixed(1));
      ballOuter.setAttribute('fill', this.colors.ball);
      ballOuter.setAttribute('opacity', '0.3');

      // Ball core
      const ballCore = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      ballCore.setAttribute('r', ballSize.toFixed(1));
      ballCore.setAttribute('fill', this.colors.ball);

      // Ball white center
      const ballCenter = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      ballCenter.setAttribute('r', (ballSize * 0.4).toFixed(1));
      ballCenter.setAttribute('fill', this.colors.ballCore);

      ballGroup.appendChild(ballOuter);
      ballGroup.appendChild(ballCore);
      ballGroup.appendChild(ballCenter);
      this.ballsGroup.appendChild(ballGroup);

      // Store line and ball data
      this.lines.push({
        element: path,
        points: lineData.points,
        length: lineData.length
      });

      this.balls.push({
        element: ballGroup,
        progress: Math.random(), // Start at random position
        speed: (3.4 + Math.random() * 2.9) * 1000, // 3.4s to 6.3s duration
        lineIndex: i
      });
    }
  }

  generateLinePath(index, width, height) {
    const points = [];
    const segments = 8;

    // Calculate vertical position spread
    const verticalSpread = height * 1.2;
    const baseY = (index / this.numLines) * verticalSpread - height * 0.1;

    // Generate control points for smooth curve
    for (let i = 0; i <= segments; i++) {
      const x = (i / segments) * width;
      const waveAmplitude = 30 + Math.random() * 40;
      const waveFrequency = 2 + Math.random() * 2;
      const phase = index * 0.3;

      const y = baseY + Math.sin((i / segments) * Math.PI * waveFrequency + phase) * waveAmplitude;

      points.push({ x, y });
    }

    // Create smooth bezier curve through points
    let path = `M ${points[0].x} ${points[0].y}`;

    for (let i = 1; i < points.length - 1; i++) {
      const prev = points[i - 1];
      const curr = points[i];
      const next = points[i + 1];

      // Calculate control points for smooth curve
      const cp1x = prev.x + (curr.x - prev.x) * 0.5;
      const cp1y = prev.y + (curr.y - prev.y) * 0.5;
      const cp2x = curr.x - (next.x - prev.x) * 0.1;
      const cp2y = curr.y - (next.y - prev.y) * 0.1;

      path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${curr.x} ${curr.y}`;
    }

    // Final segment
    const last = points[points.length - 1];
    const secondLast = points[points.length - 2];
    path += ` C ${secondLast.x + (last.x - secondLast.x) * 0.5} ${secondLast.y + (last.y - secondLast.y) * 0.5}, ${last.x} ${last.y}, ${last.x} ${last.y}`;

    // Calculate approximate path length
    let length = 0;
    for (let i = 1; i < points.length; i++) {
      const dx = points[i].x - points[i-1].x;
      const dy = points[i].y - points[i-1].y;
      length += Math.sqrt(dx * dx + dy * dy);
    }

    return { path, points, length };
  }

  getPointOnLine(lineIndex, progress) {
    const line = this.lines[lineIndex];
    const points = line.points;

    // Find the segment
    const totalLength = points.length - 1;
    const segmentProgress = progress * totalLength;
    const segmentIndex = Math.floor(segmentProgress);
    const t = segmentProgress - segmentIndex;

    // Make sure we don't go out of bounds
    const i = Math.min(segmentIndex, points.length - 2);

    // Linear interpolation between points
    const p1 = points[i];
    const p2 = points[i + 1];

    return {
      x: p1.x + (p2.x - p1.x) * t,
      y: p1.y + (p2.y - p1.y) * t
    };
  }

  animate() {
    let lastTime = performance.now();

    const loop = (currentTime) => {
      const deltaTime = currentTime - lastTime;
      lastTime = currentTime;

      // Update ball positions
      this.balls.forEach(ball => {
        // Update progress
        ball.progress += deltaTime / ball.speed;

        // Loop back to start
        if (ball.progress >= 1) {
          ball.progress = 0;
        }

        // Get position on line
        const pos = this.getPointOnLine(ball.lineIndex, ball.progress);

        // Update ball position
        ball.element.setAttribute('transform', `translate(${pos.x}, ${pos.y})`);
      });

      this.animationFrame = requestAnimationFrame(loop);
    };

    this.animationFrame = requestAnimationFrame(loop);
  }

  handleResize() {
    let resizeTimeout;

    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        this.rebuild();
      }, 250);
    });
  }

  rebuild() {
    // Clear existing elements
    this.linesGroup.innerHTML = '';
    this.ballsGroup.innerHTML = '';
    this.lines = [];
    this.balls = [];

    // Recreate
    this.createLines();
  }

  destroy() {
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
    }
    if (this.svg && this.svg.parentNode) {
      this.svg.parentNode.removeChild(this.svg);
    }
  }
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', function() {
  const heroBackground = document.getElementById('hero-animation');
  if (heroBackground) {
    new HeroAnimation('hero-animation');
  }
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = HeroAnimation;
}
