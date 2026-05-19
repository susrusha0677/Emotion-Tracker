import cv2
import threading


class Camera:
    """Thread-safe webcam handler using OpenCV."""

    def __init__(self):
        self.cap = None
        self.lock = threading.Lock()
        self.frame = None
        self._running = False

    def start(self):
        """Initialize and start the webcam capture."""
        if self.cap is None or not self.cap.isOpened():
            self.cap = cv2.VideoCapture(0)
            self.cap.set(cv2.CAP_PROP_FRAME_WIDTH, 640)
            self.cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 480)
            self.cap.set(cv2.CAP_PROP_FPS, 30)
        self._running = True

    def get_frame(self):
        """Capture and return a single frame (thread-safe)."""
        if self.cap and self.cap.isOpened():
            with self.lock:
                ret, frame = self.cap.read()
                return frame if ret else None
        return None

    def stop(self):
        """Release the webcam resource."""
        self._running = False
        if self.cap:
            self.cap.release()
            self.cap = None

    @property
    def is_running(self):
        return self._running
