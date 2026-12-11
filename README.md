# 🤖 Chatbot Abhi • 3D Robot System & Educational AI Companion

[![FastAPI](https://img.shields.io/badge/FastAPI-0.115+-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![Three.js](https://img.shields.io/badge/Three.js-r128-black?logo=three.js&logoColor=white)](https://threejs.org)
[![KaTeX](https://img.shields.io/badge/KaTeX-LaTeX%20Math-00d1b2)](https://katex.org)
[![WebGL](https://img.shields.io/badge/WebGL-3D%20Procedural%20Mecha-990000?logo=webgl&logoColor=white)](https://get.webgl.org)
[![Latency](https://img.shields.io/badge/Response%20Time-Sub--10ms-brightgreen)](https://github.com)
[![License MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

> *"An interactive 3D robot system built by Abhijeeth with real-time inverse kinematics, multi-palette theming, sub-10ms solving speed, and verified step-by-step academic accuracy."*  
> — **Created by Abhijeeth V S**

---

## 🌟 Features

### 1. 🦾 3D Procedural Robot System (WebGL + Three.js)
- **Articulated Mecha Architecture**: Procedural 3D robot chassis with carbon-fiber frame, rotating dual gyroscope rings around an illuminated quantum core reactor, and dual ion plasma thruster exhausts with dynamic particle physics.
- **Dynamic 2D Canvas Visor Display**: An interactive digital face screen rendered directly onto the 3D curved visor:
  - `idle_blink` (natural breathing and blink cycle)
  - `happy_smile` (cheerful crescent eyes)
  - `thinking_matrix` (revolving neural radar scan rings)
  - `speaking_waves` (audio spectrum visualizer synchronized with speech synthesis)
  - `surprised` (curious wide eyes)
- **Inverse Kinematics Head Tracking**: Smoothly tracks mouse cursor or touch points across the screen.
- **Multi-Palette Theme Switcher**:
  - 🦾 **Cyber Cyan** (Obsidian Carbon & Electric Cyan)
  - ⚠️ **Amber Hazard** (Industrial Hazard Amber & Slate)
  - 🌌 **Quantum Void** (Deep Void & Neon Hyper-Violet)
  - 🧪 **Cleanroom White** (MIT Robotics Cleanroom Slate & Laser Blue)
- **Camera Presets & Overdrive**:
  - `🎥 Command View`
  - `🔍 Core Diagnostic View`
  - `⚡ Turbo Overdrive` (Spins gyroscope rings, accelerates thruster flare, and pulses reactor!)

---

### 2. ⚡ Fastest Answering Power (< 10ms Latency) & High Accuracy
- **Sub-10ms Academic Knowledge Core**: Built-in curriculum knowledge graph spanning **Calculus, Classical Mechanics, Electromagnetism, QuickSort & Big-O, Neural Networks, DNA Replication, Gibbs Free Energy, and Study Hacks**.
- **Pedagogical Structure**:
  1. 📌 **Core Definition**: Precise definition of concepts.
  2. 📐 **KaTeX Mathematical Proofs**: Crisp LaTeX formulation ($$E=mc^2$$, Chain Rule, Maxwell's Equations, Time Complexities).
  3. 🔬 **Step-by-Step Breakdown**: Logical derivation from first principles.
  4. 💡 **Intuitive Analogy (ELI5)**: Concrete mental models.
  5. ⚠️ **High-Frequency Exam Traps**: Critical warnings on common test mistakes.
  6. 🎯 **Active Recall Quiz Generator**: Instant multiple-choice tests with XP rewards.
  7. 📈 **Interactive 2D Function Grapher**: Real-time canvas plotter for calculus and physics functions.

---

### 3. 🎒 Student Workflow & Robotics Dashboard
- **⏱️ Integrated Pomodoro Focus Clock**: 25-minute study sessions with audio feedback.
- **🔥 Study Streaks & XP**: Progress from *Calculus Cadet* to *AI Architect*.
- **🎒 Personal Study Notes Drawer**: Bookmark explanations into your revision drawer.
- **🗣️ Web Speech API**: Speak questions via microphone (🎤) and listen to Chatbot Abhi read answers aloud.

---

## 🔑 Open-Source BYOK & Gemini Model Setup

AXIOM ships **zero hardcoded secrets** (`.env` is gitignored). Any contributor or user can connect their own model in seconds:

1. **Copy `.env.example` to `.env`** (or configure directly in the browser under **⚙️ API Key Settings**):
   ```bash
   cp .env.example .env
   ```
2. **Connect Google Gemini (Recommended)**:
   - Create a free API key at [Google AI Studio](https://aistudio.google.com/apikey).
   - Set `GEMINI_API_KEY` and `GEMINI_MODEL` in `.env` (default `gemini-3.5-flash-lite`; also supports `gemini-3.1-flash-lite`, `gemini-flash-lite-latest`, and `gemini-3.8-flash`), or pick the model directly inside **⚙️ Settings**.
3. **Or Use an Open-Source / Compatible Endpoint (Ollama, Groq, OpenRouter)**:
   - Point `OPENAI_BASE_URL` (or the **Open-Source Base URL** field in ⚙️ Settings) to any OpenAI-compatible server such as local Ollama (`http://localhost:11434/v1` with `llama3.2` / `qwen2.5`), Groq (`gsk_...`), or OpenRouter (`sk-or-...`).
4. **Offline Mode Built-In**:
   - Even with no API key configured, Axiom still answers deterministic math, coding algorithms, Oxford lexicon queries, Kaggle RAG (`546` records), and live Wikipedia / weather / news lookups.

---

## 🚀 Quick Start Guide

### Step 1: Launch
```bash
./run.sh
# or manually:
python main.py
```

### Step 2: Open in Browser
Visit: **[http://localhost:8000](http://localhost:8000)**

---

## 🎮 Interacting with Chatbot Abhi

| Action | How to Trigger |
| :--- | :--- |
| **Track Cursor** | Move your mouse across the screen — Abhi's head follows in real-time. |
| **High Five / Poke** | Click directly on the 3D robot or click the **"👋 HIGH FIVE"** button. |
| **Spin Trick** | Click **"🔄 SPIN"** on the bottom HUD. |
| **Turbo Overdrive** | Click **"⚡ OVERDRIVE"** to activate high-speed thinking mode. |
| **Change Theme** | Click any theme circle in the top bar (Cyan, Amber, Violet, White). |
| **Voice Question** | Click the **🎤** microphone button and speak your query. |
| **Take a Quiz** | Click **"🎯 Test My Knowledge"** on any explanation. |
| **Save to Notes** | Click **"🎒 Save to Notes"** and review anytime in the notes drawer. |

---

**Built with ❤️ and passion by Abhijeeth V S.**
