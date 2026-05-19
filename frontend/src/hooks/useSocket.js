import { useEffect, useState, useRef, useCallback } from 'react';
import { io } from 'socket.io-client';

const BACKEND_URL = 'http://localhost:5000';

// Mock emotions for demo mode (when backend is not available)
const MOCK_EMOTIONS = ['happy', 'sad', 'angry', 'neutral', 'surprise', 'disgust', 'fear'];

const generateMockScores = (dominant) => {
  const scores = {};
  MOCK_EMOTIONS.forEach((e) => {
    scores[e] = e === dominant ? Math.random() * 30 + 70 : Math.random() * 25;
  });
  return scores;
};

export const useSocket = (demoMode = false) => {
  const [connected, setConnected] = useState(false);
  const [frameData, setFrameData] = useState(null);
  const [streaming, setStreaming] = useState(false);
  const socketRef = useRef(null);
  const demoIntervalRef = useRef(null);
  const demoModeRef = useRef(demoMode);

  useEffect(() => {
    demoModeRef.current = demoMode;
  }, [demoMode]);

  useEffect(() => {
    if (demoMode) {
      setConnected(true);
      return;
    }

    const socket = io(BACKEND_URL, {
      transports: ['websocket', 'polling'],
      reconnectionAttempts: 5,
      reconnectionDelay: 2000,
    });
    socketRef.current = socket;

    socket.on('connect', () => {
      console.log('[EMOSCAN] Connected to backend');
      setConnected(true);
    });

    socket.on('disconnect', () => {
      console.log('[EMOSCAN] Disconnected from backend');
      setConnected(false);
      setStreaming(false);
    });

    socket.on('frame', (data) => {
      setFrameData(data);
    });

    socket.on('status', (data) => {
      console.log('[EMOSCAN] Status:', data.message);
    });

    socket.on('connect_error', (err) => {
      console.warn('[EMOSCAN] Connection error — switching to demo mode');
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [demoMode]);

  const startStream = useCallback(() => {
    if (demoModeRef.current) {
      setStreaming(true);
      let emotionIdx = 0;
      demoIntervalRef.current = setInterval(() => {
        const dominant = MOCK_EMOTIONS[emotionIdx % MOCK_EMOTIONS.length];
        // Change emotion every ~4 seconds
        if (Math.random() > 0.7) emotionIdx++;
        const scores = generateMockScores(dominant);
        setFrameData({
          image: null,
          emotion: dominant,
          scores,
          confidence: scores[dominant],
          face_detected: true,
          face_box: [180, 120, 280, 280],
          fps: 24,
        });
      }, 150);
      return;
    }
    socketRef.current?.emit('start_stream');
    setStreaming(true);
  }, []);

  const stopStream = useCallback(() => {
    if (demoModeRef.current) {
      setStreaming(false);
      if (demoIntervalRef.current) {
        clearInterval(demoIntervalRef.current);
        demoIntervalRef.current = null;
      }
      return;
    }
    socketRef.current?.emit('stop_stream');
    setStreaming(false);
  }, []);

  // Cleanup demo interval on unmount
  useEffect(() => {
    return () => {
      if (demoIntervalRef.current) {
        clearInterval(demoIntervalRef.current);
      }
    };
  }, []);

  return { connected, frameData, startStream, stopStream, streaming };
};
