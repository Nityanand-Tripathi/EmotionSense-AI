import { useEffect, useState } from "react";
import axios from "axios";

interface HealthStatus {
  status: string;
  environment: string;
  version: string;
  mongo_connected: boolean;
}

function App() {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios
      .get<HealthStatus>("/api/v1/health")
      .then((res) => setHealth(res.data))
      .catch(() => setError("Backend unreachable"));
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-primary-600">
          Emotion-Based Adaptive Learning Platform
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          Personalized learning powered by emotion recognition and adaptive AI.
        </p>
        {health && (
          <div className="inline-block px-4 py-2 rounded-lg bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
            Backend status: {health.status} · v{health.version} · Mongo: {String(health.mongo_connected)}
          </div>
        )}
        {error && (
          <div className="inline-block px-4 py-2 rounded-lg bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
            {error}
          </div>
        )}
      </div>

      <footer className="mt-12 text-sm text-gray-400 dark:text-gray-500">
        Built by{" "}
        <a
          href="https://github.com/Nityanand-Tripathi"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary-600 hover:underline font-medium"
        >
          Nityanand Tripathi
        </a>
        {" · "}
        <a
          href="https://github.com/Nityanand-Tripathi/EmotionSense-AI"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary-600 hover:underline font-medium"
        >
          View on GitHub
        </a>
      </footer>
    </div>
  );
}

export default App;