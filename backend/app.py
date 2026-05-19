from flask import Flask, jsonify
from flask_cors import CORS
from flask_socketio import SocketIO, emit
import base64
import cv2
import threading
import time
from dotenv import load_dotenv
import os

from emotion_detector import EmotionDetector
from camera import Camera

load_dotenv()

app = Flask(__name__)
app.config['SECRET_KEY'] = os.getenv('FLASK_SECRET_KEY', 'emoscan-secret')
CORS(app, origins=["http://localhost:5173"])
socketio = SocketIO(app, cors_allowed_origins="*", async_mode='eventlet')

detector = EmotionDetector()
camera = Camera()
streaming = False


def stream_frames():
    """Background thread: capture frame, detect emotion, emit via socket."""
    global streaming
    while streaming:
        frame = camera.get_frame()
        if frame is None:
            time.sleep(0.05)
            continue

        # Detect emotion from frame
        result = detector.detect(frame)

        # Draw face bounding box on frame
        if result.get('face_box'):
            x, y, w, h = result['face_box']
            cv2.rectangle(frame, (x, y), (x + w, y + h), (0, 229, 255), 2)

        # Encode frame as base64 JPEG
        _, buffer = cv2.imencode('.jpg', frame, [cv2.IMWRITE_JPEG_QUALITY, 80])
        frame_b64 = base64.b64encode(buffer).decode('utf-8')

        socketio.emit('frame', {
            'image': frame_b64,
            'emotion': result.get('dominant_emotion', 'neutral'),
            'scores': result.get('scores', {}),
            'confidence': result.get('confidence', 0),
            'face_detected': result.get('face_detected', False),
            'face_box': result.get('face_box'),
            'fps': result.get('fps', 0),
        })

        time.sleep(0.04)  # ~25 FPS target


@socketio.on('start_stream')
def handle_start():
    """Start webcam streaming."""
    global streaming
    if not streaming:
        streaming = True
        camera.start()
        thread = threading.Thread(target=stream_frames, daemon=True)
        thread.start()
        emit('status', {'message': 'Stream started'})
        print(">> Stream started")


@socketio.on('stop_stream')
def handle_stop():
    """Stop webcam streaming."""
    global streaming
    streaming = False
    camera.stop()
    emit('status', {'message': 'Stream stopped'})
    print(">> Stream stopped")


@socketio.on('disconnect')
def handle_disconnect():
    """Clean up on client disconnect."""
    global streaming
    streaming = False
    camera.stop()
    print(">> Client disconnected")


@app.route('/health')
def health():
    """Health check endpoint."""
    return jsonify({'status': 'ok', 'model': 'DeepFace', 'version': '1.0'})


if __name__ == '__main__':
    port = int(os.getenv('FLASK_PORT', 5000))
    debug = os.getenv('FLASK_DEBUG', 'false').lower() == 'true'
    print(f">> EMOSCAN Backend starting on port {port}")
    socketio.run(app, host='0.0.0.0', port=port, debug=debug)
