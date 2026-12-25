/**
 * MediaPipe's Emscripten WASM runtime writes benign TensorFlow Lite C++ info logs
 * (e.g. "INFO: Created TensorFlow Lite XNNPACK delegate for CPU.") to stderr,
 * which browsers route to console.error. This helper identifies only those benign
 * informational messages so genuine runtime errors are never hidden.
 */
const BENIGN_MEDIAPIPE_LOG_PATTERNS = [
  /^INFO:\s*Created TensorFlow Lite/i,
  /^INFO:\s*TensorFlow Lite/i,
  /Created TensorFlow Lite XNNPACK delegate/i,
  /^[IW]\d{4}\s+\d{2}:\d{2}:\d{2}\.\d+\s+\d+\s+gl_context/i,
];

export function isBenignMediaPipeLog(args: unknown[]): boolean {
  if (!args.length || typeof args[0] !== 'string') {
    return false;
  }
  const msg = args[0].trim();
  return BENIGN_MEDIAPIPE_LOG_PATTERNS.some((pattern) => pattern.test(msg));
}

export async function withFilteredMediaPipeLogsAsync<T>(
  task: () => Promise<T>
): Promise<T> {
  const originalConsoleError = console.error;
  console.error = (...args: unknown[]) => {
    if (isBenignMediaPipeLog(args)) {
      return;
    }
    originalConsoleError.apply(console, args);
  };

  try {
    return await task();
  } finally {
    console.error = originalConsoleError;
  }
}

export function withFilteredMediaPipeLogsSync<T>(task: () => T): T {
  const originalConsoleError = console.error;
  console.error = (...args: unknown[]) => {
    if (isBenignMediaPipeLog(args)) {
      return;
    }
    originalConsoleError.apply(console, args);
  };

  try {
    return task();
  } finally {
    console.error = originalConsoleError;
  }
}
