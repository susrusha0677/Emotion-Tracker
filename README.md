# 🔮 EMOSCAN — Real-Time Emotion Detector & Analytics

EMOSCAN is a highly immersive, real-time facial emotion recognition dashboard powered by **DeepFace AI** and **OpenCV** on the backend, and a cinematic, responsive **React (Vite) + Tailwind CSS + Framer Motion** sci-fi interface on the frontend. 

It captures live video frames from your webcam, streams them asynchronously to a Flask-SocketIO backend, runs deep-learning emotion analysis across 7 key emotions, and streams the visual data, confidence matrices, bounding boxes, and real-time interactive analytics charts back to the cinematic user interface with micro-second latency.

---

## 🚀 Key Features

*   **🎬 Cinematic Sci-Fi HUD Interface:** Stunning dark mode dashboard styled like a premium cybersecurity control center, fully animated with glassmorphic elements and seamless transitions.
*   **⚡ Sub-100ms Latency Streaming:** Blazing-fast bidirectional communications utilizing **Socket.IO** and highly optimized background frames streaming.
*   **🧠 Deep learning Face & Emotion Recognition:** High-fidelity, multi-emotional scanning powered by the advanced **DeepFace** neural network framework. Detects:
    *   *Happy, Sad, Angry, Neutral, Surprise, Disgust, Fear*
*   **📊 Dynamic Mood Analytics:** Real-time data visualization featuring **Recharts** charts to display temporal mood trends, continuous emotion history logs, and average session statistics.
*   **📱 Seamless Responsive Layout:** Engineered with flexible and modern CSS grid/flex structures to render beautifully across multiple display resolutions.
*   **⚙️ Intelligent Demo Mode:** Instantly falls back to an interactive simulated scanner mode if no webcam or backend is detected, allowing for immediate UI interaction and sandbox evaluation.

---

## 🛠 Tech Stack

### Backend
*   **Flask** — Micro Web Framework.
*   **Flask-SocketIO / Eventlet** — Low-latency, bidirectional WebSocket network interface.
*   **DeepFace** — Advanced Deep Learning face analysis framework.
*   **OpenCV** — High-performance image processing and webcam capture interface.
*   **Numpy / Pillow** — Scientific matrix operations and image manipulation.

### Frontend
*   **React (Vite)** — Ultra-fast next-gen frontend build environment.
*   **Tailwind CSS** — Utility-first aesthetic styling.
*   **Framer Motion** — Premium UI transitions, glows, and futuristic micro-animations.
*   **Recharts** — Highly interactive SVG data charts.
*   **Socket.io-Client** — WebSockets connection engine.

---

## 🧬 Architectural Flow

```mermaid
graph TD
    A[Webcam Feed] -->|Frames Captured| B[OpenCV Thread]
    B -->|Raw Image Matrix| C[DeepFace Neural Network]
    C -->|7 Emotion Scores & Bounding Box| D[Flask Server]
    D -->|Socket.IO Emission| E[React Frontend]
    E -->|Real-time Rendering| F[Sci-Fi Dashboard & Charts]
```

---

## 📦 Installation & Setup

### Prerequisites
*   **Python 3.8 - 3.11** (DeepFace operates best in these versions)
*   **Node.js 18+** & **npm**

---

### 1. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment (highly recommended):
   ```bash
   python -m venv venv
   # On Windows:
   .\venv\Scripts\activate
   # On macOS/Linux:
   source venv/bin/activate
   ```

3. Install the dependencies:
   ```bash
   pip install -r requirements.txt
   ```
   *(Note: DeepFace will download the default face detection and emotion models when you run the application for the first time. This may take a few minutes.)*

4. Configure environment variables. Create a `.env` file inside the `backend` folder:
   ```env
   FLASK_SECRET_KEY=emoscan-secret-key-2026
   FLASK_DEBUG=true
   FLASK_PORT=5000
   ```

5. Launch the backend server:
   ```bash
   python app.py
   ```
   The backend will start and listen on port `5000`.

---

### 2. Frontend Setup

1. Open a new terminal window and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install the frontend dependencies:
   ```bash
   npm install
   ```

3. Run the Vite development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to the local server address (usually [http://localhost:5173](http://localhost:5173)).

---

## 🎛 Control & Customization

- **Scan Activation:** Press the main **"INITIALIZE SYSTEM SCAN"** button to toggle the real-time webcam session.
- **Analytics Display:** The left sidebar displays live emotion-specific telemetry logs. The center dashboard renders the live webcam stream, bounding boxes, and performance metrics (FPS/scan rate). The right panel graphs the chronological mood trends.
