export const emotionConfig = {
  happy: {
    label: "HAPPY",
    emoji: "😊",
    primary: "#ffd60a",
    glow: "rgba(255, 214, 10, 0.2)",
    secondary: "rgba(255, 214, 10, 0.5)",
    particle: "#ffe566",
    gradient: "linear-gradient(135deg, #ff9f0a, #ffd60a)",
    description: "Positive emotional state detected",
    bgTint: "rgba(255, 214, 10, 0.03)",
  },
  sad: {
    label: "SAD",
    emoji: "😢",
    primary: "#0a84ff",
    glow: "rgba(10, 132, 255, 0.2)",
    secondary: "rgba(10, 132, 255, 0.5)",
    particle: "#5ac8fa",
    gradient: "linear-gradient(135deg, #0040dd, #0a84ff)",
    description: "Low arousal negative state detected",
    bgTint: "rgba(10, 132, 255, 0.03)",
  },
  angry: {
    label: "ANGRY",
    emoji: "😠",
    primary: "#ff453a",
    glow: "rgba(255, 69, 58, 0.2)",
    secondary: "rgba(255, 69, 58, 0.5)",
    particle: "#ff6961",
    gradient: "linear-gradient(135deg, #c0392b, #ff453a)",
    description: "High arousal negative state detected",
    bgTint: "rgba(255, 69, 58, 0.03)",
  },
  neutral: {
    label: "NEUTRAL",
    emoji: "😐",
    primary: "#00e5ff",
    glow: "rgba(0, 229, 255, 0.15)",
    secondary: "rgba(0, 229, 255, 0.4)",
    particle: "#67e8f9",
    gradient: "linear-gradient(135deg, #0077b6, #00e5ff)",
    description: "Baseline emotional state detected",
    bgTint: "rgba(0, 229, 255, 0.02)",
  },
  surprise: {
    label: "SURPRISED",
    emoji: "😲",
    primary: "#bf5af2",
    glow: "rgba(191, 90, 242, 0.2)",
    secondary: "rgba(191, 90, 242, 0.5)",
    particle: "#da8fff",
    gradient: "linear-gradient(135deg, #8e24aa, #bf5af2)",
    description: "Unexpected stimulus response detected",
    bgTint: "rgba(191, 90, 242, 0.03)",
  },
  disgust: {
    label: "DISGUSTED",
    emoji: "🤢",
    primary: "#30d158",
    glow: "rgba(48, 209, 88, 0.2)",
    secondary: "rgba(48, 209, 88, 0.5)",
    particle: "#7dde9a",
    gradient: "linear-gradient(135deg, #1a7a34, #30d158)",
    description: "Aversion response detected",
    bgTint: "rgba(48, 209, 88, 0.03)",
  },
  fear: {
    label: "FEARFUL",
    emoji: "😨",
    primary: "#ff9f0a",
    glow: "rgba(255, 159, 10, 0.2)",
    secondary: "rgba(255, 159, 10, 0.5)",
    particle: "#ffcc44",
    gradient: "linear-gradient(135deg, #c45000, #ff9f0a)",
    description: "Threat response state detected",
    bgTint: "rgba(255, 159, 10, 0.03)",
  },
};

/**
 * Apply emotion colors to CSS custom properties on :root
 */
export const applyEmotionTheme = (emotion) => {
  const config = emotionConfig[emotion] || emotionConfig.neutral;
  const root = document.documentElement;
  root.style.setProperty('--emotion-primary', config.primary);
  root.style.setProperty('--emotion-glow', config.glow);
  root.style.setProperty('--emotion-secondary', config.secondary);
};
