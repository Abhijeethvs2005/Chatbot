/**
 * AXIOM Self-Generated Animated Video Studio
 * Renders interactive multi-scene animated explainer videos directly on HTML5 Canvas
 * with Play/Pause, scene scrubbing, and real MediaRecorder WebM video export.
 */

class AxiomVideoStudio {
  static drawRoundedRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  static wrapLines(ctx, text, maxWidth, maxLines = 2) {
    const words = String(text || "").split(/\s+/).filter(Boolean);
    const lines = [];
    let current = "";
    for (const w of words) {
      const test = current ? `${current} ${w}` : w;
      if (ctx.measureText(test).width <= maxWidth) {
        current = test;
      } else {
        if (current) lines.push(current);
        current = w;
        if (lines.length >= maxLines) break;
      }
    }
    if (current && lines.length < maxLines) lines.push(current);
    return lines;
  }

  static normalizeStoryboard(raw) {
    let data = raw;
    if (typeof raw === "string") {
      data = JSON.parse(raw);
    }
    const title = (data && data.title ? String(data.title) : "Axiom Animated Explainer").slice(0, 72);
    const rawScenes = Array.isArray(data && data.scenes) ? data.scenes : [];
    const scenes = rawScenes
      .filter((s) => s && (s.heading || s.caption || (Array.isArray(s.nodes) && s.nodes.length)))
      .slice(0, 6)
      .map((s, idx) => ({
        heading: String(s.heading || `Stage ${idx + 1}`).slice(0, 56),
        caption: String(s.caption || "").slice(0, 150),
        nodes: Array.isArray(s.nodes) && s.nodes.length
          ? s.nodes.slice(0, 4).map((n) => String(n).slice(0, 26))
          : [String(s.heading || `Step ${idx + 1}`).slice(0, 26)],
        formula: s.formula ? String(s.formula).slice(0, 60) : "",
      }));

    if (scenes.length === 0) {
      scenes.push({
        heading: "Overview",
        caption: title,
        nodes: ["Input", "Process", "Output"],
        formula: "",
      });
    }
    return { title, scenes, sceneDurationMs: 3200 };
  }

