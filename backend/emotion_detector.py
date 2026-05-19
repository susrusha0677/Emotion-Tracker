from deepface import DeepFace
import time


class EmotionDetector:
    """DeepFace wrapper for real-time facial emotion detection."""

    def __init__(self):
        self.last_time = time.time()
        self.fps = 0
        print("Loading DeepFace model... (first run downloads ~500MB)")

    def detect(self, frame):
        """
        Analyze a single frame for facial emotions.

        Returns dict with:
            - dominant_emotion: str
            - confidence: float (0-100)
            - scores: dict of all emotion scores
            - face_detected: bool
            - face_box: [x, y, w, h] or None
            - fps: int
        """
        try:
            now = time.time()
            self.fps = round(1.0 / max(now - self.last_time, 0.001))
            self.last_time = now

            result = DeepFace.analyze(
                frame,
                actions=['emotion'],
                enforce_detection=False,  # Don't crash if no face found
                detector_backend='opencv',
                silent=True,
            )

            if isinstance(result, list):
                result = result[0]

            emotions = result.get('emotion', {})
            dominant = result.get('dominant_emotion', 'neutral')
            confidence = emotions.get(dominant, 0)

            # Extract face bounding box
            region = result.get('region', {})
            face_box = None
            if region:
                face_box = [
                    region.get('x', 0), region.get('y', 0),
                    region.get('w', 0), region.get('h', 0)
                ]

            # Normalize all scores to 0-100
            scores = {k: round(v, 1) for k, v in emotions.items()}

            return {
                'dominant_emotion': dominant,
                'confidence': round(confidence, 1),
                'scores': scores,
                'face_detected': True,
                'face_box': face_box,
                'fps': self.fps,
            }

        except Exception as e:
            print(f"Detection error: {e}")
            return {
                'dominant_emotion': 'neutral',
                'confidence': 0,
                'scores': {},
                'face_detected': False,
                'face_box': None,
                'fps': self.fps,
            }
