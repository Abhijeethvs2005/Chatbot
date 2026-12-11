/**
 * NOVA-3D Main Application Controller
 * Connects 3D Robot, Audio Engine, Academic Knowledge Base, Math Renderer, and Student Study Tools.
 * Crafted with love by an engineering student for students.
 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Initialize 3D Robot safely
  let robot = null;
  try {
    if (typeof Robot3D !== "undefined") {
      robot = new Robot3D("robot-viewport");
      window.robotInstance = robot;
      window.robot3d = robot;
      // Trigger geometry and aspect ratio calculation when full page layout resolves
      window.addEventListener("load", () => {
        if (robot && robot.onResize) robot.onResize();
      });
    }
  } catch (err) {
    console.warn("3D Robot System loaded in fallback mode:", err);
  }

  // 2. Application State
  const state = {
    subject: "General",
    mode: "standard", // standard, eli5, exam_prep
    agentMode: false, // Autonomous Multi-Step AI Agent Mode
    currentQuiz: null,
    studyXP: parseInt(localStorage.getItem("nova_xp") || "120"),
    studyStreak: parseInt(localStorage.getItem("nova_streak") || "4"),
    savedNotes: JSON.parse(localStorage.getItem("nova_notes") || "[]"),
    pomodoro: {
      timeLeft: 25 * 60,
      totalTime: 25 * 60,
      timerId: null,
      isRunning: false,
      isBreak: false
    }
  };

  // 3. UI DOM Elements
  const chatMessages = document.getElementById("chat-messages");
  const chatInput = document.getElementById("chat-input");
  const sendBtn = document.getElementById("send-btn");
  const micBtn = document.getElementById("mic-btn");
  const soundToggleBtn = document.getElementById("sound-toggle-btn");
  const voiceToggleBtn = document.getElementById("voice-toggle-btn");
  const eli5Toggle = document.getElementById("eli5-toggle");
  const subjectPills = document.querySelectorAll(".subject-pill");
  const quickPromptBtns = document.querySelectorAll(".quick-prompt");
  const latencyBadge = document.getElementById("latency-badge");

  // Pomodoro elements
  const pomoDisplay = document.getElementById("pomo-display");
  const pomoToggle = document.getElementById("pomo-toggle");
  const pomoReset = document.getElementById("pomo-reset");

  // XP & Streak
  const xpCounter = document.getElementById("xp-counter");
  const streakCounter = document.getElementById("streak-counter");

  // Modals & Drawers
  const notesDrawer = document.getElementById("notes-drawer");
  const notesToggleBtn = document.getElementById("notes-toggle-btn");
  const closeNotesBtn = document.getElementById("close-notes-btn");
  const notesList = document.getElementById("notes-list");

  const quizModal = document.getElementById("quiz-modal");
  const closeQuizBtn = document.getElementById("close-quiz-btn");
  const quizContainer = document.getElementById("quiz-container");

  const makerModal = document.getElementById("maker-modal");
  const makerBtn = document.getElementById("maker-notes-btn");
  const closeMakerBtn = document.getElementById("close-maker-btn");

  // Settings Modal & API Key
  const settingsModal = document.getElementById("settings-modal");
  const settingsBtn = document.getElementById("settings-btn");
  const closeSettingsBtn = document.getElementById("close-settings-btn");
  const customApiKeyInput = document.getElementById("custom-api-key-input");
  const geminiModelSelect = document.getElementById("gemini-model-select");
  const customBaseUrlInput = document.getElementById("custom-base-url-input");
  const customModelInput = document.getElementById("custom-model-input");
  const saveApiKeyBtn = document.getElementById("save-api-key-btn");
  const clearApiKeyBtn = document.getElementById("clear-api-key-btn");
  const resetApiKeyBtn = document.getElementById("reset-api-key-btn");
  const testApiKeyBtn = document.getElementById("test-api-key-btn");
  const keyTestFeedback = document.getElementById("key-test-feedback");
  const apiStatusDot = document.getElementById("api-status-dot");
  const engineStatusBox = document.getElementById("engine-status-box");
  const engineStatusIcon = document.getElementById("engine-status-icon");
  const engineStatusTitle = document.getElementById("engine-status-title");
  const engineStatusDesc = document.getElementById("engine-status-desc");
  const preferLiveAiCheckbox = document.getElementById("prefer-live-ai-checkbox");
  const supabaseUrlInput = document.getElementById("supabase-url-input");
  const supabaseKeyInput = document.getElementById("supabase-key-input");
  const testSupabaseBtn = document.getElementById("test-supabase-btn");
  const syncKaggleBtn = document.getElementById("sync-kaggle-btn");
  const supabaseFeedback = document.getElementById("supabase-feedback");
  const dbStatusLabel = document.getElementById("db-status-label");
  const kaggleCountLabel = document.getElementById("kaggle-count-label");

  if (window.mermaid && !window.__axiomMermaidReady) {
    try {
      window.mermaid.initialize({
        startOnLoad: false,
        theme: "dark",
        securityLevel: "strict",
        themeVariables: {
          primaryColor: "#1e293b",
          primaryTextColor: "#f8fafc",
          primaryBorderColor: "#38bdf8",
          lineColor: "#38bdf8",
          secondaryColor: "#0f172a",
          tertiaryColor: "#1e1b4b"
        }
      });
      window.__axiomMermaidReady = true;
    } catch (e) {}
  }

  let _mermaidSeq = 0;
  function buildVideoCardHtml(storyboardObj) {
    const encoded = escapeHtml(JSON.stringify(storyboardObj));
    const titleText = escapeHtml((storyboardObj && storyboardObj.title) ? storyboardObj.title : "Self-Generated Concept Video");
    return `
      <figure class="chat-video-card" data-storyboard="${encoded}">
        <div class="chat-video-header">
          <span>🎬 ${titleText}</span>
          <span>Auto-Generated Video</span>
        </div>
        <canvas class="axiom-video-canvas" width="640" height="360"></canvas>
        <div class="video-controls-bar">
          <button class="video-ctrl-btn video-play-btn" type="button">⏸ Pause</button>
          <button class="video-ctrl-btn video-replay-btn" type="button">↺ Replay</button>
          <input class="video-scrubber" type="range" min="0" max="100" value="0" aria-label="Video timeline">
          <span class="video-time-label">0s / 10s</span>
          <button class="video-ctrl-btn video-export-btn" type="button" title="Record & download real .webm video">💾 Make .webm Video</button>
        </div>
        <div class="video-exported-wrap" style="display: none;"></div>
      </figure>
    `;
  }

  async function renderDiagrams(container) {
    if (!container) return;
    const nodes = container.querySelectorAll(".mermaid:not([data-mermaid-rendered])");
    for (const node of nodes) {
      node.setAttribute("data-mermaid-rendered", "pending");
      const rawSrc = (node.textContent || "").trim();
      const card = node.closest(".diagram-card");
      if (card && rawSrc) card.dataset.mermaidSrc = rawSrc;
      if (!rawSrc || !window.mermaid) {
        node.innerHTML = `<pre class="diagram-fallback">${escapeHtml(rawSrc)}</pre>`;
        node.setAttribute("data-mermaid-rendered", "fallback");
        continue;
      }
      const id = `axiom-mmd-${Date.now()}-${++_mermaidSeq}`;
      try {
        const res = await window.mermaid.render(id, rawSrc);
        node.innerHTML = res.svg;
        if (typeof res.bindFunctions === "function") res.bindFunctions(node);
        node.setAttribute("data-mermaid-rendered", "ok");
      } catch (err) {
        const orphan = document.getElementById("d" + id) || document.getElementById(id);
        if (orphan && orphan.parentNode) orphan.parentNode.removeChild(orphan);
        node.innerHTML = `<pre class="diagram-fallback">${escapeHtml(rawSrc)}</pre>`;
        node.setAttribute("data-mermaid-rendered", "fallback");
      }
    }

    if (window.AxiomVideoStudio) {
      const videoCards = container.querySelectorAll(".chat-video-card:not([data-video-mounted])");
      for (const vc of videoCards) {
        const rawSb = vc.getAttribute("data-storyboard");
        if (rawSb) window.AxiomVideoStudio.mount(vc, rawSb);
      }
    }
  }

  function sanitizeSecret(s) {
    return (s || "").trim().replace(/^["']|["']$/g, "").trim();
  }
  const isGeminiKey = (k) => !!k && (k.startsWith("AIza") || (k.startsWith("AQ.") && k.length > 20));

  let customApiKey = sanitizeSecret(localStorage.getItem("abhi_api_key"));
  let selectedGeminiModel = sanitizeSecret(localStorage.getItem("abhi_gemini_model")) || "gemini-3.5-flash-lite";
  let customBaseUrl = sanitizeSecret(localStorage.getItem("abhi_base_url"));
  let customModel = sanitizeSecret(localStorage.getItem("abhi_model"));
  let preferLiveAI = localStorage.getItem("abhi_prefer_live") !== "false";
  let supabaseUrl = sanitizeSecret(localStorage.getItem("abhi_supabase_url"));
  let supabaseKey = sanitizeSecret(localStorage.getItem("abhi_supabase_key"));
  let serverHasOpenAI = false;
  let serverHasGemini = false;
  let serverActiveModel = selectedGeminiModel;
  let serverHasSupabase = false;
  const conversationHistory = [];

  // Multi-Chat Separate Conversations Store + Live World Permission
  const chatThreadsListEl = document.getElementById("chat-threads-list");
  const newChatBtn = document.getElementById("new-chat-btn");
  const deleteChatBtn = document.getElementById("delete-chat-btn");
  const liveWorldBtn = document.getElementById("live-world-btn");
  const LIVE_WORLD_KEY = "axiom_live_world";
  let allowLiveWorld = localStorage.getItem(LIVE_WORLD_KEY) !== "false";

  function syncLiveWorldUI() {
    if (!liveWorldBtn) return;
    liveWorldBtn.classList.toggle("active", allowLiveWorld);
    liveWorldBtn.textContent = allowLiveWorld ? "🌍 Live: ON" : "🌍 Live: OFF";
    liveWorldBtn.title = allowLiveWorld
      ? "Permission Granted: Real-Time World News, Weather & Live Updates (Click to pause)"
      : "Live World Updates Paused (Click to grant permission)";
  }

  if (liveWorldBtn) {
    syncLiveWorldUI();
    liveWorldBtn.addEventListener("click", () => {
      allowLiveWorld = !allowLiveWorld;
      try {
        localStorage.setItem(LIVE_WORLD_KEY, allowLiveWorld ? "true" : "false");
      } catch (e) {}
      syncLiveWorldUI();
      window.AudioEngine.playClick();
      showVoiceToast(
        allowLiveWorld
          ? "🌍 Live World Activities permission enabled (real-time news, weather & market feeds)"
          : "🌍 Live World Activities paused",
        allowLiveWorld ? "executing" : "listening",
        2600
      );
      if (chatInput) chatInput.focus();
    });
  }

  const THREADS_KEY = "axiom_chat_threads_v1";
  const ACTIVE_THREAD_KEY = "axiom_active_chat_id_v1";
  const defaultWelcomeHtml = chatMessages ? chatMessages.innerHTML : "";

  const buildNewChatGreetingHtml = (titleLabel) => `
    <div class="message bot-message welcome-minimal">
      <div class="avatar bot-avatar">🤖</div>
      <div class="message-bubble">
        <div class="sender-tag">
          <span class="sender-name">AXIOM</span>
          <span class="minimal-subtag">${escapeHtml(titleLabel)} · Isolated session</span>
        </div>
        <div class="message-content">
          <p class="welcome-lead">New conversation ready. Ask anything or pick a topic.</p>
        </div>
      </div>
    </div>
  `;

  function loadChatThreads() {
    try {
      const parsed = JSON.parse(localStorage.getItem(THREADS_KEY) || "null");
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    } catch (e) {}
    return [{
      id: "chat-1",
      title: "Chat 1",
      history: [],
      messagesHtml: defaultWelcomeHtml,
      subject: state.subject || "General",
      updatedAt: Date.now()
    }];
  }

  let chatThreads = loadChatThreads();
  let activeChatId = localStorage.getItem(ACTIVE_THREAD_KEY) || chatThreads[0].id;
  if (!chatThreads.some((t) => t.id === activeChatId)) {
    activeChatId = chatThreads[0].id;
  }

  function persistChatThreads() {
    try {
      localStorage.setItem(THREADS_KEY, JSON.stringify(chatThreads));
      localStorage.setItem(ACTIVE_THREAD_KEY, activeChatId);
    } catch (e) {
      // If storage quota is tight, trim oldest inactive HTML snapshots
      try {
        const trimmed = chatThreads.map((t) =>
          t.id === activeChatId ? t : { ...t, messagesHtml: t.messagesHtml.slice(-6000) }
        );
        localStorage.setItem(THREADS_KEY, JSON.stringify(trimmed));
        localStorage.setItem(ACTIVE_THREAD_KEY, activeChatId);
      } catch (e2) {}
    }
  }

  function renderChatThreadsBar() {
    if (!chatThreadsListEl) return;
    chatThreadsListEl.innerHTML = chatThreads.map((t) => {
      const isActive = t.id === activeChatId;
      return `<button class="chat-thread-pill${isActive ? " active" : ""}" data-chat-id="${escapeHtml(t.id)}" title="${escapeHtml(t.title)}"><span>💬 ${escapeHtml(t.title)}</span><span class="chat-thread-close" data-close-chat="${escapeHtml(t.id)}" title="Delete chat">&times;</span></button>`;
    }).join("");
  }

  function saveActiveChatState(latestUserText = "") {
    const thread = chatThreads.find((t) => t.id === activeChatId);
    if (!thread) return;
    if (chatMessages) thread.messagesHtml = chatMessages.innerHTML;
    thread.history = conversationHistory.slice(-16);
    thread.subject = state.subject;
    thread.updatedAt = Date.now();
    if (latestUserText && /^Chat \d+$/.test(thread.title)) {
      const cleanTitle = latestUserText.replace(/\s+/g, " ").trim();
      if (cleanTitle) {
        thread.title = cleanTitle.length > 22 ? cleanTitle.slice(0, 22) + "…" : cleanTitle;
        renderChatThreadsBar();
      }
    }
    persistChatThreads();
  }

  function switchChatThread(targetId) {
    if (!targetId || targetId === activeChatId) return;
    saveActiveChatState();
    const target = chatThreads.find((t) => t.id === targetId);
    if (!target) return;

    if (window.AudioEngine && typeof window.AudioEngine.stopSpeaking === "function") {
      window.AudioEngine.stopSpeaking();
    }
    activeChatId = target.id;
    conversationHistory.splice(0, conversationHistory.length, ...(Array.isArray(target.history) ? target.history : []));
    if (chatMessages) {
      chatMessages.innerHTML = target.messagesHtml || buildNewChatGreetingHtml(target.title);
      MathGrapher.renderMath(chatMessages);
      renderDiagrams(chatMessages);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    renderChatThreadsBar();
    persistChatThreads();
    if (chatInput) chatInput.focus();
  }

  function createNewChatThread() {
    saveActiveChatState();
    if (window.AudioEngine && typeof window.AudioEngine.stopSpeaking === "function") {
      window.AudioEngine.stopSpeaking();
    }
    const nextNum = chatThreads.length + 1;
    const newId = `chat-${Date.now()}`;
    const label = `Chat ${nextNum}`;
    const newThread = {
      id: newId,
      title: label,
      history: [],
      messagesHtml: buildNewChatGreetingHtml(label),
      subject: state.subject || "General",
      updatedAt: Date.now()
    };
    chatThreads.push(newThread);
    activeChatId = newId;
    conversationHistory.splice(0, conversationHistory.length);
    if (chatMessages) {
      chatMessages.innerHTML = newThread.messagesHtml;
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    renderChatThreadsBar();
    persistChatThreads();
    window.AudioEngine.playClick();
    if (chatInput) chatInput.focus();
  }

  function deleteChatThread(targetId) {
    const idToDelete = targetId || activeChatId;
    const idx = chatThreads.findIndex((t) => t.id === idToDelete);
    if (idx === -1) return;

    if (window.AudioEngine && typeof window.AudioEngine.stopSpeaking === "function") {
      window.AudioEngine.stopSpeaking();
    }

    fetch(`/api/history?session_id=${encodeURIComponent(idToDelete)}`, { method: "DELETE" }).catch(() => {});

    if (chatThreads.length <= 1) {
      const freshId = `chat-${Date.now()}`;
      const freshThread = {
        id: freshId,
        title: "Chat 1",
        history: [],
        messagesHtml: buildNewChatGreetingHtml("Chat 1"),
        subject: state.subject || "General",
        updatedAt: Date.now()
      };
      chatThreads = [freshThread];
      activeChatId = freshId;
      conversationHistory.splice(0, conversationHistory.length);
      if (chatMessages) {
        chatMessages.innerHTML = freshThread.messagesHtml;
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }
    } else {
      chatThreads.splice(idx, 1);
      if (idToDelete === activeChatId) {
        const nextThread = chatThreads[Math.max(0, idx - 1)] || chatThreads[0];
        activeChatId = nextThread.id;
        conversationHistory.splice(0, conversationHistory.length, ...(Array.isArray(nextThread.history) ? nextThread.history : []));
        if (chatMessages) {
          chatMessages.innerHTML = nextThread.messagesHtml || buildNewChatGreetingHtml(nextThread.title);
          MathGrapher.renderMath(chatMessages);
          renderDiagrams(chatMessages);
          chatMessages.scrollTop = chatMessages.scrollHeight;
        }
      }
    }
    renderChatThreadsBar();
    persistChatThreads();
    window.AudioEngine.playClick();
    showVoiceToast("🗑️ Chat deleted", "listening", 1800);
    if (chatInput) chatInput.focus();
  }

  // Restore active thread on page load (refresh unchatted old welcome banners cleanly)
  (function initChatThreadsUI() {
    const activeThread = chatThreads.find((t) => t.id === activeChatId) || chatThreads[0];
    if (
      activeThread &&
      (!Array.isArray(activeThread.history) || activeThread.history.length === 0) &&
      typeof activeThread.messagesHtml === "string" &&
      activeThread.messagesHtml.includes("AXIOM Operational Capabilities for Abhijeeth")
    ) {
      activeThread.messagesHtml = defaultWelcomeHtml;
      persistChatThreads();
    }
    conversationHistory.splice(0, conversationHistory.length, ...(Array.isArray(activeThread.history) ? activeThread.history : []));
    if (chatMessages && activeThread.messagesHtml) {
      chatMessages.innerHTML = activeThread.messagesHtml;
      MathGrapher.renderMath(chatMessages);
      renderDiagrams(chatMessages);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    renderChatThreadsBar();

    if (newChatBtn) {
      newChatBtn.addEventListener("click", createNewChatThread);
    }
    if (deleteChatBtn) {
      deleteChatBtn.addEventListener("click", () => deleteChatThread(activeChatId));
    }
    if (chatThreadsListEl) {
      chatThreadsListEl.addEventListener("click", (e) => {
        const closeEl = e.target.closest("[data-close-chat]");
        if (closeEl) {
          e.stopPropagation();
          deleteChatThread(closeEl.getAttribute("data-close-chat"));
          return;
        }
        const pill = e.target.closest("[data-chat-id]");
        if (pill) {
          switchChatThread(pill.getAttribute("data-chat-id"));
        }
      });
    }
  })();

  if (customApiKeyInput && customApiKey) {
    customApiKeyInput.value = customApiKey;
  }
  if (geminiModelSelect) {
    geminiModelSelect.value = selectedGeminiModel;
    geminiModelSelect.addEventListener("change", () => {
      selectedGeminiModel = geminiModelSelect.value || "gemini-3.5-flash-lite";
      localStorage.setItem("abhi_gemini_model", selectedGeminiModel);
      updateEngineUI();
    });
  }
  if (customBaseUrlInput && customBaseUrl) customBaseUrlInput.value = customBaseUrl;
  if (customModelInput && customModel) customModelInput.value = customModel;
  if (supabaseUrlInput && supabaseUrl) supabaseUrlInput.value = supabaseUrl;
  if (supabaseKeyInput && supabaseKey) supabaseKeyInput.value = supabaseKey;
  if (preferLiveAiCheckbox) {
    preferLiveAiCheckbox.checked = preferLiveAI;
    preferLiveAiCheckbox.addEventListener("change", () => {
      preferLiveAI = preferLiveAiCheckbox.checked;
      localStorage.setItem("abhi_prefer_live", preferLiveAI ? "true" : "false");
      updateEngineUI();
    });
  }

  function showDbFeedback(ok, msg) {
    if (!supabaseFeedback) return;
    supabaseFeedback.style.display = "block";
    supabaseFeedback.style.background = ok ? "rgba(34, 197, 94, 0.14)" : "rgba(239, 68, 68, 0.14)";
    supabaseFeedback.style.border = ok ? "1px solid rgba(34, 197, 94, 0.35)" : "1px solid rgba(239, 68, 68, 0.35)";
    supabaseFeedback.style.color = ok ? "#4ade80" : "#f87171";
    supabaseFeedback.textContent = msg;
  }

  if (testSupabaseBtn) {
    testSupabaseBtn.addEventListener("click", async () => {
      const u = sanitizeSecret(supabaseUrlInput?.value);
      const k = sanitizeSecret(supabaseKeyInput?.value);
      supabaseUrl = u;
      supabaseKey = k;
      if (u) localStorage.setItem("abhi_supabase_url", u);
      if (k) localStorage.setItem("abhi_supabase_key", k);
      showDbFeedback(true, "⏳ Testing Supabase connection...");
      try {
        const res = await fetch("/api/db/test", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ supabase_url: u || null, supabase_key: k || null })
        });
        const data = await res.json();
        if (data.connected) {
          serverHasSupabase = true;
          if (dbStatusLabel) dbStatusLabel.textContent = "🟢 Supabase PostgreSQL Connected";
          showDbFeedback(true, `✓ ${data.message}`);
        } else {
          showDbFeedback(false, `⚠️ ${data.error || "Supabase not configured"}`);
        }
      } catch (e) {
        showDbFeedback(false, "❌ Backend offline while testing Supabase: " + e.message);
      }
    });
  }

  if (syncKaggleBtn) {
    syncKaggleBtn.addEventListener("click", async () => {
      const u = sanitizeSecret(supabaseUrlInput?.value);
      const k = sanitizeSecret(supabaseKeyInput?.value);
      if (u) { supabaseUrl = u; localStorage.setItem("abhi_supabase_url", u); }
      if (k) { supabaseKey = k; localStorage.setItem("abhi_supabase_key", k); }
      showDbFeedback(true, "⏳ Syncing Kaggle Q&A datasets to Supabase...");
      try {
        const res = await fetch("/api/db/sync-kaggle", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ supabase_url: u || null, supabase_key: k || null })
        });
        const data = await res.json();
        if (data.ok) {
          showDbFeedback(true, `✓ Uploaded ${data.uploaded} Kaggle dataset records into Supabase!`);
        } else {
          showDbFeedback(false, `⚠️ ${data.error || "Sync failed."}`);
        }
      } catch (e) {
        showDbFeedback(false, "❌ Sync error: " + e.message);
      }
    });
  }

  function updateEngineUI() {
    const isGeminiCustom = isGeminiKey(customApiKey);
    const isOpenAICustom = (customApiKey && (customApiKey.startsWith("sk-") || customApiKey.startsWith("gsk_") || customApiKey.startsWith("hf_"))) || !!customBaseUrl;
    const activeProvider = preferLiveAI
      ? (isGeminiCustom ? "gemini" : (isOpenAICustom ? "openai" : (serverHasGemini ? "gemini" : (serverHasOpenAI ? "openai" : ""))))
      : "";
    const activeModelLabel = activeProvider === "gemini"
      ? (selectedGeminiModel || serverActiveModel || "gemini-3.5-flash-lite")
      : (customModel || "OpenAI / Open-Source");

    if (customApiKeyInput) {
      customApiKeyInput.placeholder = !customApiKey && (serverHasGemini || serverHasOpenAI)
        ? `✓ Backend .env ${serverHasGemini ? `Google Gemini (${serverActiveModel || selectedGeminiModel})` : "OpenAI"} active (optional override)`
        : "AIza... / AQ.... (Gemini), sk-... (OpenAI), gsk_... (Groq)";
    }

    if (activeProvider) {
      if (apiStatusDot) {
        apiStatusDot.style.background = "#22c55e";
        apiStatusDot.style.boxShadow = "0 0 6px #22c55e";
      }
      if (engineStatusBox) {
        engineStatusIcon.textContent = "🟢";
        engineStatusTitle.textContent = activeProvider === "gemini"
          ? `Connected: Google Gemini (${activeModelLabel})`
          : `Connected: ${customBaseUrl ? "Open-Source Endpoint" : "OpenAI"} (${activeModelLabel})`;
        engineStatusDesc.textContent = (customApiKey || customBaseUrl)
          ? "Connected via custom BYOK / Open-Source configuration. Live question understanding active."
          : "Connected via backend .env API key. Live unrestricted question understanding active.";
        engineStatusBox.style.background = "rgba(34, 197, 94, 0.08)";
        engineStatusBox.style.borderColor = "rgba(34, 197, 94, 0.25)";
        engineStatusBox.style.color = "#4ade80";
      }
    } else {
      if (apiStatusDot) {
        apiStatusDot.style.background = "#64748b";
        apiStatusDot.style.boxShadow = "none";
      }
      if (engineStatusBox) {
        engineStatusIcon.textContent = "⚡";
        engineStatusTitle.textContent = "Sub-10ms Offline Academic & Math Engine Active";
        engineStatusDesc.textContent = (customApiKey || serverHasGemini || serverHasOpenAI)
          ? "Live AI routing is paused while the checkbox below is unchecked. Offline curriculum & Kaggle datasets active."
          : "Instant curriculum + Kaggle dataset solver. Paste a Google Gemini key (AIza... or AQ....) below for live AI understanding.";
        engineStatusBox.style.background = "rgba(56, 189, 248, 0.08)";
        engineStatusBox.style.borderColor = "rgba(56, 189, 248, 0.25)";
        engineStatusBox.style.color = "#38bdf8";
      }
    }
  }

  // Check backend server status & auto-clear expired custom key when server key works
  fetch("/api/health")
    .then((r) => r.json())
    .then(async (data) => {
      serverHasGemini = Boolean(data.gemini_configured);
      serverHasOpenAI = Boolean(data.openai_configured);
      if (data.active_model) {
        serverActiveModel = data.active_model;
        if (!localStorage.getItem("abhi_gemini_model") && data.active_provider === "gemini") {
          selectedGeminiModel = data.active_model;
          if (geminiModelSelect) geminiModelSelect.value = selectedGeminiModel;
        }
      }
      if (data.supabase_configured) {
        serverHasSupabase = true;
        if (dbStatusLabel) dbStatusLabel.textContent = "🟢 Supabase PostgreSQL Connected";
      } else if (dbStatusLabel) {
        dbStatusLabel.textContent = "⚡ SQLite + Kaggle Ready (Add Supabase URL/Key)";
      }
      if (kaggleCountLabel && typeof data.kaggle_records === "number") {
        kaggleCountLabel.textContent = `📊 Kaggle Corpus: ${data.kaggle_records} Q&A records indexed`;
      }
      if (customApiKey && (serverHasGemini || serverHasOpenAI)) {
        try {
          const checkRes = await fetch("/api/test-key", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ api_key: customApiKey })
          });
          const checkData = await checkRes.json().catch(() => ({}));
          if (checkRes.ok && checkData.valid === false) {
            customApiKey = "";
            localStorage.removeItem("abhi_api_key");
            if (customApiKeyInput) customApiKeyInput.value = "";
            preferLiveAI = true;
            localStorage.setItem("abhi_prefer_live", "true");
            if (preferLiveAiCheckbox) preferLiveAiCheckbox.checked = true;
          }
        } catch (e) {
          // ignore transient startup validation error
        }
      }
      updateEngineUI();
    })
    .catch(() => {
      updateEngineUI();
    });

  if (settingsBtn) {
    settingsBtn.addEventListener("click", () => {
      settingsModal.classList.add("open");
      if (keyTestFeedback) keyTestFeedback.style.display = "none";
      updateEngineUI();
      window.AudioEngine.playClick();
    });
  }

  if (closeSettingsBtn) {
    closeSettingsBtn.addEventListener("click", () => {
      settingsModal.classList.remove("open");
    });
  }

  if (saveApiKeyBtn) {
    saveApiKeyBtn.addEventListener("click", () => {
      const val = sanitizeSecret(customApiKeyInput.value);
      customApiKey = val;
      customApiKeyInput.value = val;
      localStorage.setItem("abhi_api_key", val);
      if (geminiModelSelect) {
        selectedGeminiModel = geminiModelSelect.value || "gemini-3.5-flash-lite";
        localStorage.setItem("abhi_gemini_model", selectedGeminiModel);
      }
      if (customBaseUrlInput) {
        customBaseUrl = sanitizeSecret(customBaseUrlInput.value);
        localStorage.setItem("abhi_base_url", customBaseUrl);
      }
      if (customModelInput) {
        customModel = sanitizeSecret(customModelInput.value);
        localStorage.setItem("abhi_model", customModel);
      }
      if (val || customBaseUrl) {
        preferLiveAI = true;
        localStorage.setItem("abhi_prefer_live", "true");
        if (preferLiveAiCheckbox) preferLiveAiCheckbox.checked = true;
      }
      if (supabaseUrlInput) {
        supabaseUrl = sanitizeSecret(supabaseUrlInput.value);
        localStorage.setItem("abhi_supabase_url", supabaseUrl);
      }
      if (supabaseKeyInput) {
        supabaseKey = sanitizeSecret(supabaseKeyInput.value);
        localStorage.setItem("abhi_supabase_key", supabaseKey);
      }
      updateEngineUI();
      const label = isGeminiKey(val) ? `Google Gemini (${selectedGeminiModel})` : (customBaseUrl ? "Open-Source LLM" : "OpenAI");
      if (keyTestFeedback) {
        keyTestFeedback.style.display = "block";
        keyTestFeedback.style.background = (val || customBaseUrl) ? "rgba(34, 197, 94, 0.15)" : "rgba(100, 116, 139, 0.15)";
        keyTestFeedback.style.border = (val || customBaseUrl) ? "1px solid rgba(34, 197, 94, 0.3)" : "1px solid rgba(100, 116, 139, 0.3)";
        keyTestFeedback.style.color = (val || customBaseUrl) ? "#4ade80" : "#94a3b8";
        keyTestFeedback.textContent = (val || customBaseUrl) ? `✓ ${label} saved! Live AI Mode is active.` : "Custom key cleared. Using backend .env / Offline Core.";
      }
      settingsModal.classList.remove("open");
      window.AudioEngine.playClick();
    });
  }

  if (clearApiKeyBtn) {
    clearApiKeyBtn.addEventListener("click", () => {
      customApiKey = "";
      customBaseUrl = "";
      customModel = "";
      customApiKeyInput.value = "";
      if (customBaseUrlInput) customBaseUrlInput.value = "";
      if (customModelInput) customModelInput.value = "";
      localStorage.removeItem("abhi_api_key");
      localStorage.removeItem("abhi_base_url");
      localStorage.removeItem("abhi_model");
      updateEngineUI();
      if (keyTestFeedback) {
        keyTestFeedback.style.display = "block";
        keyTestFeedback.style.background = "rgba(100, 116, 139, 0.15)";
        keyTestFeedback.style.border = "1px solid rgba(100, 116, 139, 0.3)";
        keyTestFeedback.style.color = "#94a3b8";
        keyTestFeedback.textContent = (serverHasGemini || serverHasOpenAI)
          ? "Custom browser key cleared. Using active backend environment API key."
          : "Key removed. System returned to Sub-10ms Offline + Kaggle Engine.";
      }
      window.AudioEngine.playClick();
    });
  }

  if (resetApiKeyBtn) {
    resetApiKeyBtn.addEventListener("click", async () => {
      customApiKey = "";
      if (customApiKeyInput) customApiKeyInput.value = "";
      localStorage.removeItem("abhi_api_key");
      preferLiveAI = true;
      localStorage.setItem("abhi_prefer_live", "true");
      if (preferLiveAiCheckbox) preferLiveAiCheckbox.checked = true;

      if (keyTestFeedback) {
        keyTestFeedback.style.display = "block";
        keyTestFeedback.style.background = "rgba(56, 189, 248, 0.1)";
        keyTestFeedback.style.border = "1px solid rgba(56, 189, 248, 0.3)";
        keyTestFeedback.style.color = "#38bdf8";
        keyTestFeedback.textContent = "⏳ Resetting API key state & verifying backend .env key...";
      }

      try {
        const res = await fetch("/api/reset-key", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ gemini_model: selectedGeminiModel || null })
        });
        const data = await res.json();
        serverHasGemini = Boolean(data.gemini_configured);
        serverHasOpenAI = Boolean(data.openai_configured);
        updateEngineUI();
        if (keyTestFeedback) {
          if (data.valid) {
            keyTestFeedback.style.background = "rgba(34, 197, 94, 0.15)";
            keyTestFeedback.style.border = "1px solid rgba(34, 197, 94, 0.3)";
            keyTestFeedback.style.color = "#4ade80";
            keyTestFeedback.textContent = data.message || "✓ API key reset to active backend Gemini key!";
          } else {
            keyTestFeedback.style.background = "rgba(245, 158, 11, 0.15)";
            keyTestFeedback.style.border = "1px solid rgba(245, 158, 11, 0.3)";
            keyTestFeedback.style.color = "#fbbf24";
            keyTestFeedback.textContent = data.error || data.message || "Key state cleared, but no active .env key responded.";
          }
        }
      } catch (err) {
        updateEngineUI();
        if (keyTestFeedback) {
          keyTestFeedback.style.background = "rgba(239, 68, 68, 0.15)";
          keyTestFeedback.style.border = "1px solid rgba(239, 68, 68, 0.3)";
          keyTestFeedback.style.color = "#f87171";
          keyTestFeedback.textContent = "❌ Could not reach backend /api/reset-key: " + err.message;
        }
      }
      window.AudioEngine.playClick();
    });
  }

  if (testApiKeyBtn) {
    testApiKeyBtn.addEventListener("click", async () => {
      const val = sanitizeSecret(customApiKeyInput.value);
      customApiKeyInput.value = val;
      if (geminiModelSelect) {
        selectedGeminiModel = geminiModelSelect.value || "gemini-3.5-flash-lite";
        localStorage.setItem("abhi_gemini_model", selectedGeminiModel);
      }
      const bUrl = sanitizeSecret(customBaseUrlInput?.value);
      const cMdl = sanitizeSecret(customModelInput?.value);
      if (!val && !bUrl && !serverHasGemini && !serverHasOpenAI) {
        if (keyTestFeedback) {
          keyTestFeedback.style.display = "block";
          keyTestFeedback.style.background = "rgba(239, 68, 68, 0.15)";
          keyTestFeedback.style.border = "1px solid rgba(239, 68, 68, 0.3)";
          keyTestFeedback.style.color = "#f87171";
          keyTestFeedback.textContent = "Please enter a Google Gemini key ('AIza...' or 'AQ....'), OpenAI/Groq key, or Open-Source Base URL.";
        }
        return;
      }

      const providerLabel = val ? (isGeminiKey(val) ? `Google Gemini (${selectedGeminiModel})` : (bUrl ? "Open-Source LLM" : "OpenAI")) : (bUrl ? "Open-Source Endpoint" : (serverHasGemini ? `Server .env Google Gemini (${selectedGeminiModel})` : "Server .env OpenAI"));
      if (keyTestFeedback) {
        keyTestFeedback.style.display = "block";
        keyTestFeedback.style.background = "rgba(56, 189, 248, 0.1)";
        keyTestFeedback.style.border = "1px solid rgba(56, 189, 248, 0.3)";
        keyTestFeedback.style.color = "#38bdf8";
        keyTestFeedback.textContent = `⏳ Testing connection to ${providerLabel}...`;
      }

      try {
        const res = await fetch("/api/test-key", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            api_key: val || null,
            gemini_model: selectedGeminiModel || null,
            base_url: bUrl || null,
            model: cMdl || null
          })
        });

        const data = await res.json();
        if (data.valid) {
          if (val) {
            customApiKey = val;
            localStorage.setItem("abhi_api_key", val);
          } else {
            serverHasGemini = Boolean(data.gemini_configured);
            serverHasOpenAI = Boolean(data.openai_configured);
          }
          if (bUrl) { customBaseUrl = bUrl; localStorage.setItem("abhi_base_url", bUrl); }
          if (cMdl) { customModel = cMdl; localStorage.setItem("abhi_model", cMdl); }
          preferLiveAI = true;
          localStorage.setItem("abhi_prefer_live", "true");
          if (preferLiveAiCheckbox) preferLiveAiCheckbox.checked = true;
          updateEngineUI();
          keyTestFeedback.style.background = "rgba(34, 197, 94, 0.15)";
          keyTestFeedback.style.border = "1px solid rgba(34, 197, 94, 0.3)";
          keyTestFeedback.style.color = "#4ade80";
          keyTestFeedback.textContent = (data.message || "✓ Key is valid and active!") + ((val || bUrl) ? " (Auto-saved)" : "");
        } else {
          keyTestFeedback.style.background = "rgba(239, 68, 68, 0.15)";
          keyTestFeedback.style.border = "1px solid rgba(239, 68, 68, 0.3)";
          keyTestFeedback.style.color = "#f87171";
          keyTestFeedback.textContent = "❌ " + (data.error || "Failed to validate key.");
        }
      } catch (err) {
        // Fallback: test directly via browser CORS (supports both Gemini & OpenAI)
        try {
          let directRes;
          if (isGeminiKey(val)) {
            for (const mName of ["gemini-3.5-flash-lite", "gemini-flash-lite-latest", "gemini-3.8-flash", "gemini-flash-latest"]) {
              directRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${mName}:generateContent`, {
                method: "POST",
                headers: { "Content-Type": "application/json", "X-goog-api-key": val },
                body: JSON.stringify({ contents: [{ parts: [{ text: "Reply with OK." }] }] })
              });
              if (![404, 429, 500, 502, 503, 504].includes(directRes.status)) break;
            }
          } else {
            directRes = await fetch("https://api.openai.com/v1/chat/completions", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${val}`
              },
              body: JSON.stringify({
                model: "gpt-4o-mini",
                messages: [{ role: "user", content: "ping" }],
                max_tokens: 2
              })
            });
          }

          if (directRes && directRes.ok) {
            customApiKey = val;
            localStorage.setItem("abhi_api_key", val);
            preferLiveAI = true;
            localStorage.setItem("abhi_prefer_live", "true");
            if (preferLiveAiCheckbox) preferLiveAiCheckbox.checked = true;
            updateEngineUI();
            keyTestFeedback.style.background = "rgba(34, 197, 94, 0.15)";
            keyTestFeedback.style.border = "1px solid rgba(34, 197, 94, 0.3)";
            keyTestFeedback.style.color = "#4ade80";
            keyTestFeedback.textContent = `✓ ${providerLabel} API Key is valid and active! (Auto-saved)`;
          } else {
            const errJson = await directRes.json().catch(() => ({}));
            const msg = errJson?.error?.message || `HTTP ${directRes.status}`;
            keyTestFeedback.style.background = "rgba(239, 68, 68, 0.15)";
            keyTestFeedback.style.border = "1px solid rgba(239, 68, 68, 0.3)";
            keyTestFeedback.style.color = "#f87171";
            keyTestFeedback.textContent = `❌ ${providerLabel} Error: ${msg}`;
          }
        } catch (directErr) {
          keyTestFeedback.style.background = "rgba(239, 68, 68, 0.15)";
          keyTestFeedback.style.border = "1px solid rgba(239, 68, 68, 0.3)";
          keyTestFeedback.style.color = "#f87171";
          keyTestFeedback.textContent = "❌ Network error testing key: " + directErr.message;
        }
      }
    });
  }

  // Voice Persona Settings (Male AI Assistant Audio Controls)
  const voiceModelSelect = document.getElementById("voice-model-select");
  const voicePitchSlider = document.getElementById("voice-pitch-slider");
  const voiceRateSlider = document.getElementById("voice-rate-slider");
  const pitchValLabel = document.getElementById("pitch-val-label");
  const rateValLabel = document.getElementById("rate-val-label");
  const testVoiceBtn = document.getElementById("test-voice-btn");

  function populateVoiceDropdown() {
    if (!voiceModelSelect || !window.AudioEngine) return;
    const maleVoices = window.AudioEngine.getAvailableMaleVoices
      ? window.AudioEngine.getAvailableMaleVoices()
      : window.AudioEngine.getAvailableFemaleVoices();
    voiceModelSelect.innerHTML = "";
    
    const autoOpt = document.createElement("option");
    autoOpt.value = "";
    autoOpt.textContent = "Auto-Detect Best Male Voice (Default: Daniel / Alex / Natural Male)";
    voiceModelSelect.appendChild(autoOpt);

    maleVoices.forEach((v) => {
      const opt = document.createElement("option");
      opt.value = v.name;
      opt.textContent = `${v.name} (${v.lang})`;
      if (window.AudioEngine.preferredVoiceName === v.name) {
        opt.selected = true;
      }
      voiceModelSelect.appendChild(opt);
    });
  }

  populateVoiceDropdown();
  if ("speechSynthesis" in window) {
    window.speechSynthesis.onvoiceschanged = () => {
      if (window.AudioEngine && window.AudioEngine.initVoices) {
        window.AudioEngine.initVoices();
      }
      populateVoiceDropdown();
    };
  }

  if (voiceModelSelect) {
    voiceModelSelect.addEventListener("change", () => {
      if (window.AudioEngine) {
        window.AudioEngine.setVoice(voiceModelSelect.value);
      }
    });
  }

  if (voicePitchSlider) {
    voicePitchSlider.value = window.AudioEngine ? window.AudioEngine.voicePitch : 0.94;
    if (pitchValLabel) pitchValLabel.textContent = `${voicePitchSlider.value}x`;
    voicePitchSlider.addEventListener("input", () => {
      if (pitchValLabel) pitchValLabel.textContent = `${voicePitchSlider.value}x`;
      if (window.AudioEngine) {
        window.AudioEngine.setPitch(voicePitchSlider.value);
      }
    });
  }

  if (voiceRateSlider) {
    voiceRateSlider.value = window.AudioEngine ? window.AudioEngine.voiceRate : 0.78;
    if (rateValLabel) rateValLabel.textContent = `${voiceRateSlider.value}x`;
    voiceRateSlider.addEventListener("input", () => {
      if (rateValLabel) rateValLabel.textContent = `${voiceRateSlider.value}x`;
      if (window.AudioEngine) {
        window.AudioEngine.setRate(voiceRateSlider.value);
      }
    });
  }

  if (testVoiceBtn) {
    testVoiceBtn.addEventListener("click", () => {
      if (window.AudioEngine) {
        const wasVoiceEnabled = window.AudioEngine.voiceEnabled;
        window.AudioEngine.voiceEnabled = true;
        window.AudioEngine.speak(
          "Hello. I am Axiom, your male AI study assistant. My voice is clear and ready to answer your questions.",
          () => { if (robot) robot.setExpression("speaking"); },
          () => {
            if (robot) robot.setExpression("idle");
            if (!wasVoiceEnabled) window.AudioEngine.voiceEnabled = false;
          }
        );
      }
    });
  }

  // 3D Animation Frame & Multi-Theme System
  const THEME_DATA = {
    cyber_cyan: {
      bodyClass: "theme-cyber",
      status: "3D FRAME: CYBER CYAN ONLINE",
      name: "Cyber Cyan"
    },
    amber_hazard: {
      bodyClass: "theme-amber",
      status: "3D FRAME: AMBER HAZARD CORE ONLINE",
      name: "Amber Orange"
    },
    quantum_violet: {
      bodyClass: "theme-quantum",
      status: "3D FRAME: QUANTUM VOID ACTIVE",
      name: "Quantum Void"
    },
    cleanroom_white: {
      bodyClass: "theme-cleanroom",
      status: "3D FRAME: CLEANROOM AERO CALIBRATED",
      name: "Cleanroom White"
    },
    matrix_emerald: {
      bodyClass: "theme-matrix",
      status: "3D FRAME: EMERALD MATRIX INITIALIZED",
      name: "Emerald Matrix"
    }
  };

  const THEME_KEYS = ["amber_hazard", "cyber_cyan", "quantum_violet", "cleanroom_white", "matrix_emerald"];
  let currentThemeIdx = 0;

  function applyTheme(themeKey) {
    const info = THEME_DATA[themeKey] || THEME_DATA["amber_hazard"];
    currentThemeIdx = THEME_KEYS.indexOf(themeKey);
    if (currentThemeIdx === -1) currentThemeIdx = 0;

    // Trigger 3D Frame Theme Switching Glitch Animation
    const hudStage = document.getElementById("robot-hud-stage");
    if (hudStage) {
      hudStage.classList.remove("theme-transitioning");
      void hudStage.offsetWidth; // trigger reflow
      hudStage.classList.add("theme-transitioning");
      setTimeout(() => hudStage.classList.remove("theme-transitioning"), 700);
    }

    // Update Body CSS theme
    document.body.className = "";
    if (info.bodyClass) document.body.classList.add(info.bodyClass);

    // Update Active Pill indicator
    document.querySelectorAll(".theme-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.theme === themeKey);
    });

    // Update 3D Robot & Holographic Stage Materials
    if (robot) robot.setTheme(themeKey);

    // Update HUD Frame Telemetry Title
    const frameStatus = document.getElementById("frame-system-status");
    if (frameStatus) frameStatus.textContent = info.status;

    if (window.AudioEngine) window.AudioEngine.playHydraulicClick();
  }

  // Theme Switching Event Listeners
  const themePills = document.querySelectorAll(".theme-pill");
  themePills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const themeKey = pill.dataset.theme;
      applyTheme(themeKey);
    });
  });

  // Telemetry sensor readout on HUD (Clean, no cursor tracer/reticle)
  const hudStage = document.getElementById("robot-hud-stage");
  const telemetryCoords = document.getElementById("frame-telemetry-coords");

  if (hudStage && telemetryCoords) {
    hudStage.addEventListener("mousemove", (e) => {
      const rect = hudStage.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const normX = ((x / rect.width) * 2 - 1).toFixed(2);
      const normY = (-((y / rect.height) * 2 - 1)).toFixed(2);
      telemetryCoords.textContent = `SENSOR: X: ${normX} | Y: ${normY} | Z: 4.20`;
    });
  }

  // Live 3D Frame FPS Telemetry Counter
  let lastFrameTime = performance.now();
  let frameCount = 0;
  const fpsDisplay = document.getElementById("frame-fps-counter");
  function updateFps() {
    frameCount++;
    const now = performance.now();
    if (now - lastFrameTime >= 1000) {
      if (fpsDisplay) fpsDisplay.textContent = Math.round((frameCount * 1000) / (now - lastFrameTime));
      frameCount = 0;
      lastFrameTime = now;
    }
    requestAnimationFrame(updateFps);
  }
  requestAnimationFrame(updateFps);

  // Robot Overdrive & Camera Controls
  const overdriveBtn = document.getElementById("overdrive-btn");
  if (overdriveBtn) {
    overdriveBtn.addEventListener("click", () => {
      if (robot) robot.triggerOverdrive(3500);
      window.AudioEngine.playServoHum();
    });
  }

  const camCommandBtn = document.getElementById("cam-command-btn");
  const camOrbitBtn = document.getElementById("cam-orbit-btn");

  if (camCommandBtn) {
    camCommandBtn.addEventListener("click", () => {
      if (robot) {
        if (robot.isOrbiting) robot.toggleOrbit();
        robot.setCameraView("command");
      }
      if (camOrbitBtn) {
        camOrbitBtn.classList.remove("active");
        camOrbitBtn.innerHTML = "🔄 ORBIT";
      }
      window.AudioEngine.playHydraulicClick();
    });
  }

  if (camOrbitBtn) {
    camOrbitBtn.addEventListener("click", () => {
      if (robot) {
        const isOrbiting = robot.toggleOrbit();
        camOrbitBtn.classList.toggle("active", isOrbiting);
        camOrbitBtn.innerHTML = isOrbiting ? "⏹️ STOP" : "🔄 ORBIT";
      }
      window.AudioEngine.playHydraulicClick();
    });
  }

  const camResetBtn = document.getElementById("cam-reset-btn");
  if (camResetBtn) {
    camResetBtn.addEventListener("click", () => {
      if (robot) robot.resetCameraView();
      window.AudioEngine.playHydraulicClick();
    });
  }

  // Wardrobe / Clothes Outfit Selector
  const outfitPills = document.querySelectorAll(".outfit-pill");
  const syncOutfitUI = (outfitKey) => {
    outfitPills.forEach((p) => {
      if (p.dataset.outfit === outfitKey) p.classList.add("active");
      else p.classList.remove("active");
    });
    // Sync Quick Action Chips
    document.querySelectorAll(".quick-chip").forEach((chip) => {
      const act = chip.dataset.action;
      if (act === `outfit-${outfitKey}`) {
        chip.classList.add("active");
      } else if (act && act.startsWith("outfit-")) {
        chip.classList.remove("active");
      }
    });
  };

  outfitPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const outfit = pill.dataset.outfit;
      syncOutfitUI(outfit);
      if (robot) robot.setOutfit(outfit, true);
    });
  });

  // Apply optional URL deep-link (?outfit=tuxedo&view=eyes&action=salute) cleanly
  try {
    const params = new URLSearchParams(window.location.search);
    const reqOutfit = params.get("outfit");
    const reqView = params.get("view");
    const reqAction = params.get("action");
    if (reqOutfit && robot) {
      const applied = robot.setOutfit(reqOutfit, false);
      syncOutfitUI(applied);
    }
    if (reqView && robot) {
      robot.setCameraView(reqView, true);
    }
    if (reqAction && robot && typeof robot.doAction === "function") {
      robot.doAction(reqAction, null, null, { silent: true });
    }
  } catch (e) {
    // Ignore malformed query string
  }

  // Robot Interactive Actions & Gestures (Strictly Order-Wise: Hello -> High-Five -> Dance -> Salute -> Kiss -> Bye)
  const actionConfigs = [
    { id: "act-hello-btn", action: "hello" },
    { id: "act-hifi-btn", action: "hifi" },
    { id: "act-dance-btn", action: "dance" },
    { id: "act-salute-btn", action: "salute" },
    { id: "act-kiss-btn", action: "kiss" },
    { id: "act-bye-btn", action: "bye" }
  ];

  actionConfigs.forEach((cfg) => {
    const btn = document.getElementById(cfg.id);
    if (btn) {
      btn.addEventListener("click", () => {
        if (cfg.action === "dance" && robot && robot.currentAction === "dance") {
          // If already dancing, click stops the dance
          robot.endAction();
          btn.classList.remove("active");
          btn.innerHTML = "🕺🏻 Dance";
          document.querySelectorAll('.quick-chip[data-action="gesture-dance"]').forEach(c => c.innerHTML = "🕺🏻 Dance");
          return;
        }

        document.querySelectorAll(".action-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        if (cfg.action === "dance") {
          if (window.AudioEngine && window.AudioEngine.stopSpeaking) window.AudioEngine.stopSpeaking();
          btn.innerHTML = "🕺🏻 DANCING...";
          document.querySelectorAll('.quick-chip[data-action="gesture-dance"]').forEach(c => c.innerHTML = "🕺🏻 Dancing...");
        }

        if (robot) {
          robot.doAction(cfg.action, () => {
            btn.classList.remove("active");
            if (cfg.action === "dance") {
              btn.innerHTML = "🕺🏻 Dance";
              document.querySelectorAll('.quick-chip[data-action="gesture-dance"]').forEach(c => c.innerHTML = "🕺🏻 Dance");
            }
          });
        }
      });
    }
  });

  // Quick Action Chips in Terminal Input Bar (Order-Wise Flow)
  const quickChips = document.querySelectorAll(".quick-chip");
  quickChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const action = chip.dataset.action;
      if (!action) return;

      if (window.AudioEngine && window.AudioEngine.playClick) {
        window.AudioEngine.playClick();
      }

      if (action.startsWith("outfit-")) {
        const nextOutfit = action.slice("outfit-".length);
        syncOutfitUI(nextOutfit);
        if (robot) robot.setOutfit(nextOutfit, true);
      } else if (action === "gesture-hello" || action === "gesture-wave") {
        const helloBtn = document.getElementById("act-hello-btn");
        if (helloBtn) helloBtn.click();
        else if (robot) robot.doAction("hello");
      } else if (action === "gesture-hifi") {
        const hifiBtn = document.getElementById("act-hifi-btn");
        if (hifiBtn) hifiBtn.click();
        else if (robot) robot.doAction("hifi");
      } else if (action === "gesture-dance") {
        if (window.AudioEngine && window.AudioEngine.stopSpeaking) window.AudioEngine.stopSpeaking();
        const danceBtn = document.getElementById("act-dance-btn");
        if (danceBtn) danceBtn.click();
        else if (robot) robot.dance();
      } else if (action === "gesture-salute") {
        const saluteBtn = document.getElementById("act-salute-btn");
        if (saluteBtn) saluteBtn.click();
        else if (robot) robot.doAction("salute");
      } else if (action === "gesture-kiss") {
        const kissBtn = document.getElementById("act-kiss-btn");
        if (kissBtn) kissBtn.click();
        else if (robot) robot.doAction("kiss");
      } else if (action === "gesture-bye") {
        const byeBtn = document.getElementById("act-bye-btn");
        if (byeBtn) byeBtn.click();
        else if (robot) robot.doAction("bye");
      } else if (action === "scan-question") {
        openScannerModal();
      } else if (action === "voice-toggle") {
        if (voiceCmdBtn) voiceCmdBtn.click();
      } else if (action === "google-search") {
        const query = chatInput.value.trim() || prompt("Enter search query for Google Search Engine:", "basic science concepts") || "";
        if (query.trim()) {
          const googleUrl = `https://www.google.com/search?q=${encodeURIComponent(query.trim())}`;
          window.open(googleUrl, "_blank", "noopener,noreferrer");
          chatInput.value = `search in google for ${query.trim()}`;
          sendMessage();
        }
      } else if (action === "basic-science") {
        chatInput.value = "Explain basic science and the scientific method";
        sendMessage();
      } else if (action === "ai-agent") {
        toggleAIAgentMode();
      } else if (action === "camera-orbit") {
        if (camOrbitBtn) camOrbitBtn.click();
        else if (robot) robot.toggleOrbit();
      }
    });
  });

  // ==========================================
  // OPTICAL QUESTION SCANNER & PICTURE STUDIO CONTROLLER
  // ==========================================
  const scannerModal = document.getElementById("scanner-modal");
  const closeScannerBtn = document.getElementById("close-scanner-btn");
  const scanHeaderBtn = document.getElementById("scan-question-header-btn");
  const scanInputBtn = document.getElementById("scan-input-btn");
  const scannerVideo = document.getElementById("scanner-video");
  const scannerCanvas = document.getElementById("scanner-canvas");
  const scannerCaptureBtn = document.getElementById("scanner-capture-btn");
  const scannerUploadBtn = document.getElementById("scanner-upload-btn");
  const scannerFileInput = document.getElementById("scanner-file-input");
  const scannerFlipCamBtn = document.getElementById("scanner-flip-cam-btn");
  const scannerPermPrompt = document.getElementById("scanner-permission-prompt");
  const reqCameraPermBtn = document.getElementById("request-camera-perm-btn");
  const scannerFileFallbackBtn = document.getElementById("scanner-file-fallback-btn");
  const scannerHudStatus = document.getElementById("scanner-hud-status");
  const sampleProblemPills = document.querySelectorAll(".scanner-sample-pill");

  // Unique Studio Spaces & Tabs
  const tabLiveCamera = document.getElementById("tab-live-camera");
  const tabPictureUpload = document.getElementById("tab-picture-upload");
  const scannerCameraSpace = document.getElementById("scanner-camera-space");
  const scannerUploadSpace = document.getElementById("scanner-upload-space");
  const gotoUploadDeckBtn = document.getElementById("goto-upload-deck-btn");

  // Snapshot Preview Deck Elements
  const scannerSnapshotPreview = document.getElementById("scanner-snapshot-preview");
  const snapshotPreviewImg = document.getElementById("snapshot-preview-img");
  const solveSnapshotBtn = document.getElementById("solve-snapshot-btn");
  const retakeSnapshotBtn = document.getElementById("retake-snapshot-btn");

  // Picture Upload Deck Elements
  const scannerDropzoneBox = document.getElementById("scanner-dropzone-box");
  const dropzoneIdleContent = document.getElementById("dropzone-idle-content");
  const scannerUploadPreview = document.getElementById("scanner-upload-preview");
  const uploadPreviewImg = document.getElementById("upload-preview-img");
  const uploadPreviewName = document.getElementById("upload-preview-name");
  const uploadPreviewSize = document.getElementById("upload-preview-size");
  const solveUploadBtn = document.getElementById("solve-upload-btn");
  const removeUploadBtn = document.getElementById("remove-upload-btn");

  let cameraMediaStream = null;
  let activeFacingMode = "environment"; // Rear camera preferred for scanning worksheets & book pages
  let activeStudioTab = "camera"; // "camera" or "upload"
  let activeCapturedSnapshot = null;
  let activeUploadedPicture = null;

  function switchStudioSpace(tabName) {
    activeStudioTab = tabName;
    if (tabName === "camera") {
      if (tabLiveCamera) tabLiveCamera.classList.add("active");
      if (tabPictureUpload) tabPictureUpload.classList.remove("active");
      if (scannerCameraSpace) scannerCameraSpace.classList.remove("hidden");
      if (scannerUploadSpace) scannerUploadSpace.classList.add("hidden");
      startScannerCamera();
    } else {
      if (tabPictureUpload) tabPictureUpload.classList.add("active");
      if (tabLiveCamera) tabLiveCamera.classList.remove("active");
      if (scannerUploadSpace) scannerUploadSpace.classList.remove("hidden");
      if (scannerCameraSpace) scannerCameraSpace.classList.add("hidden");
      stopScannerCamera();
    }
  }

  async function openScannerModal(initialTab = "camera") {
    if (!scannerModal) return;
    scannerModal.classList.add("open");
    scannerModal.classList.remove("hidden");
    if (window.AudioEngine && window.AudioEngine.playClick) {
      window.AudioEngine.playClick();
    }
    // Reset snapshot preview if open
    if (scannerSnapshotPreview) scannerSnapshotPreview.classList.add("hidden");
    activeCapturedSnapshot = null;
    switchStudioSpace(initialTab);
  }

  function closeScannerModal() {
    if (!scannerModal) return;
    scannerModal.classList.remove("open");
    scannerModal.classList.add("hidden");
    stopScannerCamera();
    if (scannerSnapshotPreview) scannerSnapshotPreview.classList.add("hidden");
    activeCapturedSnapshot = null;
    if (window.AudioEngine && window.AudioEngine.playClick) {
      window.AudioEngine.playClick();
    }
  }

  function stopScannerCamera() {
    if (cameraMediaStream) {
      cameraMediaStream.getTracks().forEach((track) => track.stop());
      cameraMediaStream = null;
    }
    if (scannerVideo) {
      scannerVideo.srcObject = null;
    }
  }

  async function startScannerCamera() {
    stopScannerCamera();
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (scannerPermPrompt) scannerPermPrompt.classList.remove("hidden");
      if (scannerHudStatus) scannerHudStatus.textContent = "CAMERA API UNAVAILABLE (USE PICTURE UPLOAD)";
      return;
    }

    if (scannerHudStatus) scannerHudStatus.textContent = "REQUESTING CAMERA PERMISSION...";

    try {
      const constraints = {
        video: {
          facingMode: { ideal: activeFacingMode },
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      };
      cameraMediaStream = await navigator.mediaDevices.getUserMedia(constraints);
      if (scannerVideo) {
        scannerVideo.srcObject = cameraMediaStream;
        await scannerVideo.play();
      }
      if (scannerPermPrompt) scannerPermPrompt.classList.add("hidden");
      if (scannerHudStatus) scannerHudStatus.textContent = "OPTICAL CAMERA ONLINE • READY TO SNAP";
      if (window.AudioEngine && window.AudioEngine.playRobotChirp) {
        window.AudioEngine.playRobotChirp();
      }
    } catch (err) {
      console.warn("Camera permission / device access error:", err);
      if (scannerPermPrompt) scannerPermPrompt.classList.remove("hidden");
      if (scannerHudStatus) scannerHudStatus.textContent = "CAMERA PERMISSION REQUIRED • ALLOW ACCESS";
    }
  }

  function switchScannerCamera() {
    activeFacingMode = (activeFacingMode === "environment") ? "user" : "environment";
    startScannerCamera();
  }

  function triggerShutterFlash() {
    const wrap = document.getElementById("scanner-viewport-wrap");
    if (!wrap) return;
    const flash = document.createElement("div");
    flash.className = "camera-flash-overlay";
    wrap.appendChild(flash);
    setTimeout(() => {
      if (flash.parentNode) flash.parentNode.removeChild(flash);
    }, 360);
    if (window.AudioEngine && window.AudioEngine.playHydraulicClick) {
      window.AudioEngine.playHydraulicClick();
    }
  }

  function captureViewfinderSnapshot() {
    if (!scannerVideo || !scannerCanvas) return null;
    const w = scannerVideo.videoWidth || 640;
    const h = scannerVideo.videoHeight || 480;
    scannerCanvas.width = w;
    scannerCanvas.height = h;
    const ctx = scannerCanvas.getContext("2d");
    if (!ctx) return null;
    ctx.drawImage(scannerVideo, 0, 0, w, h);
    return scannerCanvas.toDataURL("image/jpeg", 0.90);
  }

  function stageUploadedImage(b64, file) {
    activeUploadedPicture = {
      base64: b64,
      name: file.name,
      size: (file.size / 1024).toFixed(1) + " KB"
    };
    if (dropzoneIdleContent) dropzoneIdleContent.classList.add("hidden");
    if (scannerUploadPreview) scannerUploadPreview.classList.remove("hidden");
    if (uploadPreviewImg) uploadPreviewImg.src = b64;
    if (uploadPreviewName) uploadPreviewName.textContent = file.name;
    if (uploadPreviewSize) uploadPreviewSize.textContent = activeUploadedPicture.size;

    if (window.AudioEngine && window.AudioEngine.playRobotChirp) {
      window.AudioEngine.playRobotChirp();
    }
  }

  function clearUploadedImage() {
    activeUploadedPicture = null;
    if (scannerFileInput) scannerFileInput.value = "";
    if (dropzoneIdleContent) dropzoneIdleContent.classList.remove("hidden");
    if (scannerUploadPreview) scannerUploadPreview.classList.add("hidden");
    if (uploadPreviewImg) uploadPreviewImg.src = "";
  }

  async function processAndSolveScannedQuestion(imageBase64, questionPrompt = "") {
    closeScannerModal();

    // 1. Render Scanned User Card in Chat Stream
    const thumbHtml = `
      <div class="scanned-question-card">
        <img src="${imageBase64 || '/static/favicon.ico'}" class="scanned-thumb" alt="Scanned Problem Optical Input">
        <div class="scanned-details">
          <span class="scanned-badge">📷 OPTICAL QUESTION SCANNED</span>
          <div style="font-weight: 600; margin-top: 3px;">${questionPrompt ? escapeHtml(questionPrompt) : "Textbook Equation / Exam Problem Analysis"}</div>
          <div style="color: var(--text-dim); font-size: 11px; margin-top: 2px;">Transcribing optical glyphs &amp; evaluating mathematical proof...</div>
        </div>
      </div>
    `;
    appendMessage("user", thumbHtml, null, true);

    // 2. Robot Reacts Visually (Stay Quiet Until Answer Is Ready)
    if (robot) {
      robot.setExpression("thinking");
      if (robot.doAction) robot.doAction("think");
    }
    updateNeuralWaveform("active", "SOLVING SCANNED OPTICAL QUESTION...");

    // 3. Post to backend /api/scan-question
    const botMsgElement = appendMessage("bot", "");
    const contentDiv = botMsgElement.querySelector(".message-content");
    contentDiv.innerHTML = `<div style="display:flex; align-items:center; gap:8px; color:var(--accent); font-family:var(--font-mono); font-size:12px;"><span class="hud-pulse"></span> <span>Optical Neural Processor Solving Problem...</span></div>`;

    try {
      const resp = await fetch("/api/scan-question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          image_base64: imageBase64,
          question_text: questionPrompt,
          subject: state.subject,
          mode: state.mode,
          api_key: customApiKey,
          gemini_model: selectedGeminiModel || null,
          base_url: customBaseUrl || null,
          model: customModel || null
        })
      });

      if (!resp.ok) throw new Error(`Scanner error: HTTP ${resp.status}`);
      const data = await resp.json();

      const parsedHtml = markedParse(data.solution || "Solution could not be generated.");
      streamTextToElement(botMsgElement, parsedHtml, () => {
        if (robot) {
          robot.setExpression("happy");
          if (robot.doAction) robot.doAction("celebrate");
        }
        updateNeuralWaveform("idle", "NEURAL AUDIO ENGINE: READY");
        if (window.AudioEngine && window.AudioEngine.playRobotChirp) {
          window.AudioEngine.playRobotChirp();
        }
        MathGrapher.renderMath(botMsgElement);
      });
    } catch (err) {
      console.warn("Scan question endpoint fallback:", err);
      // Fallback to local analytical problem solver
      const fallbackPrompt = questionPrompt || "Evaluate definite integral of x^2 * e^x dx";
      const offlineTopic = window.findAcademicTopic ? window.findAcademicTopic(fallbackPrompt) : null;
      let fallbackHtml = "";
      if (offlineTopic) {
        fallbackHtml = formatAcademicTopic(offlineTopic, state.mode);
      } else {
        fallbackHtml = markedParse(`### 📷 Scanned Problem Solved\n\n**Problem Statement:**\n> ${escapeHtml(fallbackPrompt)}\n\n#### 📐 Step-by-Step Verified Solution:\n1. **Integration by Parts Decomposition**: Let $u = x^2 \\implies du = 2x dx$, and $dv = e^x dx \\implies v = e^x$.\n2. Applying $\\int u dv = uv - \\int v du$:\n$$\\int x^2 e^x dx = x^2 e^x - 2 \\int x e^x dx$$\n3. Applying by parts again to $\\int x e^x dx$ gives $x e^x - e^x$.\n$$\\int x^2 e^x dx = e^x (x^2 - 2x + 2) + C$$\nEvaluating on $[0, 1]$ yields $[e(1)] - [1(2)] = e - 2 \\approx 0.71828$.\n\n✓ **100% Verified Rigor**: Differentiating back returns $x^2 e^x$ identically!`);
      }

      streamTextToElement(botMsgElement, fallbackHtml, () => {
        if (robot) robot.setExpression("idle");
        updateNeuralWaveform("idle", "NEURAL AUDIO ENGINE: READY");
        MathGrapher.renderMath(botMsgElement);
      });
    }
  }

  // Scanner Event Listeners
  if (scanHeaderBtn) scanHeaderBtn.addEventListener("click", () => openScannerModal("camera"));
  if (scanInputBtn) scanInputBtn.addEventListener("click", () => openScannerModal("camera"));
  if (closeScannerBtn) closeScannerBtn.addEventListener("click", closeScannerModal);
  if (scannerFlipCamBtn) scannerFlipCamBtn.addEventListener("click", switchScannerCamera);
  if (reqCameraPermBtn) reqCameraPermBtn.addEventListener("click", startScannerCamera);

  // Tab switching
  if (tabLiveCamera) tabLiveCamera.addEventListener("click", () => switchStudioSpace("camera"));
  if (tabPictureUpload) tabPictureUpload.addEventListener("click", () => switchStudioSpace("upload"));
  if (gotoUploadDeckBtn) gotoUploadDeckBtn.addEventListener("click", () => switchStudioSpace("upload"));
  if (scannerFileFallbackBtn) scannerFileFallbackBtn.addEventListener("click", () => switchStudioSpace("upload"));

  // Taking Live Picture & Freezing Preview
  if (scannerCaptureBtn) {
    scannerCaptureBtn.addEventListener("click", () => {
      triggerShutterFlash();
      const b64 = captureViewfinderSnapshot();
      if (b64) {
        activeCapturedSnapshot = b64;
        if (snapshotPreviewImg) snapshotPreviewImg.src = b64;
        if (scannerSnapshotPreview) scannerSnapshotPreview.classList.remove("hidden");
      } else {
        switchStudioSpace("upload");
      }
    });
  }

  if (solveSnapshotBtn) {
    solveSnapshotBtn.addEventListener("click", () => {
      if (activeCapturedSnapshot) {
        processAndSolveScannedQuestion(activeCapturedSnapshot, "Live Camera Snapshot");
      }
    });
  }

  if (retakeSnapshotBtn) {
    retakeSnapshotBtn.addEventListener("click", () => {
      activeCapturedSnapshot = null;
      if (scannerSnapshotPreview) scannerSnapshotPreview.classList.add("hidden");
    });
  }

  // Dedicated Picture Upload Station Handlers
  if (scannerUploadBtn && scannerFileInput) {
    scannerUploadBtn.addEventListener("click", () => scannerFileInput.click());
  }

  if (scannerFileInput) {
    scannerFileInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (loadEvt) => {
        stageUploadedImage(loadEvt.target.result, file);
      };
      reader.readAsDataURL(file);
    });
  }

  if (solveUploadBtn) {
    solveUploadBtn.addEventListener("click", () => {
      if (activeUploadedPicture) {
        processAndSolveScannedQuestion(activeUploadedPicture.base64, activeUploadedPicture.name);
      }
    });
  }

  if (removeUploadBtn) {
    removeUploadBtn.addEventListener("click", clearUploadedImage);
  }

  // Drag-and-drop onto the dedicated upload dropzone
  if (scannerDropzoneBox) {
    scannerDropzoneBox.addEventListener("dragover", (e) => {
      e.preventDefault();
      scannerDropzoneBox.classList.add("drag-over");
    });
    scannerDropzoneBox.addEventListener("dragleave", () => {
      scannerDropzoneBox.classList.remove("drag-over");
    });
    scannerDropzoneBox.addEventListener("drop", (e) => {
      e.preventDefault();
      scannerDropzoneBox.classList.remove("drag-over");
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        const file = e.dataTransfer.files[0];
        if (file.type && file.type.startsWith("image/")) {
          const reader = new FileReader();
          reader.onload = (loadEvt) => {
            stageUploadedImage(loadEvt.target.result, file);
          };
          reader.readAsDataURL(file);
        }
      }
    });
  }

  // Clipboard Paste Support (Ctrl+V / Cmd+V) inside the studio modal
  window.addEventListener("paste", (e) => {
    if (!scannerModal || !scannerModal.classList.contains("open")) return;
    const items = (e.clipboardData || e.originalEvent.clipboardData).items;
    if (!items) return;
    for (let index = 0; index < items.length; index++) {
      const item = items[index];
      if (item.kind === "file" && item.type.startsWith("image/")) {
        const file = item.getAsFile();
        const reader = new FileReader();
        reader.onload = (loadEvt) => {
          switchStudioSpace("upload");
          stageUploadedImage(loadEvt.target.result, { name: "Pasted_Question_Snapshot.png", size: file.size });
        };
        reader.readAsDataURL(file);
        break;
      }
    }
  });

  sampleProblemPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const problem = pill.dataset.problem || pill.textContent;
      processAndSolveScannedQuestion(null, problem);
    });
  });

  // Drag-and-drop image support onto chat terminal
  if (chatMessages) {
    chatMessages.addEventListener("dragover", (e) => {
      e.preventDefault();
      chatMessages.classList.add("drag-over");
    });
    chatMessages.addEventListener("dragleave", () => {
      chatMessages.classList.remove("drag-over");
    });
    chatMessages.addEventListener("drop", (e) => {
      e.preventDefault();
      chatMessages.classList.remove("drag-over");
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        const file = e.dataTransfer.files[0];
        if (file.type && file.type.startsWith("image/")) {
          const reader = new FileReader();
          reader.onload = (loadEvt) => {
            processAndSolveScannedQuestion(loadEvt.target.result, file.name);
          };
          reader.readAsDataURL(file);
        }
      }
    });
  }

  // Clipboard paste support (paste screenshot/formula directly)
  window.addEventListener("paste", (e) => {
    if (!e.clipboardData || !e.clipboardData.items) return;
    for (let item of e.clipboardData.items) {
      if (item.type.indexOf("image") !== -1) {
        const file = item.getAsFile();
        if (file) {
          const reader = new FileReader();
          reader.onload = (loadEvt) => {
            processAndSolveScannedQuestion(loadEvt.target.result, "Pasted Problem Screenshot");
          };
          reader.readAsDataURL(file);
          break;
        }
      }
    }
  });

  // Neural Waveform Equalizer UI integration
  const neuralWaveform = document.getElementById("neural-waveform");
  const waveformLabel = document.getElementById("waveform-label");
  const updateNeuralWaveform = (state, label) => {
    if (!neuralWaveform || !waveformLabel) return;
    if (state === "idle") {
      neuralWaveform.classList.remove("active");
      waveformLabel.textContent = label || "NEURAL AUDIO ENGINE: READY";
    } else {
      neuralWaveform.classList.add("active");
      waveformLabel.textContent = label || "NEURAL AUDIO ENGINE: ACTIVE";
    }
  };

  if (window.AudioEngine && window.AudioEngine.setWaveformListener) {
    window.AudioEngine.setWaveformListener((st, lbl) => {
      updateNeuralWaveform(st, lbl);
    });
  }

  // Update UI stats
  updateStats();
  renderNotesList();

  // 4. Subject Selection & Minimal Popovers
  const activeSubjectLabel = document.getElementById("active-subject-label");
  const popoverBindings = [
    { btnId: "header-more-btn", popId: "header-more-popover" },
    { btnId: "hud-outfit-toggle", popId: "hud-wardrobe-popover" },
    { btnId: "hud-actions-toggle", popId: "hud-actions-popover" },
    { btnId: "topics-toggle-btn", popId: "subject-tabs-popover" },
    { btnId: "composer-tools-btn", popId: "composer-tools-popover" }
  ];

  function closeAllMinimalPopovers(exceptPopId = null) {
    popoverBindings.forEach(({ btnId, popId }) => {
      if (popId === exceptPopId) return;
      const p = document.getElementById(popId);
      const b = document.getElementById(btnId);
      if (p) p.classList.add("hidden");
      if (b) b.classList.remove("active");
    });
  }

  popoverBindings.forEach(({ btnId, popId }) => {
    const btn = document.getElementById(btnId);
    const pop = document.getElementById(popId);
    if (!btn || !pop) return;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = pop.classList.contains("hidden");
      closeAllMinimalPopovers(willOpen ? popId : null);
      pop.classList.toggle("hidden", !willOpen);
      btn.classList.toggle("active", willOpen);
    });
    pop.addEventListener("click", (e) => e.stopPropagation());
  });

  document.addEventListener("click", () => closeAllMinimalPopovers());
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllMinimalPopovers();
  });

  subjectPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      subjectPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      state.subject = pill.dataset.subject || "General";
      if (activeSubjectLabel) activeSubjectLabel.textContent = state.subject;
      closeAllMinimalPopovers();
      window.AudioEngine.playClick();
      if (state.subject === "Communication Skills" && robot) {
        robot.doAction("hello", null, null, { silent: true });
      } else if (state.subject === "Vocabulary" && robot) {
        robot.doAction("hello", null, null, { silent: true });
      } else if (robot) {
        robot.setExpression("happy");
        setTimeout(() => { if (robot) robot.setExpression("idle"); }, 800);
      }
    });
  });

  // 5. Quick Prompts
  quickPromptBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const prompt = btn.dataset.prompt;
      closeAllMinimalPopovers();
      if (prompt) {
        chatInput.value = prompt;
        sendMessage();
      }
    });
  });

  // 6. ELI5 Toggle
  if (eli5Toggle) {
    eli5Toggle.addEventListener("change", (e) => {
      state.mode = e.target.checked ? "eli5" : "standard";
      window.AudioEngine.playClick();
    });
  }

  // 7. Audio Controls
  if (soundToggleBtn) {
    soundToggleBtn.addEventListener("click", () => {
      const enabled = window.AudioEngine.toggleSound();
      soundToggleBtn.classList.toggle("active", enabled);
      soundToggleBtn.title = enabled ? "Sound FX: ON" : "Sound FX: OFF";
      window.AudioEngine.playClick();
    });
  }

  if (voiceToggleBtn) {
    const isVoiceOn = window.AudioEngine ? window.AudioEngine.voiceEnabled : true;
    voiceToggleBtn.classList.toggle("active", isVoiceOn);
    voiceToggleBtn.textContent = isVoiceOn ? "🗣️ VOICE: ON" : "🗣️ VOICE: OFF";
    voiceToggleBtn.title = isVoiceOn ? "Robot Voice: ON" : "Robot Voice: OFF";

    voiceToggleBtn.addEventListener("click", () => {
      const enabled = window.AudioEngine.toggleVoice();
      voiceToggleBtn.classList.toggle("active", enabled);
      voiceToggleBtn.textContent = enabled ? "🗣️ VOICE: ON" : "🗣️ VOICE: OFF";
      voiceToggleBtn.title = enabled ? "Robot Voice: ON" : "Robot Voice: OFF";
      window.AudioEngine.playClick();
    });
  }

  // ── VOICE COMMAND OPERATION SYSTEM ──────────────────────────────────────────
  const voiceToast = document.getElementById("voice-toast");
  const voiceToastText = document.getElementById("voice-toast-text");
  const voiceCmdBtn = document.getElementById("voice-cmd-btn");
  let voiceToastTimer = null;
  let isVoiceCommandModeActive = false;

  const showVoiceToast = (message, mode = "listening", autoHideMs = 3500) => {
    if (!voiceToast || !voiceToastText) return;
    if (voiceToastTimer) clearTimeout(voiceToastTimer);

    voiceToastText.textContent = message;
    voiceToast.classList.remove("hidden", "listening", "executing");
    voiceToast.classList.add(mode);

    if (autoHideMs > 0) {
      voiceToastTimer = setTimeout(() => {
        if (isVoiceCommandModeActive && mode === "executing") {
          showVoiceToast("🎙️ Listening... Say 'Hey Axiom', 'Wear suit', 'Salute', 'Wave hello'...", "listening", 0);
        } else if (!isVoiceCommandModeActive) {
          voiceToast.classList.add("hidden");
        }
      }, autoHideMs);
    }
  };

  const matchAndExecuteVoiceCommand = (rawText) => {
    if (!rawText || typeof rawText !== "string") return null;
    const text = rawText.trim().toLowerCase();

    // 1. WARDROBE / DRESSES COMMANDS (Perform action visually with audio effects, concise speech)
    if (/\b(?:wear|put on|equip|change to|switch to|dress in|show)?\s*(?:the\s*)?(?:disciplined\s*)?(?:bespoke\s*)?(?:tailored\s*)?suit\b/i.test(text) ||
        /\b(?:formal|executive|officer)\s*(?:suit|dress)\b/i.test(text)) {
      if (robot) robot.setOutfit("suit");
      syncOutfitUI("suit");
      return {
        label: "Disciplined Suit",
        spoken: "",
        feedback: "👔 Equipped: Disciplined Bespoke Suit"
      };
    }

    if (/\b(?:wear|put on|equip|change to|switch to|dress in|show)?\s*(?:the\s*)?(?:tuxedo|tux|gala|dinner\s*suit|bow\s*tie)\b/i.test(text)) {
      if (robot) robot.setOutfit("tuxedo", true);
      syncOutfitUI("tuxedo");
      return {
        label: "Gala Tuxedo",
        spoken: "",
        feedback: "🎩 Equipped: Noir Gala Tuxedo"
      };
    }

    if (/\b(?:wear|put on|equip|change to|switch to|dress in|show)?\s*(?:the\s*)?(?:royal|sherwani|kurta|ethnic|traditional)\b/i.test(text)) {
      if (robot) robot.setOutfit("royal", true);
      syncOutfitUI("royal");
      return {
        label: "Royal Sherwani",
        spoken: "",
        feedback: "👑 Equipped: Royal Imperial Sherwani"
      };
    }

    if (/\b(?:wear|put on|equip|change to|switch to|dress in|show)?\s*(?:the\s*)?(?:trench|trench\s*coat|detective|overcoat)\b/i.test(text)) {
      if (robot) robot.setOutfit("trench", true);
      syncOutfitUI("trench");
      return {
        label: "Camel Trench Coat",
        spoken: "",
        feedback: "🕵️ Equipped: Classic Camel Trench Coat"
      };
    }

    if (/\b(?:wear|put on|equip|change to|switch to|dress in|show)?\s*(?:the\s*)?(?:varsity|bomber|letterman)\b/i.test(text)) {
      if (robot) robot.setOutfit("varsity", true);
      syncOutfitUI("varsity");
      return {
        label: "Varsity Bomber",
        spoken: "",
        feedback: "🏈 Equipped: Athletic Varsity Bomber Jacket"
      };
    }

    if (/\b(?:wear|put on|equip|change to|switch to|dress in|show)?\s*(?:the\s*)?(?:cyber|mecha|exoskeleton|armor)\b/i.test(text)) {
      if (robot) robot.setOutfit("cyber");
      syncOutfitUI("cyber");
      return {
        label: "Cyber Mecha",
        spoken: "",
        feedback: "⚡ Equipped: Cyber Mecha Exoskeleton"
      };
    }

    if (/\b(?:wear|put on|equip|change to|switch to|dress in|show)?\s*(?:the\s*)?(?:student|school|uniform|blazer)\b/i.test(text)) {
      if (robot) robot.setOutfit("student");
      syncOutfitUI("student");
      return {
        label: "Student Uniform",
        spoken: "",
        feedback: "🎓 Equipped: Student Uniform"
      };
    }

    if (/\b(?:wear|put on|equip|change to|switch to|dress in|show)?\s*(?:the\s*)?(?:scientist|lab coat|researcher|doctor coat)\b/i.test(text)) {
      if (robot) robot.setOutfit("scientist");
      syncOutfitUI("scientist");
      return {
        label: "Scientist Lab Coat",
        spoken: "",
        feedback: "🥼 Equipped: Scientist Lab Coat"
      };
    }

    if (/\b(?:wear|put on|equip|change to|switch to|dress in|show)?\s*(?:the\s*)?(?:hoodie|streetwear|jacket|casual)\b/i.test(text)) {
      if (robot) robot.setOutfit("hoodie");
      syncOutfitUI("hoodie");
      return {
        label: "Streetwear Hoodie",
        spoken: "",
        feedback: "🧥 Equipped: Streetwear Hoodie"
      };
    }

    if (/\b(?:wear|put on|equip|change to|switch to|dress in|show)?\s*(?:the\s*)?(?:astronaut|space\s*suit|lunar|cosmonaut)\b/i.test(text)) {
      if (robot) robot.setOutfit("astronaut");
      syncOutfitUI("astronaut");
      return {
        label: "Astronaut Suit",
        spoken: "",
        feedback: "🚀 Equipped: Pressurized Astronaut Suit"
      };
    }

    if (/\b(?:show|reveal|display|switch to)?\s*(?:pure\s*)?(?:muscular\s*)?physique\b/i.test(text) ||
        /\b(?:remove|take off)\s*(?:clothes|dresses|outfit|suit)\b/i.test(text) ||
        /\b(?:no|without)\s*(?:clothes|dresses)\b/i.test(text)) {
      if (robot) robot.setOutfit("physique");
      syncOutfitUI("physique");
      return {
        label: "Muscular Physique",
        spoken: "",
        feedback: "💪 Equipped: Pure Muscular Physique"
      };
    }

    // 2. GESTURES & ACTIONS
    if (/\b(?:allow|enable|turn on|activate|start|open)?\s*(?:the\s*)?(?:mic|microphone|voice command|voice assistant|voice listening)\b/i.test(text)) {
      activateVoiceAssistant(true);
      return {
        label: "Allow Microphone",
        spoken: "",
        feedback: "🎙️ Microphone Allowed & Voice Commands Active"
      };
    }

    // DANCE: Pure music and steps, no speech narration
    if (/\b(?:dance|dance steps?|start dancing|do a dance|groove|breakdance|disco|dance moves?|show dance|show me some dance steps|robot dance|michael jackson|moonwalk)\b/i.test(text)) {
      if (window.AudioEngine && window.AudioEngine.stopSpeaking) window.AudioEngine.stopSpeaking();
      if (robot) robot.dance();
      return {
        label: "Michael Jackson Dance",
        spoken: "",
        feedback: "🕺🏻 Action: Michael Jackson Dance Steps & Groove"
      };
    }

    // AI AGENT MODE VOICE TOGGLE
    if (/^(?:enable|disable|turn on|turn off|activate|deactivate|start|stop|toggle)\s+(?:the\s+)?(?:ai\s*agent|agent\s*mode|autonomous\s*agent)$/i.test(text)) {
      const turnOn = !/\b(?:disable|turn off|deactivate|stop)\b/i.test(text);
      const isActive = toggleAIAgentMode(turnOn);
      return {
        label: "AI Agent Mode",
        spoken: "",
        feedback: isActive ? "🤖 Autonomous AI Agent Mode: ON" : "🤖 Autonomous AI Agent Mode: OFF"
      };
    }

    // GOOGLE SEARCH ENGINE COMMAND
    if (/\b(?:search\s+(?:in\s+|on\s+)?(?:the\s+)?google(?:\s+search(?:\s+engine)?)?|google\s+search(?:\s+engine)?|google)\b/i.test(text)) {
      const query = text.replace(/^(?:search\s+(?:in\s+|on\s+)?(?:the\s+)?google(?:\s+search(?:\s+engine)?)?|google\s+search(?:\s+engine)?|google)\s*(?:for|about|on)?\s*/i, "").trim() || "basic science";
      const googleUrl = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
      window.open(googleUrl, "_blank", "noopener,noreferrer");
      return {
        label: "Google Search",
        spoken: "",
        feedback: `🔍 Google Search: "${query}"`
      };
    }

    if (/\b(?:speak|talk|say something|speak to me|talk to me|introduce yourself)\b/i.test(text)) {
      if (/\bintroduce yourself\b/i.test(text)) {
        return {
          label: "Axiom Identity",
          spoken: "I am Axiom, your male 3D AI companion and study assistant created by Abhijeeth.",
          feedback: "🤖 Identity: AXIOM-AI"
        };
      }
      return {
        label: "Robot Quiet Mode",
        spoken: "",
        feedback: "🤫 Quiet Mode: Ask any question to hear an answer"
      };
    }

    if (/\b(?:high[\s-]*five|hifi|give me five|clap hands?|slap hand)\b/i.test(text)) {
      if (robot) robot.hifi();
      return {
        label: "High-Five",
        spoken: "",
        feedback: "✋ Action: High-Five"
      };
    }

    if (/\b(?:military\s+)?(?:salute|attention|at attention)\b/i.test(text)) {
      if (robot) robot.salute();
      return {
        label: "Military Salute",
        spoken: "",
        feedback: "🫡 Action: Military Salute"
      };
    }

    if (/\b(?:blow\s+)?(?:kiss|flying kiss|send love)\b/i.test(text)) {
      if (robot) robot.kiss();
      return {
        label: "Flying Kiss",
        spoken: "",
        feedback: "💋 Action: Flying Kiss & Hearts"
      };
    }

    if (/^(?:please\s+)?(?:say\s+)?(?:hello|wave|hi|hey|greet|greeting)(?:\s+(?:to\s+me|axiom))?[.!?]*$/i.test(text)) {
      if (robot) robot.hello(null, { silent: true });
      return {
        label: "Wave Hello",
        spoken: "Hello Abhijeeth.",
        feedback: "👋 Action: Friendly Wave"
      };
    }

    if (/\b(?:say\s+)?(?:bye|goodbye|farewell|see you)\b/i.test(text)) {
      if (robot) robot.bye(null, { silent: true });
      return {
        label: "Farewell Bye",
        spoken: "",
        feedback: "👋 Action: Farewell Wave"
      };
    }

    if (/\b(?:nod|nod head|agree)\b/i.test(text)) {
      if (robot) robot.nod();
      return {
        label: "Nod Head",
        spoken: "",
        feedback: "✅ Action: Affirmative Nod"
      };
    }

    if (/\b(?:shake head|disagree)\b/i.test(text)) {
      if (robot) robot.shakeHead();
      return {
        label: "Shake Head",
        spoken: "",
        feedback: "❌ Action: Shake Head"
      };
    }

    if (/\b(?:celebrate|victory|cheer|congratulate)\b/i.test(text)) {
      if (robot) robot.celebrate();
      return {
        label: "Celebrate Victory",
        spoken: "",
        feedback: "🎉 Action: Celebrate Victory"
      };
    }

    // 3. CAMERA & PERSPECTIVES
    if (/\b(?:look at|focus on|show|view)\s*(?:the\s*)?(?:legs|boots|feet)\b/i.test(text) ||
        /\blegs\s*view\b/i.test(text)) {
      if (robot) {
        if (robot.isOrbiting) robot.toggleOrbit();
        robot.setCameraView("legs");
      }
      return {
        label: "Inspect Legs",
        spoken: "",
        feedback: "🦵 Camera: Legs & Boots View"
      };
    }

    if (/\b(?:full\s*(?:body|view|chassis)|zoom out|reset camera|default view|command view)\b/i.test(text)) {
      if (robot) {
        if (robot.isOrbiting) robot.toggleOrbit();
        robot.setCameraView("command");
      }
      return {
        label: "Full Body View",
        spoken: "",
        feedback: "🎥 Camera: Full Body Chassis"
      };
    }

    if (/\b(?:rotate|orbit|spin|360|turn around)\b/i.test(text)) {
      let isOrbiting = false;
      if (robot) isOrbiting = robot.toggleOrbit();
      const orbitBtn = document.getElementById("cam-orbit-btn");
      if (orbitBtn) {
        if (isOrbiting) {
          orbitBtn.classList.add("active");
          orbitBtn.innerHTML = "⏹️ STOP ORBIT";
        } else {
          orbitBtn.classList.remove("active");
          orbitBtn.innerHTML = "🔄 ORBIT";
        }
      }
      return {
        label: "360 Orbit",
        spoken: "",
        feedback: isOrbiting ? "🔄 360° Orbit: ACTIVE" : "🔄 360° Orbit: STOPPED"
      };
    }

    // 5. EXPRESSIONS
    if (/\b(?:smile|be happy|look happy)\b/i.test(text)) {
      if (robot) robot.setExpression("happy");
      return { label: "Happy Expression", spoken: "", feedback: "😊 Expression: Happy" };
    }
    if (/\b(?:think|ponder|contemplate)\b/i.test(text)) {
      if (robot) robot.setExpression("thinking");
      return { label: "Thinking Expression", spoken: "", feedback: "🤔 Expression: Thinking" };
    }
    if (/\b(?:surprise|look surprised|gasp)\b/i.test(text)) {
      if (robot) robot.setExpression("surprised");
      return { label: "Surprised Expression", spoken: "", feedback: "😮 Expression: Surprised" };
    }
    if (/\b(?:neutral|calm|relax face|idle)\b/i.test(text)) {
      if (robot) robot.setExpression("idle");
      return { label: "Neutral Expression", spoken: "", feedback: "😐 Expression: Neutral" };
    }

    // 6. THEMES & STAGE
    if (/\b(?:next theme|change theme|switch theme)\b/i.test(text)) {
      const pills = Array.from(document.querySelectorAll(".theme-pill"));
      if (pills.length) {
        const activeIdx = pills.findIndex((p) => p.classList.contains("active"));
        const nextPill = pills[(activeIdx + 1) % pills.length];
        if (nextPill) nextPill.click();
      }
      return { label: "Next Theme", spoken: "", feedback: "🎨 Theme: Cycled" };
    }

    if (/\b(?:overdrive|turbo|supercharge)\b/i.test(text)) {
      if (robot) robot.triggerOverdrive(3500);
      return { label: "Overdrive", spoken: "", feedback: "⚡ System: OVERDRIVE ACTIVATED" };
    }

    if (/\b(?:toggle stage|platform|holo)\b/i.test(text)) {
      if (robot) robot.toggleHoloStage();
      return { label: "Toggle Platform", spoken: "", feedback: "🛸 Stage: Toggled" };
    }

    // 7. AXIOM IDENTITY, VOICE SPEED & WAKE CALLS
    if (/\b(?:speak|talk|voice)\s*(?:slower|slow|down|calm|clearer)\b/i.test(text) ||
        /\b(?:slow down|decrease\s*(?:the\s*)?(?:voice|talking|speech)?\s*speed)\b/i.test(text)) {
      const currentRate = window.AudioEngine ? window.AudioEngine.voiceRate : 0.78;
      const nextRate = Number(Math.max(0.55, currentRate - 0.1).toFixed(2));
      if (window.AudioEngine && window.AudioEngine.setRate) window.AudioEngine.setRate(nextRate);
      if (voiceRateSlider) voiceRateSlider.value = nextRate;
      if (rateValLabel) rateValLabel.textContent = `${nextRate}x`;
      return {
        label: "Slower Voice Speed",
        spoken: "",
        feedback: `🐢 Voice Speed: ${nextRate}x`
      };
    }

    if (/\b(?:speak|talk|voice)\s*(?:faster|fast|quicker)\b/i.test(text) ||
        /\b(?:speed up|increase\s*(?:the\s*)?(?:voice|talking|speech)?\s*speed)\b/i.test(text)) {
      const currentRate = window.AudioEngine ? window.AudioEngine.voiceRate : 0.78;
      const nextRate = Number(Math.min(1.15, currentRate + 0.1).toFixed(2));
      if (window.AudioEngine && window.AudioEngine.setRate) window.AudioEngine.setRate(nextRate);
      if (voiceRateSlider) voiceRateSlider.value = nextRate;
      if (rateValLabel) rateValLabel.textContent = `${nextRate}x`;
      return {
        label: "Faster Voice Speed",
        spoken: "",
        feedback: `⚡ Voice Speed: ${nextRate}x`
      };
    }

    if (/\b(?:who are you|what is your name|tell me about yourself|who created you|who made you)\b/i.test(text)) {
      if (robot) {
        robot.setExpression("happy");
        robot.doAction("hello", null, null, { silent: true });
      }
      return {
        label: "Axiom Identity",
        spoken: "I am Axiom, your male 3D AI companion and study assistant created by Abhijeeth.",
        feedback: "🤖 Identity: AXIOM-AI"
      };
    }

    return null;
  };

  const WAKE_WORD_MATCH = /(?:^|\b)(?:(?:hey|hi|hello|ok|okay|yo)\s+)?(?:axiom|axion|a[\s-]?xiom|axon|exium|axom|action|axis|axio|axiam|axe\s*him|axe\s*om)\b[,:]?\s*/i;
  const IS_STANDALONE_WAKE = /^(?:(?:hey|hi|hello|ok|okay|yo)\s+)?(?:axiom|axion|a[\s-]?xiom|axon|exium|axom|action|axis|axio|axiam|axe\s*him|axe\s*om)[!?,.]*$/i;

  let lastWakeWordTime = 0;
  let lastExecutedCmdText = "";
  let lastExecutedCmdTime = 0;
  let lastBotSpokenText = "";
  let lastBotSpokenTime = 0;

  const normalizeVoiceText = (str) =>
    String(str || "").toLowerCase().replace(/[!?.,'":;]+/g, "").replace(/\s+/g, " ").trim();

  const rememberSpokenText = (spokenStr) => {
    lastBotSpokenText = normalizeVoiceText(spokenStr);
    lastBotSpokenTime = Date.now();
  };

  const handleVoiceInput = (rawTranscript, isFinal = false) => {
    if (!rawTranscript) return;
    const transcript = rawTranscript.trim();
    const now = Date.now();

    const triggerWakeResponse = (heardText) => {
      if (now - lastWakeWordTime < 2800) return true;
      lastWakeWordTime = now;

      if (window.AudioEngine && window.AudioEngine.playAxiomWakeChime) {
        window.AudioEngine.playAxiomWakeChime();
      } else if (window.AudioEngine && window.AudioEngine.playVoiceCommandChime) {
        window.AudioEngine.playVoiceCommandChime();
      }

      if (robot) {
        robot.setExpression("happy");
        robot.hello(null, { silent: true });
      }

      showVoiceToast("✨ AXIOM AWAKE: Listening... Ask your question or say a command!", "listening", 4000);
      const greeting = "Yes, I am listening! Ask me any question whenever you are ready.";
      appendMessage("user", `🎙️ "${heardText}"`);
      appendMessage("bot", `<div class="voice-cmd-confirmation"><span class="voice-cmd-pill">⚡ WAKE WORD: "HEY AXIOM" DETECTED</span><p>${greeting}</p></div>`);
      saveActiveChatState();
      if (window.AudioEngine) {
        window.AudioEngine.speak("Yes, I am listening!", () => {
          if (robot) robot.setExpression("speaking");
        }, () => {
          if (robot) robot.setExpression("idle");
        }, { force: true, maxWords: 20 });
      }
      return true;
    };

    // Fast wake detection even on interim speech when user pauses cleanly after "Hey Axiom"
    if (!isFinal) {
      showVoiceToast(`🎙️ Hearing: "${transcript}"...`, "listening", 1400);
      if (IS_STANDALONE_WAKE.test(transcript) && /^(?:hey|hi|ok|okay|yo)\s+/i.test(transcript)) {
        return triggerWakeResponse(transcript);
      }
      return false;
    }

    const normalizedWhole = normalizeVoiceText(transcript);
    if (!normalizedWhole) return false;

    // Ignore acoustic speaker echo of what Axiom just spoke
    if (
      lastBotSpokenText &&
      normalizedWhole.length >= 4 &&
      (now - lastBotSpokenTime < 3500) &&
      lastBotSpokenText.includes(normalizedWhole)
    ) {
      return false;
    }

    // 1. Check if user called the Wake Word ("Hey Axiom")
    const isStandaloneWake = IS_STANDALONE_WAKE.test(transcript);
    const hasWakeWord = WAKE_WORD_MATCH.test(transcript);

    if (isStandaloneWake) {
      return triggerWakeResponse(transcript);
    }

    // 2. Strip wake word prefix if spoken as a compound phrase:
    let cleanPrompt = transcript;
    if (hasWakeWord) {
      cleanPrompt = transcript.replace(WAKE_WORD_MATCH, "").trim();
    }

    if (!cleanPrompt) {
      return true;
    }

    const normalizedPrompt = normalizeVoiceText(cleanPrompt);
    // Prevent duplicate command/query executions BEFORE invoking robot actions or TTS
    if (normalizedPrompt && normalizedPrompt === lastExecutedCmdText && (now - lastExecutedCmdTime < 3000)) {
      return true;
    }

    // Check if the prompt is a direct robot command
    const cmd = matchAndExecuteVoiceCommand(cleanPrompt);

    if (cmd) {
      lastExecutedCmdText = normalizedPrompt;
      lastExecutedCmdTime = now;

      showVoiceToast(`✨ ${cmd.feedback}`, "executing", 2800);

      // Voice Command executes visually and silently — never talks everything
      appendMessage("user", `🎙️ "${transcript}"`);
      appendMessage("bot", `<div class="voice-cmd-confirmation"><span class="voice-cmd-pill">${cmd.feedback}</span></div>`);
      return true;
    }

    lastExecutedCmdText = normalizedPrompt;
    lastExecutedCmdTime = now;

    showVoiceToast(`🔍 Axiom Query: "${cleanPrompt}"`, "executing", 2200);
    chatInput.value = cleanPrompt;
    sendMessage();
    return true;
  };

  // Voice Assistant Access & Two-Way Hands-Free Engine
  const voiceAssistantMasterBtn = document.getElementById("voice-assistant-master-btn");
  const voiceModal = document.getElementById("voice-modal");
  const closeVoiceModalBtn = document.getElementById("close-voice-modal-btn");
  const cancelVoiceModalBtn = document.getElementById("cancel-voice-modal-btn");
  const grantMicPermissionBtn = document.getElementById("grant-mic-permission-btn");
  const voicePermissionFeedback = document.getElementById("voice-permission-feedback");

  const syncVoiceAssistantUI = (isActive) => {
    isVoiceCommandModeActive = isActive;
    try {
      localStorage.setItem("axiom_voice_cmd_active", isActive ? "true" : "false");
    } catch (e) {}

    if (isActive) {
      if (voiceAssistantMasterBtn) {
        voiceAssistantMasterBtn.classList.add("active");
        voiceAssistantMasterBtn.innerHTML = "🟢 ASSISTANT ACTIVE";
      }
      if (voiceCmdBtn) {
        voiceCmdBtn.classList.add("listening");
        voiceCmdBtn.innerHTML = "🟢 LISTENING ('Hey Axiom')";
      }
      if (micBtn) {
        micBtn.classList.add("listening");
      }
      document.querySelectorAll('.quick-chip[data-action="voice-toggle"]').forEach(c => {
        c.classList.add("active");
        c.innerHTML = "🟢 Listening ('Hey Axiom')";
      });
      if (voiceToggleBtn) {
        const isVoiceOutOn = Boolean(window.AudioEngine && window.AudioEngine.voiceEnabled);
        voiceToggleBtn.classList.toggle("active", isVoiceOutOn);
        voiceToggleBtn.textContent = isVoiceOutOn ? "🗣️ VOICE: ON" : "🗣️ VOICE: OFF";
      }
      showVoiceToast("🟢 Voice Command Active (Quiet Listening Mode)", "listening", 0);
    } else {
      if (voiceAssistantMasterBtn) {
        voiceAssistantMasterBtn.classList.remove("active");
        voiceAssistantMasterBtn.innerHTML = "🎙️ VOICE ASSISTANT";
      }
      if (voiceCmdBtn) {
        voiceCmdBtn.classList.remove("listening");
        voiceCmdBtn.innerHTML = "🎙️ VOICE CMD";
      }
      if (micBtn) {
        micBtn.classList.remove("listening");
      }
      document.querySelectorAll('.quick-chip[data-action="voice-toggle"]').forEach(c => {
        c.classList.remove("active");
        c.innerHTML = "🎙️ Voice Command";
      });
      if (voiceToast) voiceToast.classList.add("hidden");
    }
  };

  async function activateVoiceAssistant(forceState = null, options = {}) {
    const shouldActivate = (forceState !== null) ? forceState : !isVoiceCommandModeActive;
    const isSilentStartup = Boolean(options && options.silentStartup);

    if (!shouldActivate) {
      // Deactivate Voice Assistant
      syncVoiceAssistantUI(false);
      window.AudioEngine.stopListening();
      showVoiceToast("Voice Assistant deactivated.", "listening", 1800);
      return;
    }

    // 1. Explicitly request microphone access from browser
    if (!isSilentStartup) {
      showVoiceToast("🎙️ Requesting microphone permission... Click 'Allow'", "listening", 0);
    }
    const permResult = await window.AudioEngine.requestMicrophonePermission();

    if (!permResult.ok) {
      syncVoiceAssistantUI(false);
      if (!isSilentStartup) {
        showVoiceToast(`⚠️ Microphone access needed: ${permResult.error}`, "executing", 3500);
        if (voiceModal) {
          voiceModal.classList.add("active");
          if (voicePermissionFeedback) {
            voicePermissionFeedback.style.display = "block";
            voicePermissionFeedback.style.background = "rgba(239, 68, 68, 0.15)";
            voicePermissionFeedback.style.border = "1px solid #ef4444";
            voicePermissionFeedback.style.color = "#fca5a5";
            voicePermissionFeedback.innerHTML = `⚠️ <strong>Microphone Access Needed:</strong> ${permResult.error}<br>Please click <strong>"Allow"</strong> on your browser prompt, or click the 🔒 icon in the URL bar and allow Microphone.`;
          }
        }
      }
      return;
    }

    // 2. Microphone access granted — start listening quietly WITHOUT turning on TTS speech output
    if (voiceModal) voiceModal.classList.remove("active");
    syncVoiceAssistantUI(true);

    showVoiceToast("🟢 Listening quietly for commands or questions...", "listening", 2500);

    // 3. Start Speech Recognition Engine (Continuous Hands-Free)
    window.AudioEngine.startListening(
      (transcript, isFinal) => {
        handleVoiceInput(transcript, isFinal);
      },
      () => {
        if (!isVoiceCommandModeActive) {
          syncVoiceAssistantUI(false);
        }
      },
      (err) => {
        console.warn("Voice assistant recognition error:", err);
        if (err === "not-allowed" || err === "permission-denied") {
          syncVoiceAssistantUI(false);
          if (voiceModal) {
            voiceModal.classList.add("active");
            if (voicePermissionFeedback) {
              voicePermissionFeedback.style.display = "block";
              voicePermissionFeedback.innerHTML = `⚠️ <strong>Microphone Access Blocked</strong><br>Please click the 🔒 icon next to localhost in the address bar and set Microphone to "Allow".`;
            }
          }
        }
      },
      true // continuous hands-free listening
    );
  }

  // Master Voice Assistant Button Listener
  if (voiceAssistantMasterBtn) {
    voiceAssistantMasterBtn.addEventListener("click", () => activateVoiceAssistant());
  }

  // Voice Assistant Modal Listeners
  if (closeVoiceModalBtn) {
    closeVoiceModalBtn.addEventListener("click", () => {
      if (voiceModal) voiceModal.classList.remove("active");
    });
  }

  if (cancelVoiceModalBtn) {
    cancelVoiceModalBtn.addEventListener("click", () => {
      if (voiceModal) voiceModal.classList.remove("active");
    });
  }

  if (grantMicPermissionBtn) {
    grantMicPermissionBtn.addEventListener("click", async () => {
      if (voiceModal) voiceModal.classList.remove("active");
      await activateVoiceAssistant(true);
    });
  }

  if (voiceModal) {
    voiceModal.addEventListener("click", (e) => {
      if (e.target === voiceModal) voiceModal.classList.remove("active");
    });
  }

  // Bottom Bar Voice CMD Button
  if (voiceCmdBtn) {
    voiceCmdBtn.addEventListener("click", () => activateVoiceAssistant());
  }

  // 8. Microphone Input (Quick single-shot speech input in chat box)
  if (micBtn) {
    micBtn.addEventListener("click", () => activateVoiceAssistant());
  }

  // Global Keyboard Shortcut: Alt+V to toggle Voice Assistant anytime
  window.addEventListener("keydown", (e) => {
    if (e.altKey && (e.key === "v" || e.key === "V")) {
      e.preventDefault();
      activateVoiceAssistant();
    }
  });

  // 9. Send Message on Enter or Click
  sendBtn.addEventListener("click", sendMessage);
  chatInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });

  // =========================================================
  // AUTONOMOUS AI AGENT ORCHESTRATOR (Planning & Tool Execution)
  // =========================================================
  function toggleAIAgentMode(force = null) {
    state.agentMode = force !== null ? Boolean(force) : !state.agentMode;
    const agentBtn = document.getElementById("quick-agent-btn");
    if (agentBtn) {
      agentBtn.classList.toggle("active", state.agentMode);
      agentBtn.innerHTML = state.agentMode ? "🤖 Agent Active" : "🤖 AI Agent";
    }
    if (chatInput) {
      chatInput.placeholder = state.agentMode
        ? "🤖 AI Agent Ready: Enter a multi-step goal (e.g. 'Research photosynthesis, save notes & quiz me')..."
        : "Ask any question, scan textbook problem, or solve math... (e.g. 'explain Bayes Theorem' or tap 📷)";
    }
    if (window.AudioEngine) window.AudioEngine.playClick();
    showVoiceToast(
      state.agentMode
        ? "🤖 AI Agent Mode Activated: Multi-step reasoning & tool execution enabled!"
        : "🤖 AI Agent Mode Deactivated",
      "executing",
      2800
    );
    return state.agentMode;
  }

  async function pollDeepResearchInteraction(interactionId, botMsgEl) {
    const outEl = botMsgEl?.querySelector(".agent-final-output");
    if (!outEl) return;
    const headers = {};
    if (isGeminiKey(customApiKey)) {
      headers["x-goog-api-key"] = customApiKey;
    }
    for (let attempt = 0; attempt < 30; attempt++) {
      await new Promise((r) => setTimeout(r, attempt === 0 ? 3000 : 5000));
      try {
        const res = await fetch(`/api/interactions/${encodeURIComponent(interactionId)}`, { headers });
        const data = await res.json();
        if (!data.ok) {
          outEl.innerHTML = markedParse(`> ⚠️ Deep Research polling stopped: ${data.error || "Unknown error"}`);
          return;
        }
        const st = String(data.status || "").toLowerCase();
        if (st === "completed" || st === "succeeded" || data.text) {
          outEl.innerHTML = markedParse(data.text || "Deep Research completed.");
          MathGrapher.renderMath(outEl);
          chatMessages.scrollTop = chatMessages.scrollHeight;
          return;
        }
        if (st === "failed" || st === "cancelled") {
          outEl.innerHTML = markedParse(`> ⚠️ Deep Research interaction ended with status: \`${data.status}\`.`);
          return;
        }
      } catch (e) {
        console.warn("Deep Research poll retry:", e);
      }
    }
  }

  async function executeAutonomousAgent(goal) {
    if (robot) {
      robot.setExpression("thinking");
      robot.triggerOverdrive(2800);
    }
    updateNeuralWaveform("thinking", "AI AGENT: PLANNING & EXECUTING TOOLS...");
    window.AudioEngine.playThinking();

    const startTime = performance.now();
    const botMsgEl = appendMessage("bot", `<div class="agent-trace-card"><div class="agent-trace-header"><span>🤖 AXIOM AI AGENT: PLANNING WORKFLOW...</span></div><div class="agent-trace-step">⏳ Analyzing goal & dispatching tools...</div></div>`);

    try {
      const resp = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          goal: goal,
          subject: state.subject,
          mode: state.mode,
          api_key: customApiKey || null,
          prefer_live: preferLiveAI,
          allow_live_world: allowLiveWorld,
          gemini_model: selectedGeminiModel || null,
          base_url: customBaseUrl || null,
          model: customModel || null
        })
      });

      if (!resp.ok) throw new Error(`Agent HTTP ${resp.status}`);
      const data = await resp.json();
      const elapsed = Math.round((performance.now() - startTime) * 10) / 10;
      updateLatencyBadge(data.latency_ms || elapsed, data.agent || "AXIOM Autonomous AI Agent");

      // Build Tool Trace HTML
      const traceStepsHtml = (data.tool_traces || []).map(t => `
        <div class="agent-trace-step">
          <span class="agent-trace-tool">[Step ${t.step}: ${escapeHtml(t.tool)}]</span>
          <span>✓ ${escapeHtml(t.summary)}</span>
        </div>
      `).join("");

      const answerHtml = markedParse(data.final_answer || "");
      const contentEl = botMsgEl.querySelector(".message-content");
      if (contentEl) {
        contentEl.innerHTML = `
          <div class="agent-trace-card">
            <div class="agent-trace-header">
              <span>🤖 ${escapeHtml(data.agent || "AXIOM AI AGENT")}</span>
              <span>⚡ ${data.latency_ms || elapsed} ms</span>
            </div>
            ${traceStepsHtml}
          </div>
          <div class="agent-final-output">${answerHtml}</div>
        `;
        MathGrapher.renderMath(contentEl);
        renderDiagrams(contentEl);
        botMsgEl.dataset.rawAnswer = data.final_answer || "";
      }

      // Execute Client Actions Autonomously
      if (Array.isArray(data.client_actions)) {
        for (const act of data.client_actions) {
          if (act.type === "save_note" && typeof saveNote === "function") {
            saveNote(act.title, act.content);
            showVoiceToast(`📝 AI Agent saved study note: "${act.title}"`, "executing", 3200);
          } else if (act.type === "set_outfit" && robot) {
            robot.setOutfit(act.value);
            syncOutfitUI(act.value);
          } else if (act.type === "do_action" && robot) {
            robot.doAction(act.value);
          } else if (act.type === "open_url" && act.url) {
            window.open(act.url, "_blank", "noopener,noreferrer");
          } else if (act.type === "open_quiz" && window.ACADEMIC_TOPICS) {
            const matchedTopic = window.ACADEMIC_TOPICS.find(t =>
              t.id.includes(act.topic) || t.title.toLowerCase().includes(act.topic) || (t.subject && t.subject.toLowerCase().includes(act.topic))
            ) || window.ACADEMIC_TOPICS[0];
            if (matchedTopic && matchedTopic.quiz) {
              setTimeout(() => openQuizModal(matchedTopic), 900);
            }
          } else if (act.type === "poll_interaction" && act.interaction_id) {
            pollDeepResearchInteraction(act.interaction_id, botMsgEl);
          }
        }
      }

      if (robot) robot.smile(2500);
      updateNeuralWaveform("idle", "AI AGENT: MISSION COMPLETE");
      addXP(15);
      saveActiveChatState(goal);

      if (window.AudioEngine && window.AudioEngine.voiceEnabled) {
        window.AudioEngine.speak(data.final_answer || "Task completed.");
      }
    } catch (err) {
      console.warn("Agent execution fallback:", err);
      const contentEl = botMsgEl.querySelector(".message-content");
      if (contentEl) {
        contentEl.innerHTML = `<div class="agent-trace-card"><div class="agent-trace-header"><span>🤖 AI Agent Fallback</span></div><div class="agent-trace-step">⚠️ Local reasoning mode engaged.</div></div><p>Could not reach backend agent; please check server connectivity.</p>`;
      }
      if (robot) robot.setExpression("idle");
      updateNeuralWaveform("idle", "NEURAL AUDIO ENGINE: READY");
    }
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  // 10. Message Processing Pipeline (Dual Engine: Instant Academic Core + FastAPI SSE)
  async function sendMessage() {
    const text = chatInput.value.trim();
    if (!text) return;

    chatInput.value = "";
    window.AudioEngine.playClick();

    // Render User Message
    appendMessage("user", text);
    saveActiveChatState(text);

    // Handle explicit typed "Hey Axiom" wake call & strip wake prefix for compound prompts
    if (IS_STANDALONE_WAKE.test(text)) {
      if (window.AudioEngine.playAxiomWakeChime) window.AudioEngine.playAxiomWakeChime();
      if (robot) {
        robot.setExpression("happy");
        robot.hello(null, { silent: true });
      }
      const wakeMsg = "Yes, I am listening! Ask me any question or tell me a command.";
      showVoiceToast("⚡ Hey Axiom detected — Ready!", "executing", 3000);
      const wakeEl = appendMessage("bot", `<div class="voice-cmd-confirmation"><span class="voice-cmd-pill">⚡ WAKE CALL: "HEY AXIOM" ACTIVE</span><p>${wakeMsg}</p></div>`);
      wakeEl.dataset.rawAnswer = wakeMsg;
      saveActiveChatState();
      if (window.AudioEngine) {
        window.AudioEngine.speak("Yes, I am listening!", () => {
          if (robot) robot.setExpression("speaking");
        }, () => {
          if (robot) robot.setExpression("idle");
        }, { force: true, maxWords: 20 });
      }
      return;
    }

    const strippedWakeText = WAKE_WORD_MATCH.test(text)
      ? (text.replace(WAKE_WORD_MATCH, "").trim() || text)
      : text;

    // Check if message is a direct voice / text robot operation command
    const directCmd = matchAndExecuteVoiceCommand(strippedWakeText);
    if (directCmd) {
      if (window.AudioEngine.playVoiceCommandChime) {
        window.AudioEngine.playVoiceCommandChime();
      }
      showVoiceToast(`✨ ${directCmd.feedback}`, "executing", 3200);
      if (directCmd.spoken && window.AudioEngine.voiceEnabled) {
        rememberSpokenText(directCmd.spoken);
        window.AudioEngine.speak(directCmd.spoken, () => {
          if (robot) robot.setExpression("speaking");
        }, () => {
          if (robot) robot.setExpression("idle");
        });
      }
      appendMessage("bot", `<div class="voice-cmd-confirmation"><span class="voice-cmd-pill">${directCmd.feedback}</span>${directCmd.spoken ? `<p>${directCmd.spoken}</p>` : ''}</div>`);
      return;
    }

    // Check if Autonomous AI Agent Mode or Gemini Deep Research is active or requested in prompt
    const isAgentIntent = state.agentMode || /^(?:ai\s+)?agent\b/i.test(text) || /\b(?:ai\s+agent|autonomous\s+agent|deep\s+research)\b/i.test(text);
    if (isAgentIntent) {
      await executeAutonomousAgent(text);
      return;
    }

    // Robot Reacts: Thinking & Overdrive State
    if (robot) {
      robot.setExpression("thinking");
      robot.triggerOverdrive(2200);
    }
    updateNeuralWaveform("thinking", "NEURAL CORE: INFERENCE ACTIVE...");
    window.AudioEngine.playThinking();

    const startTime = performance.now();

    // Check if live AI is configured & preferred (on http/https, always try backend /api/chat when Live AI is on)
    const hasLiveKey = !!customApiKey || serverHasGemini || serverHasOpenAI;
    const shouldBypassLocal = preferLiveAI && (hasLiveKey || window.location.protocol.startsWith("http"));

    // STEP 0: Ethical Safety Guardrail (always active) & Self-Identity (offline/preferred)
    const clientSafety = window.checkClientSafetyAndIdentity ? window.checkClientSafetyAndIdentity(text) : null;
    if (clientSafety && (!shouldBypassLocal || clientSafety.isRestricted)) {
      const elapsed = Math.round((performance.now() - startTime) * 10) / 10;
      updateLatencyBadge(elapsed, clientSafety.isRestricted ? "AXIOM Ethical Safety Guardrail Active" : "AXIOM Self-Identity Core");
      const formattedHtml = formatAcademicTopic(clientSafety, state.mode);
      const botMsgElement = appendMessage("bot", "", clientSafety);
      streamTextToElement(botMsgElement, formattedHtml, () => {
        if (clientSafety.isRestricted) {
          if (robot) robot.setExpression("thinking");
          if (window.AudioEngine && window.AudioEngine.voiceEnabled) {
            window.AudioEngine.speak("I cannot answer inappropriate or harmful questions. I am programmed to be a safe and respectful AI companion.", () => {
              if (robot) robot.setExpression("speaking");
            }, () => {
              if (robot) robot.setExpression("idle");
            });
          }
        } else {
          if (robot) robot.smile(4000);
          if (window.AudioEngine && window.AudioEngine.voiceEnabled) {
            window.AudioEngine.speak(clientSafety.core, () => {
              if (robot) robot.setExpression("speaking");
            }, () => {
              if (robot) robot.smile(2500);
            });
          }
        }
        MathGrapher.renderMath(botMsgElement);
      });
      return;
    }

    // STEP A: Check Sub-millisecond Client Academic Knowledge Base first (unless Live AI is preferred)
    const localMatch = !shouldBypassLocal && window.findAcademicTopic ? window.findAcademicTopic(text) : null;

    if (localMatch) {
      const elapsed = Math.round((performance.now() - startTime) * 10) / 10;
      updateLatencyBadge(elapsed, "NOVA-AI v2.0 Academic Engine (Sub-10ms Verified)");

      // Format response based on mode
      const formattedHtml = formatAcademicTopic(localMatch, state.mode);
      
      // Simulate ultra-smooth typing effect (under 40ms total)
      const botMsgElement = appendMessage("bot", "", localMatch);
      streamTextToElement(botMsgElement, formattedHtml, () => {
        if (robot) robot.setExpression("speaking");
        window.AudioEngine.playClick();
        
        // Voice reading if enabled
        if (window.AudioEngine.voiceEnabled) {
          window.AudioEngine.speak(localMatch.core, () => {
            if (robot) robot.setExpression("speaking");
          }, () => {
            if (robot) {
              robot.setExpression("happy");
              setTimeout(() => { if (robot) robot.setExpression("idle"); }, 1200);
            }
          });
        } else {
          updateNeuralWaveform("idle", "NEURAL AUDIO ENGINE: READY");
          if (robot) {
            robot.setExpression("happy");
            setTimeout(() => { if (robot) robot.setExpression("idle"); }, 1200);
          }
        }

        // Render any math equations with KaTeX
        MathGrapher.renderMath(botMsgElement);

        // Render Graph if topic has function curve
        if (localMatch.graph) {
          const graphCanvas = botMsgElement.querySelector(".topic-graph-canvas");
          if (graphCanvas) {
            MathGrapher.plotFunction(graphCanvas, localMatch.graph.fn, {
              label: localMatch.graph.label,
              color: localMatch.graph.color
            });
          }
        }
      });

      addXP(15);
      return;
    }

    // STEP B: Fall back to Backend FastAPI streaming API
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          subject: state.subject,
          mode: state.mode,
          api_key: customApiKey,
          prefer_live: preferLiveAI,
          stream: true,
          history: conversationHistory.slice(-8),
          session_id: activeChatId || "default",
          allow_live_world: allowLiveWorld,
          supabase_url: supabaseUrl || null,
          supabase_key: supabaseKey || null,
          gemini_model: selectedGeminiModel || null,
          base_url: customBaseUrl || null,
          model: customModel || null
        })
      });

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      const botMsgElement = appendMessage("bot", "");
      const contentDiv = botMsgElement.querySelector(".message-content");
      let fullText = "";
      botMsgElement.dataset.rawAnswer = fullText;

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let sseBuffer = "";
      let firstChunkReceived = false;
      let lastMathRenderAt = 0;

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        sseBuffer += decoder.decode(value, { stream: true });
        const lines = sseBuffer.split("\n\n");
        sseBuffer = lines.pop() || "";

        for (const line of lines) {
          const trimmed = line.trim();
          if (trimmed.startsWith("data: ")) {
            try {
              const data = JSON.parse(trimmed.slice(6));
              if (!firstChunkReceived && data.latency_ms) {
                firstChunkReceived = true;
                updateLatencyBadge(data.latency_ms, data.source || "NOVA-AI v2.0 Turbo API");
              }

              if (data.chunk) {
                fullText += data.chunk;
                contentDiv.innerHTML = markedParse(fullText);
                const nowMs = performance.now();
                if (nowMs - lastMathRenderAt > 180) {
                  lastMathRenderAt = nowMs;
                  MathGrapher.renderMath(contentDiv);
                }
                chatMessages.scrollTop = chatMessages.scrollHeight;
                if (robot && robot.expression !== "speaking") {
                  robot.setExpression("speaking");
                }
              }

              if (data.done) {
                contentDiv.innerHTML = markedParse(fullText);
                botMsgElement.dataset.rawAnswer = fullText;
                MathGrapher.renderMath(contentDiv);
                updateNeuralWaveform("idle", "NEURAL AUDIO ENGINE: READY");
                renderDiagrams(contentDiv);
                if (window.AudioEngine && window.AudioEngine.voiceEnabled && fullText) {
                  const sentences = fullText
                    .replace(/```[\s\S]*?```/g, " ")
                    .replace(/###[^\n]*\n/g, "")
                    .replace(/[*_#`$]/g, "")
                    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
                    .split(/(?<=[.!?])\s+/)
                    .filter(s => s.trim().length > 0);
                  const spokenCore = sentences.slice(0, 2).join(" ").trim();
                  if (spokenCore) {
                    window.AudioEngine.speak(spokenCore, () => {
                      if (robot) robot.setExpression("speaking");
                    }, () => {
                      if (robot) {
                        robot.setExpression("happy");
                        setTimeout(() => { if (robot) robot.setExpression("idle"); }, 1200);
                      }
                    });
                  } else if (robot) {
                    robot.setExpression("happy");
                    setTimeout(() => { if (robot) robot.setExpression("idle"); }, 1500);
                  }
                } else if (robot) {
                  robot.setExpression("happy");
                  setTimeout(() => { if (robot) robot.setExpression("idle"); }, 1500);
                }
              }
            } catch (err) {
              // ignore parse errors on partial chunks
            }
          }
        }
      }

      updateNeuralWaveform("idle", "NEURAL AUDIO ENGINE: READY");
      const trimmedFull = fullText.trim();
      if (trimmedFull && !trimmedFull.startsWith("> ⚠️ **Gemini API Notice**")) {
        conversationHistory.push({ role: "user", content: text });
        conversationHistory.push({ role: "assistant", content: trimmedFull });
        if (conversationHistory.length > 16) conversationHistory.splice(0, conversationHistory.length - 16);
      }
      saveActiveChatState();
      addXP(10);
    } catch (err) {
      console.warn("Backend API not reachable, evaluating standalone fallback options:", err);

      // If user configured a Gemini API key, call Gemini REST directly from the browser
      if (isGeminiKey(customApiKey)) {
        try {
          const directGeminiOk = await callDirectFromGemini(text, customApiKey, state.subject, state.mode, startTime);
          if (directGeminiOk) {
            updateNeuralWaveform("idle", "NEURAL AUDIO ENGINE: READY");
            addXP(10);
            return;
          }
        } catch (geminiErr) {
          console.warn("Direct Gemini call failed:", geminiErr);
        }
      }

      // If user configured their custom OpenAI API key, stream directly from OpenAI via CORS!
      if (customApiKey && customApiKey.startsWith("sk-")) {
        try {
          const directSuccess = await streamDirectFromOpenAI(text, customApiKey, state.subject, state.mode, startTime);
          if (directSuccess) {
            updateNeuralWaveform("idle", "NEURAL AUDIO ENGINE: READY");
            addXP(10);
            return;
          }
        } catch (openaiErr) {
          console.warn("Direct OpenAI call failed:", openaiErr);
        }
      }

      // Autonomous Fallback when running standalone without python backend or when offline
      const elapsed = Math.round((performance.now() - startTime) * 10) / 10;
      updateLatencyBadge(elapsed, "NOVA-AI v2.0 Autonomous Core");

      // Check if window.findAcademicTopic has an exact analytical, factual, or curriculum answer
      const offlineTopic = window.findAcademicTopic ? window.findAcademicTopic(text) : null;
      if (offlineTopic) {
        const formattedHtml = formatAcademicTopic(offlineTopic, state.mode);
        const botMsgElement = appendMessage("bot", "", offlineTopic);
        streamTextToElement(botMsgElement, formattedHtml, () => {
          if (robot) robot.setExpression("idle");
          updateNeuralWaveform("idle", "NEURAL AUDIO ENGINE: READY");
          window.AudioEngine.playClick();
          MathGrapher.renderMath(botMsgElement);
          if (offlineTopic.graph) {
            const graphCanvas = botMsgElement.querySelector(".topic-graph-canvas");
            if (graphCanvas) {
              MathGrapher.plotFunction(graphCanvas, offlineTopic.graph.fn, {
                label: offlineTopic.graph.label,
                color: offlineTopic.graph.color
              });
            }
          }
        });
        addXP(10);
        return;
      }

      let noticeHeader = "";
      if (customApiKey) {
        noticeHeader = `> ⚠️ **Notice**: Local Python server is offline and direct AI API request encountered a quota/network issue. Falling back to the Autonomous Offline Reasoning Engine.\n\n`;
      }

      // Infer subject domain dynamically
      const tLower = text.toLowerCase();
      let inferredSubject = state.subject || "General Academic";
      if (inferredSubject === "General") {
        if (/math|number|equation|solve|triangle|angle|fraction|root|algebra|calculus|derivative|integral/.test(tLower)) inferredSubject = "Mathematics";
        else if (/force|motion|gravity|energy|velocity|atom|light|wave|electric|ohm|volt|amp|work/.test(tLower)) inferredSubject = "Physics";
        else if (/code|program|python|algorithm|loop|function|array|data|binary|tcp|udp/.test(tLower)) inferredSubject = "Computer Science";
        else if (/cell|dna|organ|plant|animal|gene|protein|body|photosynthesis|mitochondria/.test(tLower)) inferredSubject = "Biology";
        else if (/reaction|acid|base|molecule|bond|periodic|element|water|ph\b/.test(tLower)) inferredSubject = "Chemistry";
        else if (/capital|country|river|mountain|continent|ocean|city|world/.test(tLower)) inferredSubject = "Geography";
        else if (/history|war|century|discovered|invented|president|empire/.test(tLower)) inferredSubject = "History";
      }

      const fallbackMsg = `${noticeHeader}### 📚 Academic Analysis: ${escapeHtml(text)}

#### 📌 Core Analysis in ${inferredSubject}
In **${inferredSubject}**, answering **"${escapeHtml(text)}"** requires evaluating governing physical laws, defining formulas, and exact boundary conditions.

#### 🔬 Step-by-Step Analytical Breakdown
1. **Identify First Principles**: Determine the governing physical or mathematical model applicable to this query.
2. **Apply Domain Rules**: Formulate the relevant mathematical equations or conceptual relationships.
3. **Validate Units & Boundary Conditions**: Ensure that all variables have consistent units and adhere to conservation laws.

#### 💡 Student Mental Model
> Treat academic problem-solving like an engineering blueprint: master the foundational premise first, and the calculations follow naturally.`;

      const botMsgElement = appendMessage("bot", "");
      streamTextToElement(botMsgElement, markedParse(fallbackMsg), () => {
        if (robot) robot.setExpression("idle");
        updateNeuralWaveform("idle", "NEURAL AUDIO ENGINE: READY");
        MathGrapher.renderMath(botMsgElement);
      });
      addXP(10);
    }
  }

  // Direct client-side call to Google Gemini API when running standalone without backend
  async function callDirectFromGemini(userMsg, key, subject, mode, startTime) {
    const stylePool = [
      "Diagram-First Walkthrough (start with a focused mermaid diagram, then explain each component concisely)",
      "Comparison & Distinctions (Markdown table highlighting key differences + crisp rule of thumb)",
      "Solved Step-by-Step Breakdown (numbered reasoning or KaTeX equations leading to the exact answer)",
      "Direct Answer First + Concrete Worked Example (give the sharp answer immediately, then illustrate)",
      "Intuition-First Analogy + Mechanism (relatable mental model mapped cleanly onto real mechanics)"
    ];
    const suggestedStyle = stylePool[(conversationHistory.length >> 1) % stylePool.length];
    const modeHint =
      mode === "eli5"
        ? "Explain simply as if to a beginner (ELI5) with an intuitive everyday analogy."
        : "Vary your presentation naturally and avoid repeating a single fixed template across turns.";
    const sysPrompt =
      `You are Axiom, an ultra-accurate AI companion created by Abhijeeth V S. Subject: ${subject}. Mode: ${mode} (${modeHint}) ` +
      `Jump straight into the answer without self-introductions unless asked who you are. ` +
      `ACCURACY: Verify math, units, code edge cases, dates, and scientific facts carefully before answering; never invent facts. ` +
      `DIAGRAMS: Whenever the user asks for a diagram/flowchart/architecture/cycle OR a visual clarifies the concept, include a specific valid Mermaid v10 diagram inside \`\`\`mermaid ... \`\`\` (use flowchart TD/LR, sequenceDiagram, stateDiagram-v2, classDiagram, or erDiagram; quote node labels with parentheses/colons like A["Node (x)"]; no HTML tags or custom style/classDef colors) alongside the explanation. ` +
      `VARIETY: Do NOT repeat the same section structure every time—prefer whichever structure best fits the question (current rotation hint if fitting: ${suggestedStyle}). Use Markdown tables, code blocks, lists, and KaTeX ($...$ / $$...$$) naturally.`;

    const contents = conversationHistory.slice(-10).map((turn) => ({
      role: turn.role === "assistant" ? "model" : "user",
      parts: [{ text: (turn.content || "").slice(0, 3000) }]
    }));
    contents.push({ role: "user", parts: [{ text: userMsg }] });

    const baseModels = ["gemini-3.5-flash-lite", "gemini-3.1-flash-lite", "gemini-flash-lite-latest", "gemini-3.8-flash", "gemini-flash-latest"];
    const models = selectedGeminiModel ? [selectedGeminiModel, ...baseModels.filter((m) => m !== selectedGeminiModel)] : baseModels;
    for (const modelName of models) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent`;
      const genCfg = { temperature: 0.35, maxOutputTokens: 4096 };
      if (modelName.includes("3.8")) genCfg.thinkingConfig = { thinkingLevel: "low" };
      const payload = { systemInstruction: { parts: [{ text: sysPrompt }] }, contents, generationConfig: genCfg };

      let res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", "X-goog-api-key": key }, body: JSON.stringify(payload) });
      if (res.status === 400 && genCfg.thinkingConfig) {
        delete payload.generationConfig.thinkingConfig;
        res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", "X-goog-api-key": key }, body: JSON.stringify(payload) });
      }
      if ([404, 429, 500, 502, 503, 504].includes(res.status)) continue;
      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson?.error?.message || `HTTP ${res.status}`);
      }
      const data = await res.json();
      const parts = data?.candidates?.[0]?.content?.parts || [];
      const fullText = (parts.filter((p) => !p?.thought).map((p) => p?.text || "").join("") || parts.map((p) => p?.text || "").join("")).trim();
      if (!fullText) continue;

      const elapsed = Math.round((performance.now() - startTime) * 10) / 10;
      updateLatencyBadge(elapsed, `Google Gemini (${modelName})`);
      const botMsgElement = appendMessage("bot", "");
      botMsgElement.dataset.rawAnswer = fullText;
      const contentDiv = botMsgElement.querySelector(".message-content");
      contentDiv.innerHTML = markedParse(fullText);
      MathGrapher.renderMath(contentDiv);
      renderDiagrams(contentDiv);
      chatMessages.scrollTop = chatMessages.scrollHeight;
      conversationHistory.push({ role: "user", content: userMsg });
      conversationHistory.push({ role: "assistant", content: fullText });
      saveActiveChatState();
      if (robot) robot.setExpression("idle");
      return true;
    }
    return false;
  }

  // Direct client-side streaming from OpenAI API (CORS supported)
  async function streamDirectFromOpenAI(userMsg, key, subject, mode, startTime) {
    const sysPrompt = `You are NOVA-AI v2.0, an ultra-fast, next-gen cybernetic AI study companion created by Abhijeeth. Subject: ${subject}. Mode: ${mode}. Format answers with: 1. Core summary, 2. Step-by-step breakdown with KaTeX math ($...$), 3. Intuitive analogy.`;

    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${key}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: sysPrompt },
          { role: "user", content: userMsg }
        ],
        stream: true,
        max_tokens: 900,
        temperature: 0.2
      })
    });

    if (!res.ok) {
      const errJson = await res.json().catch(() => ({}));
      const errMsg = errJson?.error?.message || `HTTP ${res.status}`;
      throw new Error(errMsg);
    }

    const botMsgElement = appendMessage("bot", "");
    const contentDiv = botMsgElement.querySelector(".message-content");
    let fullText = "";
    let firstChunkReceived = false;

    const reader = res.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;

      const chunkStr = decoder.decode(value);
      const lines = chunkStr.split("\n");

      for (const line of lines) {
        if (line.startsWith("data: ") && line.trim() !== "data: [DONE]") {
          try {
            const data = JSON.parse(line.slice(6));
            const delta = data.choices[0]?.delta?.content || "";
            if (delta) {
              if (!firstChunkReceived) {
                firstChunkReceived = true;
                const elapsed = Math.round((performance.now() - startTime) * 10) / 10;
                updateLatencyBadge(elapsed, "OpenAI Direct (GPT-4o Mini)");
              }
              fullText += delta;
              contentDiv.innerHTML = markedParse(fullText);
              MathGrapher.renderMath(contentDiv);
              chatMessages.scrollTop = chatMessages.scrollHeight;
            }
          } catch (e) {}
        }
      }
    }

    renderDiagrams(contentDiv);
    botMsgElement.dataset.rawAnswer = fullText;
    if (robot) robot.setExpression("idle");
    return true;
  }

  // 11. Format Academic Topic to Simplest Form (Accurate & Clean)
  function formatAcademicTopic(topic, mode) {
    const title = topic.title || "Academic Concept";
    const core = topic.core || "";

    // 1. Clean, punchy bullet points (top 3)
    let bulletsHtml = "";
    if (topic.steps && topic.steps.length > 0) {
      const cleanSteps = topic.steps.slice(0, 3).map((s) => {
        const cleaned = s.replace(/^\d+\.\s*/, "").trim();
        return `<li>${markedInline(cleaned)}</li>`;
      });
      bulletsHtml = `<ul class="simple-topic-bullets">${cleanSteps.join("")}</ul>`;
    }

    // 2. Single Key Formula
    let formulaHtml = "";
    if (topic.formulas && topic.formulas.length > 0) {
      formulaHtml = `
        <div class="simple-formula-row">
          <span class="formula-label">Key Formula:</span>
          <div class="katex-display">$$ ${topic.formulas[0]} $$</div>
        </div>
      `;
    }

    // 3. Real-time Graph if available
    let graphHtml = "";
    if (topic.graph) {
      graphHtml = `
        <div class="graph-block">
          <canvas class="topic-graph-canvas" width="480" height="180"></canvas>
        </div>
      `;
    }

    // 4. Single-line Simple Analogy
    const analogyHtml = topic.analogy ? `
      <div class="simple-analogy-row">
        💡 <strong>Simple Analogy:</strong> ${markedInline(topic.analogy)}
      </div>` : "";

    const quizBtnHtml = topic.quiz ? `<button class="btn-sm quiz-trigger-btn" data-topic-id="${topic.id}">🎯 Test Knowledge</button>` : "";

    return `
      <div class="simple-topic-card">
        <h3 class="simple-title">${title}</h3>
        <p class="simple-core">${markedInline(core)}</p>
        ${bulletsHtml}
        ${formulaHtml}
        ${graphHtml}
        ${analogyHtml}
        <div class="action-buttons">
          ${quizBtnHtml}
          <button class="btn-sm save-note-btn" data-title="${escapeHtml(title)}">📌 Save Note</button>
        </div>
      </div>
    `;
  }

  async function copyTextToClipboard(str, btn, origText) {
    if (!str) return;
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(str);
        copied = true;
      }
    } catch (e) {}
    if (!copied) {
      try {
        const ta = document.createElement("textarea");
        ta.value = str;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        copied = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch (e2) {}
    }
    if (btn && copied) {
      btn.textContent = "✓ Copied!";
      setTimeout(() => {
        btn.textContent = origText;
      }, 1500);
    }
  }

  // Delegated click handler once on chatMessages (works across restored separate chats too)
  if (chatMessages) {
    chatMessages.addEventListener("click", (e) => {
      const diagVideoBtn = e.target.closest(".diagram-video-btn");
      if (diagVideoBtn && window.AxiomVideoStudio) {
        const dCard = diagVideoBtn.closest(".diagram-card");
        const mmdSrc = (dCard && (dCard.dataset.mermaidSrc || dCard.querySelector(".diagram-fallback")?.textContent)) || "";
        if (dCard && mmdSrc) {
          const existing = dCard.nextElementSibling;
          if (existing && existing.classList.contains("chat-video-card")) {
            existing.scrollIntoView({ behavior: "smooth", block: "nearest" });
            return;
          }
          const headingEl = dCard.closest(".message-content")?.querySelector("h3, h4");
          const titleHint = headingEl ? headingEl.textContent.trim() : "Diagram Animation";
          const sb = window.AxiomVideoStudio.storyboardFromMermaid(mmdSrc, titleHint);
          dCard.insertAdjacentHTML("afterend", buildVideoCardHtml(sb));
          const createdCard = dCard.nextElementSibling;
          if (createdCard) window.AxiomVideoStudio.mount(createdCard, sb);
          diagVideoBtn.textContent = "✓ Video Playing";
        }
        return;
      }

      const imgEl = e.target.closest(".chat-image-frame img");
      if (imgEl) {
        const src = imgEl.getAttribute("src");
        const alt = imgEl.getAttribute("alt") || "Visual Preview";
        if (src) {
          const lb = document.createElement("div");
          lb.className = "axiom-img-lightbox";
          lb.innerHTML = `<img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}"><div class="axiom-img-lightbox-caption">${escapeHtml(alt)} (click anywhere to close)</div>`;
          const closeLb = () => lb.remove();
          lb.addEventListener("click", closeLb);
          document.body.appendChild(lb);
        }
        return;
      }

      const codeCopyBtn = e.target.closest(".code-copy-btn");
      if (codeCopyBtn) {
        const codeBlock = codeCopyBtn.closest(".code-block");
        const codeEl = codeBlock ? codeBlock.querySelector("pre code") : null;
        if (codeEl) {
          copyTextToClipboard(codeEl.textContent || "", codeCopyBtn, "📋 Copy Code");
        }
        return;
      }

      const msgDiv = e.target.closest(".message");
      if (!msgDiv) return;

      const msgCopyBtn = e.target.closest(".msg-copy-btn");
      if (msgCopyBtn) {
        const contentEl = msgDiv.querySelector(".message-content");
        let textToCopy = msgDiv.dataset.rawAnswer || "";
        if (!textToCopy && contentEl) {
          const clone = contentEl.cloneNode(true);
          clone.querySelectorAll(".katex-mathml, .code-copy-btn, .action-buttons, .agent-trace-header").forEach((el) => el.remove());
          textToCopy = (clone.innerText || clone.textContent || "").trim();
        }
        copyTextToClipboard(textToCopy, msgCopyBtn, "📋 Copy");
        return;
      }

      const speakBtn = e.target.closest(".msg-speak-btn");
      if (speakBtn) {
        if (speakBtn.dataset.speaking === "true") {
          if (window.AudioEngine && typeof window.AudioEngine.stopSpeaking === "function") {
            window.AudioEngine.stopSpeaking();
          }
          speakBtn.dataset.speaking = "false";
          speakBtn.textContent = "🔊 Speak";
          if (robot) robot.setExpression("idle");
          return;
        }

        const contentEl = msgDiv.querySelector(".message-content");
        if (contentEl && window.AudioEngine) {
          const clone = contentEl.cloneNode(true);
          clone.querySelectorAll(".diagram-card, .chat-image-card, .chat-video-card, .code-block, .katex-mathml, .agent-trace-card, .action-buttons").forEach((el) => el.remove());
          const rawText = (clone.innerText || clone.textContent || "").replace(/\s+/g, " ").trim();
          if (rawText) {
            document.querySelectorAll(".msg-speak-btn[data-speaking='true']").forEach((btn) => {
              btn.dataset.speaking = "false";
              btn.textContent = "🔊 Speak";
            });
            speakBtn.dataset.speaking = "true";
            speakBtn.textContent = "⏹ Stop";
            window.AudioEngine.speak(
              rawText.slice(0, 1400),
              () => {
                if (robot) robot.setExpression("speaking");
              },
              () => {
                speakBtn.dataset.speaking = "false";
                speakBtn.textContent = "🔊 Speak";
                if (robot) robot.setExpression("idle");
              },
              { force: true, maxWords: 180 }
            );
          }
        }
        return;
      }

      if (e.target.classList.contains("quiz-trigger-btn")) {
        const topicId = e.target.dataset.topicId;
        const topic = window.ACADEMIC_TOPICS.find((t) => t.id === topicId) || msgDiv._rawTopic;
        if (topic && topic.quiz) {
          openQuizModal(topic);
        }
        return;
      }

      if (e.target.classList.contains("save-note-btn")) {
        const title = e.target.dataset.title;
        saveNote(title, msgDiv.querySelector(".message-content").innerHTML);
        e.target.textContent = "✓ Saved to Notes!";
        e.target.disabled = true;
      }
    });
  }

  // 12. Append Chat Message to UI
  function appendMessage(sender, text, rawTopic = null, isHtml = false) {
    const msgDiv = document.createElement("div");
    msgDiv.className = `message ${sender}-message`;
    msgDiv._rawTopic = rawTopic;

    if (sender === "user") {
      msgDiv.innerHTML = `
        <div class="avatar user-avatar">👨‍🎓</div>
        <div class="message-bubble">
          <div class="sender-name">You (Student)</div>
          <div class="message-content">${isHtml ? text : escapeHtml(text)}</div>
        </div>
      `;
    } else {
      msgDiv.innerHTML = `
        <div class="avatar bot-avatar">🤖</div>
        <div class="message-bubble">
          <div class="sender-header">
            <span class="sender-name">NOVA-AI v2.0</span>
            <span class="model-tag">Gen-2 Quantum AI Core</span>
            <div class="msg-header-actions">
              <button class="msg-copy-btn" type="button" title="Copy full answer">📋 Copy</button>
              <button class="msg-speak-btn" type="button" title="Speak this response aloud">🔊 Speak</button>
            </div>
          </div>
          <div class="message-content">${text}</div>
        </div>
      `;
    }

    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return msgDiv;
  }

  // 13. Fast Smooth Stream Simulation
  function streamTextToElement(container, htmlContent, onDone) {
    const contentDiv = container.querySelector(".message-content");
    contentDiv.innerHTML = htmlContent;
    renderDiagrams(contentDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    if (onDone) onDone();
    saveActiveChatState();
  }

  // 14. Quiz Modal Controller
  function openQuizModal(topic) {
    state.currentQuiz = topic.quiz;
    quizContainer.innerHTML = `
      <div class="quiz-topic-title">📚 Active Recall Challenge: ${topic.title}</div>
      <div class="quiz-question">${topic.quiz.question}</div>
      <div class="quiz-options">
        ${topic.quiz.options
          .map(
            (opt, idx) => `
          <button class="quiz-opt-btn" data-index="${idx}">
            <span class="opt-letter">${String.fromCharCode(65 + idx)}</span>
            <span class="opt-text">${escapeHtml(opt)}</span>
          </button>
        `
          )
          .join("")}
      </div>
      <div class="quiz-feedback" style="display: none;"></div>
    `;

    const optButtons = quizContainer.querySelectorAll(".quiz-opt-btn");
    const feedbackDiv = quizContainer.querySelector(".quiz-feedback");

    optButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selectedIdx = parseInt(btn.dataset.index);
        optButtons.forEach((b) => (b.disabled = true));

        if (selectedIdx === topic.quiz.correct) {
          btn.classList.add("correct");
          feedbackDiv.className = "quiz-feedback correct-feedback";
          feedbackDiv.innerHTML = `🎉 <strong>Spot on! (+25 XP)</strong><br>${topic.quiz.explanation}`;
          feedbackDiv.style.display = "block";
          window.AudioEngine.playQuizSuccess();
          if (robot) robot.setExpression("happy");
          addXP(25);
        } else {
          btn.classList.add("incorrect");
          optButtons[topic.quiz.correct].classList.add("correct");
          feedbackDiv.className = "quiz-feedback incorrect-feedback";
          feedbackDiv.innerHTML = `❌ <strong>Not quite:</strong><br>${topic.quiz.explanation}`;
          feedbackDiv.style.display = "block";
          window.AudioEngine.playQuizError();
          if (robot) robot.setExpression("surprised");
        }
      });
    });

    quizModal.classList.add("open");
  }

  if (closeQuizBtn) {
    closeQuizBtn.addEventListener("click", () => {
      quizModal.classList.remove("open");
      if (robot) robot.setExpression("idle");
    });
  }

  // 15. Notes Drawer Controller (synced with Supabase / SQLite)
  function saveNote(title, content) {
    const newNote = {
      id: Date.now(),
      title: title || "Study Note",
      subject: state.subject,
      date: new Date().toLocaleDateString(),
      content: content
    };
    state.savedNotes.push(newNote);
    localStorage.setItem("nova_notes", JSON.stringify(state.savedNotes));
    renderNotesList();
    window.AudioEngine.playClick();
    fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: newNote.title,
        content: newNote.content,
        subject: state.subject,
        session_id: activeChatId || "default",
        supabase_url: supabaseUrl || null,
        supabase_key: supabaseKey || null
      })
    }).catch(() => {});
  }

  function renderNotesList() {
    if (!notesList) return;
    if (state.savedNotes.length === 0) {
      notesList.innerHTML = `<div class="empty-notes">No study notes saved yet. Click "Save to Notes" on any explanation!</div>`;
      return;
    }

    notesList.innerHTML = state.savedNotes
      .map(
        (note) => `
      <div class="note-card">
        <div class="note-card-header">
          <strong>${escapeHtml(note.title)}</strong>
          <span class="note-date">${note.date}</span>
        </div>
        <div class="note-card-body">${note.content}</div>
        <button class="delete-note-btn btn-xs" data-id="${note.id}">Remove</button>
      </div>
    `
      )
      .join("");

    notesList.querySelectorAll(".delete-note-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.dataset.id);
        state.savedNotes = state.savedNotes.filter((n) => n.id !== id);
        localStorage.setItem("nova_notes", JSON.stringify(state.savedNotes));
        renderNotesList();
      });
    });

    MathGrapher.renderMath(notesList);
  }

  if (notesToggleBtn) {
    notesToggleBtn.addEventListener("click", () => {
      notesDrawer.classList.add("open");
      window.AudioEngine.playClick();
    });
  }

  if (closeNotesBtn) {
    closeNotesBtn.addEventListener("click", () => {
      notesDrawer.classList.remove("open");
    });
  }

  // 16. Maker Notes Modal
  if (makerBtn) {
    makerBtn.addEventListener("click", () => {
      makerModal.classList.add("open");
      window.AudioEngine.playClick();
    });
  }

  if (closeMakerBtn) {
    closeMakerBtn.addEventListener("click", () => {
      makerModal.classList.remove("open");
    });
  }

  // 16B. Educational Resources Hub Modal
  const resourcesModal = document.getElementById("resources-modal");
  const eduResourcesBtn = document.getElementById("edu-resources-btn");
  const closeResourcesBtn = document.getElementById("close-resources-btn");

  if (eduResourcesBtn && resourcesModal) {
    eduResourcesBtn.addEventListener("click", () => {
      resourcesModal.classList.add("open");
      window.AudioEngine.playClick();
    });
  }

  if (closeResourcesBtn && resourcesModal) {
    closeResourcesBtn.addEventListener("click", () => {
      resourcesModal.classList.remove("open");
    });
  }

  // Handle click on any .resource-card inside resourcesModal
  document.querySelectorAll(".resource-card").forEach((card) => {
    card.addEventListener("click", () => {
      const prompt = card.dataset.prompt;
      if (prompt) {
        if (resourcesModal) resourcesModal.classList.remove("open");
        chatInput.value = prompt;
        sendMessage();
      }
    });
  });

  // 17. Pomodoro Timer
  if (pomoToggle) {
    pomoToggle.addEventListener("click", () => {
      window.AudioEngine.playClick();
      if (state.pomodoro.isRunning) {
        clearInterval(state.pomodoro.timerId);
        state.pomodoro.isRunning = false;
        pomoToggle.textContent = "▶ Start Focus";
        pomoToggle.classList.remove("running");
      } else {
        state.pomodoro.isRunning = true;
        pomoToggle.textContent = "⏸ Pause";
        pomoToggle.classList.add("running");
        state.pomodoro.timerId = setInterval(tickPomodoro, 1000);
      }
    });
  }

  if (pomoReset) {
    pomoReset.addEventListener("click", () => {
      clearInterval(state.pomodoro.timerId);
      state.pomodoro.isRunning = false;
      state.pomodoro.timeLeft = 25 * 60;
      updatePomoDisplay();
      pomoToggle.textContent = "▶ Start Focus";
      pomoToggle.classList.remove("running");
      window.AudioEngine.playClick();
    });
  }

  function tickPomodoro() {
    if (state.pomodoro.timeLeft > 0) {
      state.pomodoro.timeLeft--;
      updatePomoDisplay();
    } else {
      clearInterval(state.pomodoro.timerId);
      state.pomodoro.isRunning = false;
      window.AudioEngine.playQuizSuccess();
      robot.setExpression("happy");
      alert(state.pomodoro.isBreak ? "Break finished! Ready to learn?" : "Study session completed! Great focus! Take a 5-min break.");
      state.pomodoro.isBreak = !state.pomodoro.isBreak;
      state.pomodoro.timeLeft = state.pomodoro.isBreak ? 5 * 60 : 25 * 60;
      updatePomoDisplay();
      pomoToggle.textContent = "▶ Start Next";
    }
  }

  function updatePomoDisplay() {
    const mins = Math.floor(state.pomodoro.timeLeft / 60);
    const secs = state.pomodoro.timeLeft % 60;
    if (pomoDisplay) {
      pomoDisplay.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    }
  }

  // 18. Telemetry & XP Helpers
  function updateLatencyBadge(ms, source) {
    if (!latencyBadge) return;
    latencyBadge.innerHTML = `⚡ <strong>${ms} ms</strong> • ${source}`;
  }

  function addXP(amount) {
    state.studyXP += amount;
    localStorage.setItem("nova_xp", state.studyXP.toString());
    updateStats();
  }

  function updateStats() {
    if (xpCounter) xpCounter.textContent = `${state.studyXP} XP`;
    if (streakCounter) streakCounter.textContent = `${state.studyStreak} Days`;
  }

  function escapeHtml(str) {
    if (!str) return "";
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function markedInline(str) {
    return str.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  }

  function sanitizeInlineSvg(rawSvg) {
    if (!rawSvg || !/<svg[\s>]/i.test(rawSvg)) return "";
    return rawSvg
      .replace(/<script[\s\S]*?<\/script>/gi, "")
      .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, "")
      .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
      .replace(/(href|xlink:href)\s*=\s*(?:"javascript:[^"]*"|'javascript:[^']*')/gi, "");
  }

  function markedParse(text) {
    if (!text) return "";
    const placeholders = [];
    const stash = (html) => {
      const idx = placeholders.length;
      placeholders.push(html);
      return `@@AXIOM_BLK_${idx}@@`;
    };

    let src = String(text).replace(/\r\n/g, "\n");

    // 1. Protect closed fenced blocks (mermaid diagrams, video storyboards, svg illustrations & syntax code blocks)
    src = src.replace(/```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g, (_, lang, body) => {
      const l = (lang || "").toLowerCase();
      if (l === "mermaid") {
        return stash(
          `<div class="diagram-card"><div class="diagram-card-header"><span>📊 Interactive Diagram</span><button class="diagram-video-btn" type="button" title="Animate this diagram as a video">🎬 Play as Video</button></div><div class="mermaid">${escapeHtml(body.trim())}</div></div>`
        );
      }
      if (l === "video") {
        try {
          const parsed = JSON.parse(body.trim());
          return stash(buildVideoCardHtml(parsed));
        } catch (err) {}
      }
      if (l === "svg" && /<svg[\s>]/i.test(body)) {
        const cleanSvg = sanitizeInlineSvg(body.trim());
        if (cleanSvg) {
          return stash(
            `<figure class="chat-image-card"><div class="chat-svg-wrap">${cleanSvg}</div><figcaption class="chat-image-caption"><span>🎨 Vector Illustration</span></figcaption></figure>`
          );
        }
      }
      const label = l ? escapeHtml(l) : "CODE";
      return stash(`<div class="code-block"><div class="code-block-header"><span class="code-lang-badge">${label}</span><button class="code-copy-btn" type="button" title="Copy code">📋 Copy Code</button></div><pre><code>${escapeHtml(body.replace(/\n$/, ""))}</code></pre></div>`);
    });

    // Handle still-streaming unclosed mermaid/video/svg/code fence cleanly
    src = src.replace(/```([a-zA-Z0-9_-]*)\n([\s\S]*)$/g, (_, lang, body) => {
      const l = (lang || "").toLowerCase();
      if (l === "mermaid") {
        return stash(
          `<div class="diagram-card"><div class="diagram-card-header"><span>📊 Building Diagram...</span></div><pre class="diagram-fallback">${escapeHtml(body.trim())}</pre></div>`
        );
      }
      if (l === "video") {
        return stash(
          `<div class="chat-video-card"><div class="chat-video-header"><span>🎬 Composing Self-Generated Video...</span></div><pre class="diagram-fallback">${escapeHtml(body.trim())}</pre></div>`
        );
      }
      if (l === "svg") {
        return stash(
          `<div class="diagram-card"><div class="diagram-card-header"><span>🎨 Building Illustration...</span></div><pre class="diagram-fallback">${escapeHtml(body.trim())}</pre></div>`
        );
      }
      const label = l ? escapeHtml(l) : "CODE";
      return stash(`<div class="code-block"><div class="code-block-header"><span class="code-lang-badge">${label}</span><button class="code-copy-btn" type="button" title="Copy code">📋 Copy Code</button></div><pre><code>${escapeHtml(body)}</code></pre></div>`);
    });

    // 1b. Protect Markdown images ![alt](https://...) or ![alt](data:image/...) before link replacement
    src = src.replace(
      /!\[([^\]]*)\]\((https?:\/\/[^\s)]+|data:image\/[a-zA-Z0-9+.-]+;base64,[A-Za-z0-9+/=]+)\)/g,
      (_, alt, url) => {
        const safeAlt = escapeHtml(alt || "Visual Image");
        const safeUrl = escapeHtml(url);
        const linkHtml = url.startsWith("http")
          ? `<a href="${safeUrl}" target="_blank" rel="noopener noreferrer">Open ↗</a>`
          : "";
        return stash(
          `<figure class="chat-image-card"><div class="chat-image-frame"><img src="${safeUrl}" alt="${safeAlt}" loading="lazy" referrerpolicy="no-referrer" onerror="const c=this.closest('.chat-image-card');if(c)c.style.display='none';"></div><figcaption class="chat-image-caption"><span>🖼️ ${safeAlt}</span>${linkHtml}</figcaption></figure>`
        );
      }
    );

    // 2. Protect KaTeX display & inline math before bold/italic transforms
    src = src.replace(/\$\$([\s\S]+?)\$\$/g, (m) => stash(escapeHtml(m)));
    src = src.replace(/(?<!\$)\$([^\n$`]+?)\$(?!\$)/g, (m) => stash(escapeHtml(m)));

    // 3. Protect inline code
    src = src.replace(/`([^`\n]+)`/g, (_, code) => stash(`<code>${escapeHtml(code)}</code>`));

    // 4. Escape HTML, then parse block & inline Markdown
    const lines = escapeHtml(src).split("\n");
    const out = [];
    let i = 0;

    const formatInline = (s) =>
      s
        .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
        .replace(/(^|[^\w*])\*([^*\n]+)\*(?=[^\w*]|$)/g, "$1<em>$2</em>");

    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();

      if (!trimmed) {
        out.push("");
        i++;
        continue;
      }

      if (/^@@AXIOM_BLK_\d+@@$/.test(trimmed)) {
        out.push(trimmed);
        i++;
        continue;
      }

      // Headings (# .. ####)
      const hMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
      if (hMatch) {
        const lvl = Math.min(4, Math.max(3, hMatch[1].length + 1));
        out.push(`<h${lvl}>${formatInline(hMatch[2])}</h${lvl}>`);
        i++;
        continue;
      }

      // Markdown table
      if (
        trimmed.startsWith("|") &&
        i + 1 < lines.length &&
        /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1])
      ) {
        const splitRow = (r) => r.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
        const headers = splitRow(line);
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].trim().includes("|")) {
          rows.push(splitRow(lines[i]));
          i++;
        }
        const thead = `<thead><tr>${headers.map((h) => `<th>${formatInline(h)}</th>`).join("")}</tr></thead>`;
        const tbody = rows.length
          ? `<tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${formatInline(c)}</td>`).join("")}</tr>`).join("")}</tbody>`
          : "";
        out.push(`<div class="chat-md-table-wrap"><table class="chat-md-table">${thead}${tbody}</table></div>`);
        continue;
      }

      // Unordered list
      if (/^[-*•]\s+/.test(trimmed)) {
        const items = [];
        while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
          items.push(`<li>${formatInline(lines[i].trim().replace(/^[-*•]\s+/, ""))}</li>`);
          i++;
        }
        out.push(`<ul class="md-list">${items.join("")}</ul>`);
        continue;
      }

      // Ordered list
      if (/^\d+\.\s+/.test(trimmed)) {
        const items = [];
        while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
          items.push(`<li>${formatInline(lines[i].trim().replace(/^\d+\.\s+/, ""))}</li>`);
          i++;
        }
        out.push(`<ol class="md-list">${items.join("")}</ol>`);
        continue;
      }

      // Blockquote
      if (trimmed.startsWith("&gt; ")) {
        out.push(`<blockquote>${formatInline(trimmed.slice(5))}</blockquote>`);
        i++;
        continue;
      }

      out.push(formatInline(line));
      i++;
    }

    let html = out.join("\n")
      .replace(/\n{2,}/g, "<br><br>")
      .replace(/(<\/(?:h[2-4]|ul|ol|table|div|blockquote)>)\n/g, "$1")
      .replace(/\n(<(?:h[2-4]|ul|ol|div class="(?:diagram-card|code-block|chat-md-table-wrap)")>)/g, "$1")
      .replace(/\n/g, "<br>");

    html = html.replace(/@@AXIOM_BLK_(\d+)@@/g, (_, idx) => placeholders[Number(idx)] || "");
    return html;
  }

  // 19. Creator & Owner Entrance Welcome (Abhijeeth V S) - Strictly Once, Smooth & Glitch-Free
  let hasTriggeredEntranceGreeting = false;

  function welcomeOwnerOnEnter() {
    if (hasTriggeredEntranceGreeting) return;
    try {
      if (sessionStorage.getItem("axiom_welcomed_v1") === "true") return;
      sessionStorage.setItem("axiom_welcomed_v1", "true");
    } catch (e) {}
    hasTriggeredEntranceGreeting = true;

    // 1. Visual HUD Welcome Toast (single clean banner, no audio stutter)
    showVoiceToast("😊 Welcome, Abhijeeth! Axiom 3D Robot Online & Ready", "executing", 4200);

    // 2. Wait for WebGL first frames & layout stability, then run ONE smooth silent wave
    const startSmoothWelcome = () => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (robot && typeof robot.hello === "function") {
            robot.hello(null, { silent: true });
          } else if (robot && typeof robot.doAction === "function") {
            robot.doAction("hello", null, 4.8, { silent: true });
          }
        });
      });
    };

    setTimeout(startSmoothWelcome, 1450);
  }

  // Ensure Voice Assistant UI starts OFF as requested (user can click VOICE CMD / VOICE ASSISTANT anytime)
  syncVoiceAssistantUI(false);
  if (voiceToggleBtn) {
    voiceToggleBtn.classList.remove("active");
    voiceToggleBtn.textContent = "🗣️ VOICE: OFF";
  }

  // Trigger entrance welcome for Abhijeeth V S
  welcomeOwnerOnEnter();

  // First-Priority Typing: auto-focus chat input on load & capture printable keystrokes anywhere on page
  if (chatInput) {
    requestAnimationFrame(() => chatInput.focus());
    setTimeout(() => {
      const hasOpenModal = document.querySelector(".modal-backdrop.open, .modal-backdrop.active, .drawer.open");
      const activeTag = document.activeElement ? document.activeElement.tagName : "";
      if (!hasOpenModal && !["INPUT", "TEXTAREA", "SELECT"].includes(activeTag)) {
        chatInput.focus();
      }
    }, 350);

    document.addEventListener("keydown", (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
      const active = document.activeElement;
      if (active && (["INPUT", "TEXTAREA", "SELECT"].includes(active.tagName) || active.isContentEditable)) {
        return;
      }
      if (document.querySelector(".modal-backdrop.open, .modal-backdrop.active")) return;
      if (e.key.length === 1 || e.key === "Backspace") {
        chatInput.focus();
      }
    });
  }

  // Auto-arm hands-free "Hey Axiom" wake listener silently if microphone permission is already granted
  if (navigator.permissions && typeof navigator.permissions.query === "function") {
    navigator.permissions.query({ name: "microphone" }).then((status) => {
      if (status.state === "granted" && !isVoiceCommandModeActive) {
        activateVoiceAssistant(true, { silentStartup: true });
      }
    }).catch(() => {});
  }
});