  static storyboardFromMermaid(mermaidSrc, fallbackTitle = "Visual Process Animation") {
    const src = String(mermaidSrc || "");
    const labelMap = {};
    const labelRegex = /\b([A-Za-z0-9_]+)\s*(?:\["([^"]+)"\]|\["([^"]+)"\]|\(([^)]+)\)|\[([^\]]+)\])/g;
    let m;
    while ((m = labelRegex.exec(src)) !== null) {
      const id = m[1];
      const lbl = (m[2] || m[3] || m[4] || m[5] || id).replace(/['"]/g, "").trim();
      if (lbl) labelMap[id] = lbl;
    }

    const edges = [];
    const edgeRegex = /\b([A-Za-z0-9_]+)\b[^\n-]*?-[.-]*>\s*(?:\|[^|]+\|\s*)?\b([A-Za-z0-9_]+)\b/g;
    while ((m = edgeRegex.exec(src)) !== null) {
      const from = labelMap[m[1]] || m[1];
      const to = labelMap[m[2]] || m[2];
      edges.push([from, to]);
    }

    const orderedNodes = [];
    for (const [a, b] of edges) {
      if (!orderedNodes.includes(a)) orderedNodes.push(a);
      if (!orderedNodes.includes(b)) orderedNodes.push(b);
    }
    if (orderedNodes.length === 0) {
      Object.values(labelMap).forEach((v) => {
        if (!orderedNodes.includes(v)) orderedNodes.push(v);
      });
    }
    if (orderedNodes.length === 0) {
      orderedNodes.push("Input", "Core Mechanism", "Output");
    }

    const scenes = [];
    const chunkSize = Math.min(3, Math.max(2, Math.ceil(orderedNodes.length / 3)));
    for (let i = 0; i < orderedNodes.length; i += chunkSize) {
      const slice = orderedNodes.slice(i, i + chunkSize);
      if (slice.length === 1 && i > 0) slice.unshift(orderedNodes[i - 1]);
      scenes.push({
        heading: `Phase ${scenes.length + 1}: ${slice[0]}`,
        caption: `Flow progression across ${slice.join(" → ")}`,
        nodes: slice,
        formula: "",
      });
      if (scenes.length >= 4) break;
    }
    return { title: fallbackTitle, scenes };
  }

  static renderFrame(ctx, width, height, storyboard, elapsedMs) {
    const { title, scenes, sceneDurationMs } = storyboard;
    const totalMs = scenes.length * sceneDurationMs;
    const clampedMs = Math.max(0, Math.min(totalMs - 1, elapsedMs));
    const sceneIdx = Math.min(scenes.length - 1, Math.floor(clampedMs / sceneDurationMs));
    const localProgress = (clampedMs % sceneDurationMs) / sceneDurationMs;
    const scene = scenes[sceneIdx];

    // 1. Cyber background gradient & subtle grid
    const bgGrad = ctx.createLinearGradient(0, 0, width, height);
    bgGrad.addColorStop(0, "#060b16");
    bgGrad.addColorStop(0.55, "#0d172a");
    bgGrad.addColorStop(1, "#091022");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = "rgba(56, 189, 248, 0.06)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= width; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y <= height; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Top ambient glow
    const glow = ctx.createRadialGradient(width * 0.5, height * 0.42, 15, width * 0.5, height * 0.42, 240);
    glow.addColorStop(0, "rgba(56, 189, 248, 0.14)");
    glow.addColorStop(1, "rgba(56, 189, 248, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    // 2. Top Header
    ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
    ctx.fillRect(0, 0, width, 46);
    ctx.strokeStyle = "rgba(56, 189, 248, 0.28)";
    ctx.beginPath();
    ctx.moveTo(0, 46);
    ctx.lineTo(width, 46);
    ctx.stroke();

    ctx.fillStyle = "#38bdf8";
    ctx.font = "bold 12px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.textAlign = "left";
    ctx.fillText(`🎬 ${title}`, 16, 28);

    ctx.fillStyle = "#94a3b8";
    ctx.textAlign = "right";
    ctx.fillText(`SCENE ${sceneIdx + 1} / ${scenes.length}`, width - 16, 28);

    // 3. Stage Heading
    const fadeIn = Math.min(1, localProgress / 0.16);
    ctx.save();
    ctx.globalAlpha = fadeIn;
    ctx.fillStyle = "#f8fafc";
    ctx.font = "bold 18px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(scene.heading, width / 2, 84);
    ctx.restore();

    // 4. Animated Node Pipeline
    const nodes = scene.nodes || [];
    const count = nodes.length;
    const areaW = width - 72;
    const boxW = Math.min(138, Math.max(88, (areaW - (count - 1) * 28) / count));
    const boxH = 56;
    const gap = count > 1 ? Math.min(40, (areaW - count * boxW) / (count - 1)) : 0;
    const startX = (width - (count * boxW + Math.max(0, count - 1) * gap)) / 2;
    const nodeY = scene.formula ? 132 : 148;

    const activeFloat = localProgress * count;

    for (let i = 0; i < count; i++) {
      const nx = startX + i * (boxW + gap);
      const nodeReveal = Math.max(0, Math.min(1, (localProgress - i * 0.12) / 0.22));
      const isHighlighted = Math.floor(activeFloat) === i;

      // Connector arrow & traveling energy particle
      if (i < count - 1) {
        const ax1 = nx + boxW + 2;
        const ax2 = nx + boxW + gap - 4;
        const ay = nodeY + boxH / 2;

        ctx.strokeStyle = activeFloat > i + 0.5 ? "#38bdf8" : "rgba(148, 163, 184, 0.35)";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(ax1, ay);
        ctx.lineTo(ax2, ay);
        ctx.stroke();

        // Arrow head
        ctx.fillStyle = ctx.strokeStyle;
        ctx.beginPath();
        ctx.moveTo(ax2 + 3, ay);
        ctx.lineTo(ax2 - 5, ay - 4);
        ctx.lineTo(ax2 - 5, ay + 4);
        ctx.closePath();
        ctx.fill();

        // Animated flowing pulse dot
        const pulseT = ((localProgress * 2.5 - i * 0.25) % 1 + 1) % 1;
        const px = ax1 + (ax2 - ax1) * pulseT;
        ctx.beginPath();
        ctx.arc(px, ay, 4, 0, Math.PI * 2);
        ctx.fillStyle = "#7dd3fc";
        ctx.fill();
      }

      // Node Box
      ctx.save();
      ctx.globalAlpha = 0.2 + 0.8 * nodeReveal;
      const scaleOffset = isHighlighted ? Math.sin(localProgress * Math.PI * 6) * 1.5 : 0;
      this.drawRoundedRect(ctx, nx, nodeY + scaleOffset, boxW, boxH, 10);
      ctx.fillStyle = isHighlighted ? "rgba(56, 189, 248, 0.22)" : "rgba(15, 23, 42, 0.9)";
      ctx.fill();
      ctx.lineWidth = isHighlighted ? 2.4 : 1.4;
      ctx.strokeStyle = isHighlighted ? "#38bdf8" : "rgba(148, 163, 184, 0.4)";
      ctx.stroke();

      ctx.fillStyle = "#f8fafc";
      ctx.font = "600 12px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "center";
      const lines = this.wrapLines(ctx, nodes[i], boxW - 14, 2);
      const lineStartY = nodeY + scaleOffset + (lines.length === 1 ? 32 : 24);
      lines.forEach((ln, li) => {
        ctx.fillText(ln, nx + boxW / 2, lineStartY + li * 15);
      });
      ctx.restore();
    }

    // 5. Formula Pill if provided
    if (scene.formula) {
      ctx.save();
      ctx.globalAlpha = fadeIn;
      const pillW = Math.min(width - 80, Math.max(200, ctx.measureText(scene.formula).width + 44));
      const pillX = (width - pillW) / 2;
      this.drawRoundedRect(ctx, pillX, 214, pillW, 30, 8);
      ctx.fillStyle = "rgba(99, 102, 241, 0.18)";
      ctx.fill();
      ctx.strokeStyle = "rgba(129, 140, 248, 0.5)";
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = "#c7d2fe";
      ctx.font = "bold 13px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.textAlign = "center";
      ctx.fillText(scene.formula, width / 2, 234);
      ctx.restore();
    }

    // 6. Subtitle Caption Bar
    ctx.fillStyle = "rgba(6, 11, 24, 0.92)";
    ctx.fillRect(0, height - 74, width, 66);
    ctx.strokeStyle = "rgba(56, 189, 248, 0.2)";
    ctx.beginPath();
    ctx.moveTo(0, height - 74);
    ctx.lineTo(width, height - 74);
    ctx.stroke();

    ctx.fillStyle = "#e2e8f0";
    ctx.font = "500 13.5px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    const capLines = this.wrapLines(ctx, scene.caption, width - 48, 2);
    capLines.forEach((ln, idx) => {
      ctx.fillText(ln, width / 2, height - 47 + idx * 19);
    });

    // 7. Bottom Progress Bar
    const overallProgress = totalMs > 0 ? clampedMs / totalMs : 0;
    ctx.fillStyle = "rgba(148, 163, 184, 0.2)";
    ctx.fillRect(0, height - 6, width, 6);
    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(0, height - 6, width * overallProgress, 6);
  }

  static mount(cardEl, rawStoryboard) {
    if (!cardEl || cardEl.dataset.videoMounted === "true") return;
    let storyboard;
    try {
      storyboard = this.normalizeStoryboard(rawStoryboard);
    } catch (e) {
      return;
    }
    cardEl.dataset.videoMounted = "true";

    const canvas = cardEl.querySelector(".axiom-video-canvas");
    const playBtn = cardEl.querySelector(".video-play-btn");
    const replayBtn = cardEl.querySelector(".video-replay-btn");
    const exportBtn = cardEl.querySelector(".video-export-btn");
    const scrubInput = cardEl.querySelector(".video-scrubber");
    const timeLabel = cardEl.querySelector(".video-time-label");
    const exportedWrap = cardEl.querySelector(".video-exported-wrap");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const totalMs = storyboard.scenes.length * storyboard.sceneDurationMs;
    let elapsedMs = 0;
    let isPlaying = true;
    let lastTick = performance.now();
    let rafId = null;

    const updateHud = () => {
      if (scrubInput) scrubInput.value = String(Math.round((elapsedMs / totalMs) * 100));
      if (timeLabel) {
        const curSec = Math.floor(elapsedMs / 1000);
        const totSec = Math.ceil(totalMs / 1000);
        timeLabel.textContent = `${curSec}s / ${totSec}s`;
      }
      if (playBtn) playBtn.textContent = isPlaying ? "⏸ Pause" : "▶ Play";
    };

    const tick = (now) => {
      if (!canvas.isConnected) {
        isPlaying = false;
        return;
      }
      if (isPlaying) {
        const dt = Math.min(80, now - lastTick);
        elapsedMs += dt;
        if (elapsedMs >= totalMs) {
          elapsedMs = totalMs - 1;
          isPlaying = false;
        }
        this.renderFrame(ctx, canvas.width, canvas.height, storyboard, elapsedMs);
        updateHud();
      }
      lastTick = now;
      if (isPlaying) {
        rafId = requestAnimationFrame(tick);
      }
    };

    this.renderFrame(ctx, canvas.width, canvas.height, storyboard, 0);
    updateHud();
    rafId = requestAnimationFrame(tick);

    if (playBtn) {
      playBtn.addEventListener("click", () => {
        if (elapsedMs >= totalMs - 5) elapsedMs = 0;
        isPlaying = !isPlaying;
        lastTick = performance.now();
        updateHud();
        if (isPlaying) rafId = requestAnimationFrame(tick);
      });
    }

    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        elapsedMs = 0;
        isPlaying = true;
        lastTick = performance.now();
        updateHud();
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(tick);
      });
    }

    if (scrubInput) {
      scrubInput.addEventListener("input", () => {
        elapsedMs = (Number(scrubInput.value) / 100) * (totalMs - 1);
        isPlaying = false;
        this.renderFrame(ctx, canvas.width, canvas.height, storyboard, elapsedMs);
        updateHud();
      });
    }

    if (exportBtn) {
      exportBtn.addEventListener("click", async () => {
        if (typeof canvas.captureStream !== "function" || typeof MediaRecorder === "undefined") {
          exportBtn.textContent = "⚠️ WebM unsupported";
          return;
        }
        exportBtn.disabled = true;
        exportBtn.textContent = "⏳ Making Video...";
        try {
          const stream = canvas.captureStream(30);
          const mime = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
            ? "video/webm;codecs=vp9"
            : "video/webm";
          const recorder = new MediaRecorder(stream, { mimeType: mime });
          const chunks = [];
          recorder.ondataavailable = (ev) => {
            if (ev.data && ev.data.size > 0) chunks.push(ev.data);
          };
          const donePromise = new Promise((resolve) => {
            recorder.onstop = resolve;
          });
          recorder.start();

          // Render compressed real-time pass for recording (~totalMs/2 or full duration up to 10s)
          const recordDuration = Math.min(totalMs, 9600);
          const steps = Math.ceil((recordDuration / 1000) * 24);
          for (let i = 0; i <= steps; i++) {
            const t = (i / steps) * (totalMs - 1);
            this.renderFrame(ctx, canvas.width, canvas.height, storyboard, t);
            await new Promise((r) => setTimeout(r, 34));
          }
          recorder.stop();
          await donePromise;

          const blob = new Blob(chunks, { type: "video/webm" });
          const url = URL.createObjectURL(blob);
          if (exportedWrap) {
            exportedWrap.style.display = "block";
            exportedWrap.innerHTML = `
              <div class="video-exported-bar">
                <span>✅ Generated WebM Video (${Math.round(blob.size / 1024)} KB)</span>
                <a href="${url}" download="axiom-explainer.webm">⬇ Download .webm</a>
              </div>
              <video class="video-exported-player" src="${url}" controls autoplay loop playsinline></video>
            `;
          }
          exportBtn.textContent = "✓ Video Ready";
        } catch (err) {
          console.warn("Video export error:", err);
          exportBtn.textContent = "⚠️ Export Failed";
        } finally {
          exportBtn.disabled = false;
        }
      });
    }
  }
}

window.AxiomVideoStudio = AxiomVideoStudio;
